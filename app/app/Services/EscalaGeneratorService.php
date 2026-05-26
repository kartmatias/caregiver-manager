<?php

namespace App\Services;

use App\Models\Cuidador;
use App\Models\Escala;
use App\Models\Indisponibilidade;
use App\Models\Plantao;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class EscalaGeneratorService
{
    private const BLOCOS_VALIDOS = [24, 48, 72, 96];
    private const HORA_TROCA = 18;
    private const HORA_DIURNO_INICIO = 6;
    private const HORA_NOTURNO_INICIO = 18;
    private const FOLGA_MINIMA_HORAS = 24;
    private const MINIMO_OPERACIONAL = 6;

    private array $cuidadoresAtivos = [];
    private array $indisponibilidades = [];
    private array $balancos = [];
    private int $mes;
    private int $ano;

    public function gerar(int $mes, int $ano): Escala
    {
        $this->mes = $mes;
        $this->ano = $ano;

        $this->carregarDados();

        return DB::transaction(function () {
            $escala = Escala::create([
                'mes' => $this->mes,
                'ano' => $this->ano,
                'status' => 'rascunho',
            ]);

            $diasNoMes = Carbon::createFromDate($this->ano, $this->mes, 1)->daysInMonth;
            $dataAtual = Carbon::createFromDate($this->ano, $this->mes, 1)->startOfDay();

            for ($dia = 1; $dia <= $diasNoMes; $dia++) {
                $this->gerarPlantoesDia($escala, $dataAtual);
                $dataAtual->addDay();
            }

            return $escala;
        });
    }

    private function carregarDados(): void
    {
        $this->cuidadoresAtivos = Cuidador::where('ativo', true)
            ->with('user')
            ->get()
            ->keyBy('id')
            ->toArray();

        if (count($this->cuidadoresAtivos) < self::MINIMO_OPERACIONAL) {
            throw new \RuntimeException(
                'Mínimo operacional não atingido. Necessários ' . self::MINIMO_OPERACIONAL . ' cuidadores ativos.'
            );
        }

        $inicioMes = Carbon::createFromDate($this->ano, $this->mes, 1)->startOfDay();
        $fimMes = Carbon::createFromDate($this->ano, $this->mes, 1)->endOfMonth()->endOfDay();

        $this->indisponibilidades = Indisponibilidade::where('fim', '>=', $inicioMes)
            ->where('inicio', '<=', $fimMes)
            ->get()
            ->toArray();

        foreach ($this->cuidadoresAtivos as $id => $cuidador) {
            $this->balancos[$id] = [
                'horas' => 0,
                'noites' => 0,
            ];
        }
    }

    private function gerarPlantoesDia(Escala $escala, Carbon $data): void
    {
        $turnoDiurno = $this->gerarTurno($escala, $data, true);
        $turnoNoturno = $this->gerarTurno($escala, $data, false);

        if ($turnoDiurno) {
            $this->atualizarBalanco($turnoDiurno->cuidador_id, $turnoDiurno->bloco_horas, false);
        }
        if ($turnoNoturno) {
            $this->atualizarBalanco($turnoNoturno->cuidador_id, $turnoNoturno->bloco_horas, true);
        }
    }

    private function gerarTurno(Escala $escala, Carbon $data, bool $diurno): ?Plantao
    {
        $disponiveis = $this->getCuidadoresDisponiveis($data, $diurno);

        if (empty($disponiveis)) {
            throw new \RuntimeException(
                'Nenhum cuidador disponível para ' . ($diurno ? 'turno diurno' : 'turno noturno') .
                ' em ' . $data->format('d/m/Y')
            );
        }

        $cuidadorEscolhido = $this->selecionarCuidador($disponiveis, $diurno);

        $inicio = $diurno
            ? $data->copy()->setHour(self::HORA_DIURNO_INICIO)->setMinute(0)
            : $data->copy()->setHour(self::HORA_NOTURNO_INICIO)->setMinute(0);

        $fim = $diurno
            ? $data->copy()->setHour(self::HORA_NOTURNO_INICIO)->setMinute(0)
            : $data->copy()->addDay()->setHour(self::HORA_DIURNO_INICIO)->setMinute(0);

        $bloco = $this->selecionarBloco();

        return Plantao::create([
            'escala_id' => $escala->id,
            'cuidador_id' => $cuidadorEscolhido,
            'inicio' => $inicio,
            'fim' => $fim,
            'bloco_horas' => $bloco,
        ]);
    }

    private function getCuidadoresDisponiveis(Carbon $data, bool $diurno): array
    {
        $disponiveis = [];

        foreach ($this->cuidadoresAtivos as $id => $cuidador) {
            if ($this->estaDisponivel($id, $data)) {
                $disponiveis[] = $id;
            }
        }

        return $disponiveis;
    }

    private function estaDisponivel(int $cuidadorId, Carbon $data): bool
    {
        $dataHora = $data->copy()->setHour(self::HORA_TROCA);

        foreach ($this->indisponibilidades as $indis) {
            $inicio = Carbon::parse($indis['inicio']);
            $fim = Carbon::parse($indis['fim']);

            if ($cuidadorId === $indis['cuidador_id'] &&
                $dataHora->between($inicio, $fim)) {
                return false;
            }
        }

        if (isset($this->balancos[$cuidadorId]['ultimoFim'])) {
            $ultimoFim = Carbon::parse($this->balancos[$cuidadorId]['ultimoFim']);
            $diferencaHoras = $dataHora->diffInHours($ultimoFim);

            if ($diferencaHoras < self::FOLGA_MINIMA_HORAS) {
                return false;
            }
        }

        return true;
    }

    private function selecionarCuidador(array $disponiveis, bool $noturno): int
    {
        usort($disponiveis, function ($a, $b) use ($noturno) {
            $balancoA = $this->balancos[$a];
            $balancoB = $this->balancos[$b];

            if ($noturno) {
                $cmpNoites = $balancoA['noites'] <=> $balancoB['noites'];
                if ($cmpNoites !== 0) {
                    return $cmpNoites;
                }
            }

            return $balancoA['horas'] <=> $balancoB['horas'];
        });

        return $disponiveis[0];
    }

    private function selecionarBloco(): int
    {
        return self::BLOCOS_VALIDOS[array_rand(self::BLOCOS_VALIDOS)];
    }

    private function atualizarBalanco(int $cuidadorId, int $horas, bool $ehNoturno): void
    {
        $this->balancos[$cuidadorId]['horas'] += $horas;

        if ($ehNoturno) {
            $this->balancos[$cuidadorId]['noites'] += $horas;
        }

        $this->balancos[$cuidadorId]['ultimoFim'] = Carbon::now();
    }

    public function validarCobertura(Escala $escala): array
    {
        $plantoes = $escala->plantoes()->orderBy('inicio')->get();
        $erros = [];
        $dataAnterior = null;

        foreach ($plantoes as $plantao) {
            $inicio = Carbon::parse($plantao->inicio);

            if ($dataAnterior && $inicio->ne($dataAnterior)) {
                $erros[] = "Lacuna encontrada: {$dataAnterior->format('d/m/Y H:i')} até {$inicio->format('d/m/Y H:i')}";
            }

            $dataAnterior = Carbon::parse($plantao->fim);
        }

        return $erros;
    }
}