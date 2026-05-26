<?php

namespace App\Http\Controllers;

use App\Models\Cuidador;
use App\Models\Escala;
use App\Models\FinanceiroMensal;
use App\Models\Plantao;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class FinanceiroController extends Controller
{
    private const VALOR_HORA_DIURNA = 35.00;
    private const VALOR_HORA_NOTURNA = 45.00;
    private const VALOR_HORA_FIM_SEMANA = 50.00;

    public function index(Request $request)
    {
        $query = FinanceiroMensal::with('cuidador.user');

        if ($request->has('mes') && $request->has('ano')) {
            $query->where('mes', $request->mes)->where('ano', $request->ano);
        }

        $mes = $request->mes ?? date('n');
        $ano = $request->ano ?? date('Y');

        return Inertia::render('Financeiro/Index', [
            'registros' => $query->get(),
            'mes' => $mes,
            'ano' => $ano,
            'valores' => [
                'hora_diurna' => self::VALOR_HORA_DIURNA,
                'hora_noturna' => self::VALOR_HORA_NOTURNA,
                'hora_fim_semana' => self::VALOR_HORA_FIM_SEMANA,
            ],
        ]);
    }

    public function calcular(Request $request)
    {
        $validated = $request->validate([
            'mes' => 'required|integer|min:1|max:12',
            'ano' => 'required|integer|min:2024',
        ]);

        $this->calcularFinanceiro($validated['mes'], $validated['ano']);

        return to_route('financeiro.index', ['mes' => $validated['mes'], 'ano' => $validated['ano']])
            ->with('success', 'Financeiro calculado com sucesso');
    }

    public function show(FinanceiroMensal $financeiroMensal)
    {
        return Inertia::render('Financeiro/Show', [
            'registro' => $financeiroMensal->load('cuidador.user'),
        ]);
    }

    public function update(Request $request, FinanceiroMensal $financeiroMensal)
    {
        $validated = $request->validate([
            'horas_diurnas' => 'sometimes|numeric|min:0',
            'horas_noturnas' => 'sometimes|numeric|min:0',
            'horas_fim_semana' => 'sometimes|numeric|min:0',
        ]);

        $financeiroMensal->update($validated);
        $financeiroMensal->update(['valor_total' => $this->calcularValorTotal($financeiroMensal)]);

        return to_route('financeiro.show', $financeiroMensal)->with('success', 'Registro atualizado');
    }

    public function calcularFinanceiro(int $mes, int $ano): void
    {
        $cuidadores = Cuidador::where('ativo', true)->get();

        foreach ($cuidadores as $cuidador) {
            $inicioMes = Carbon::createFromDate($ano, $mes, 1)->startOfMonth();
            $fimMes = Carbon::createFromDate($ano, $mes, 1)->endOfMonth();

            $plantoes = Plantao::where('cuidador_id', $cuidador->id)
                ->whereHas('escala', function ($q) use ($mes, $ano) {
                    $q->where('mes', $mes)->where('ano', $ano)->where('status', 'publicada');
                })
                ->where('inicio', '>=', $inicioMes)
                ->where('fim', '<=', $fimMes)
                ->get();

            $horasDiurnas = 0;
            $horasNoturnas = 0;
            $horasFimSemana = 0;

            foreach ($plantoes as $plantao) {
                $inicio = Carbon::parse($plantao->inicio);
                $fim = Carbon::parse($plantao->fim);

                for ($hora = $inicio; $hora->lt($fim); $hora->addHour()) {
                    $horaAtual = $hora->copy();
                    $ehFimSemana = in_array($horaAtual->dayOfWeek, [Carbon::SATURDAY, Carbon::SUNDAY]);

                    if ($horaAtual->hour >= 6 && $horaAtual->hour < 18) {
                        if ($ehFimSemana) {
                            $horasFimSemana++;
                        } else {
                            $horasDiurnas++;
                        }
                    } else {
                        if ($ehFimSemana) {
                            $horasFimSemana++;
                        } else {
                            $horasNoturnas++;
                        }
                    }
                }
            }

            $valorTotal = ($horasDiurnas * self::VALOR_HORA_DIURNA) +
                ($horasNoturnas * self::VALOR_HORA_NOTURNA) +
                ($horasFimSemana * self::VALOR_HORA_FIM_SEMANA);

            FinanceiroMensal::updateOrCreate(
                ['cuidador_id' => $cuidador->id, 'mes' => $mes, 'ano' => $ano],
                [
                    'horas_diurnas' => $horasDiurnas,
                    'horas_noturnas' => $horasNoturnas,
                    'horas_fim_semana' => $horasFimSemana,
                    'valor_total' => $valorTotal,
                ]
            );
        }
    }

    private function calcularValorTotal(FinanceiroMensal $financeiro): float
    {
        return ($financeiro->horas_diurnas * self::VALOR_HORA_DIURNA) +
            ($financeiro->horas_noturnas * self::VALOR_HORA_NOTURNA) +
            ($financeiro->horas_fim_semana * self::VALOR_HORA_FIM_SEMANA);
    }
}