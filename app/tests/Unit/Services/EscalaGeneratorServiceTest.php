<?php

use App\Models\Cuidador;
use App\Models\Escala;
use App\Models\Indisponibilidade;
use App\Models\User;
use App\Services\EscalaGeneratorService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use function Pest\Faker\fake;

beforeEach(function () {
    $this->service = new EscalaGeneratorService();
});

describe('EscalaGeneratorService', function () {
    it('gera escala mensal com sucesso', function () {
        $user = User::factory()->create([
            'role' => 'admin',
            'status' => 'ativo',
        ]);

        $cuidadores = collect(range(1, 7))->map(function ($i) use ($user) {
            $cuidadorUser = User::factory()->create([
                'role' => 'cuidador',
                'status' => 'ativo',
            ]);
            return Cuidador::create([
                'user_id' => $cuidadorUser->id,
                'ativo' => true,
            ]);
        });

        $escala = $this->service->gerar(6, 2026);

        expect($escala)->toBeInstanceOf(Escala::class)
            ->and($escala->mes)->toBe(6)
            ->and($escala->ano)->toBe(2026)
            ->and($escala->status)->toBe('rascunho');
    });

    it('lança exceção se mínimo operacional não atingido', function () {
        $user = User::factory()->create([
            'role' => 'admin',
            'status' => 'ativo',
        ]);

        Cuidador::create([
            'user_id' => $user->id,
            'ativo' => true,
        ]);

        expect(fn () => $this->service->gerar(6, 2026))
            ->toThrow(\RuntimeException::class, 'Mínimo operacional não atingido');
    });

    it('respeita indisponibilidades ao gerar escala', function () {
        $admin = User::factory()->create(['role' => 'admin', 'status' => 'ativo']);
        $cuidadorUser = User::factory()->create(['role' => 'cuidador', 'status' => 'ativo']);
        $cuidador = Cuidador::create(['user_id' => $cuidadorUser->id, 'ativo' => true]);

        Indisponibilidade::create([
            'cuidador_id' => $cuidador->id,
            'inicio' => '2026-06-15 00:00:00',
            'fim' => '2026-06-16 23:59:59',
            'motivo' => 'Férias',
        ]);

        $this->service->gerar(6, 2026);

        $plantoesDoDia = Plantao::whereBetween('inicio', [
            '2026-06-15 00:00:00',
            '2026-06-16 23:59:59',
        ])->get();

        expect($plantoesDoDia->every(fn ($p) => $p->cuidador_id !== $cuidador->id))->toBeTrue();
    });

    it('valida cobertura contínua sem lacunas', function () {
        $user = User::factory()->create(['role' => 'admin', 'status' => 'ativo']);

        $cuidadores = collect(range(1, 7))->map(function ($i) use ($user) {
            $cuidadorUser = User::factory()->create(['role' => 'cuidador', 'status' => 'ativo']);
            return Cuidador::create(['user_id' => $cuidadorUser->id, 'ativo' => true]);
        });

        $escala = $this->service->gerar(6, 2026);
        $erros = $this->service->validarCobertura($escala);

        expect($erros)->toBeEmpty();
    });
});