<?php

use App\Http\Controllers\CuidadorController;
use App\Http\Controllers\EscalaController;
use App\Http\Controllers\PlantaoController;
use App\Http\Controllers\TrocaEscalaController;
use App\Http\Controllers\PresencaController;
use App\Http\Controllers\OcorrenciaController;
use App\Http\Controllers\FinanceiroController;
use App\Http\Controllers\RelatorioController;
use App\Http\Controllers\DashboardController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Cuidadores
    Route::get('cuidadores', [CuidadorController::class, 'index'])->name('cuidadores.index');
    Route::get('cuidadores/criar', [CuidadorController::class, 'create'])->name('cuidadores.create');
    Route::post('cuidadores', [CuidadorController::class, 'store'])->name('cuidadores.store');
    Route::get('cuidadores/{cuidador}', [CuidadorController::class, 'show'])->name('cuidadores.show');
    Route::get('cuidadores/{cuidador}/editar', [CuidadorController::class, 'edit'])->name('cuidadores.edit');
    Route::put('cuidadores/{cuidador}', [CuidadorController::class, 'update'])->name('cuidadores.update');
    Route::delete('cuidadores/{cuidador}', [CuidadorController::class, 'destroy'])->name('cuidadores.destroy');

    // Escalas
    Route::get('escalas', [EscalaController::class, 'index'])->name('escalas.index');
    Route::get('escalas/criar', [EscalaController::class, 'create'])->name('escalas.create');
    Route::post('escalas', [EscalaController::class, 'store'])->name('escalas.store');
    Route::get('escalas/{escala}', [EscalaController::class, 'show'])->name('escalas.show');
    Route::get('escalas/{escala}/editar', [EscalaController::class, 'edit'])->name('escalas.edit');
    Route::put('escalas/{escala}', [EscalaController::class, 'update'])->name('escalas.update');
    Route::delete('escalas/{escala}', [EscalaController::class, 'destroy'])->name('escalas.destroy');
    Route::post('escalas/{escala}/publicar', [EscalaController::class, 'publicar'])->name('escalas.publicar');
    Route::get('escalas/{escala}/validar', [EscalaController::class, 'validar'])->name('escalas.validar');

    // Plantões
    Route::get('plantoes', [PlantaoController::class, 'index'])->name('plantoes.index');
    Route::post('plantoes', [PlantaoController::class, 'store'])->name('plantoes.store');
    Route::get('plantoes/{plantao}', [PlantaoController::class, 'show'])->name('plantoes.show');
    Route::put('plantoes/{plantao}', [PlantaoController::class, 'update'])->name('plantoes.update');
    Route::delete('plantoes/{plantao}', [PlantaoController::class, 'destroy'])->name('plantoes.destroy');

    // Trocas
    Route::get('trocas', [TrocaEscalaController::class, 'index'])->name('trocas.index');
    Route::post('trocas', [TrocaEscalaController::class, 'store'])->name('trocas.store');
    Route::get('trocas/{trocaEscala}', [TrocaEscalaController::class, 'show'])->name('trocas.show');
    Route::put('trocas/{trocaEscala}', [TrocaEscalaController::class, 'update'])->name('trocas.update');
    Route::delete('trocas/{trocaEscala}', [TrocaEscalaController::class, 'destroy'])->name('trocas.destroy');
    Route::post('trocas/{trocaEscala}/aceitar', [TrocaEscalaController::class, 'aceitar'])->name('trocas.aceitar');
    Route::post('trocas/{trocaEscala}/aprovar', [TrocaEscalaController::class, 'aprovar'])->name('trocas.aprovar');
    Route::post('trocas/{trocaEscala}/rejeitar', [TrocaEscalaController::class, 'rejeitar'])->name('trocas.rejeitar');

    // Presença
    Route::get('presenca', [PresencaController::class, 'index'])->name('presenca.index');
    Route::post('presenca', [PresencaController::class, 'store'])->name('presenca.store');
    Route::get('presenca/{registroPresenca}', [PresencaController::class, 'show'])->name('presenca.show');

    // Ocorrências
    Route::get('ocorrencias', [OcorrenciaController::class, 'index'])->name('ocorrencias.index');
    Route::get('ocorrencias/criar', [OcorrenciaController::class, 'create'])->name('ocorrencias.create');
    Route::post('ocorrencias', [OcorrenciaController::class, 'store'])->name('ocorrencias.store');
    Route::get('ocorrencias/{ocorrencia}', [OcorrenciaController::class, 'show'])->name('ocorrencias.show');
    Route::put('ocorrencias/{ocorrencia}', [OcorrenciaController::class, 'update'])->name('ocorrencias.update');
    Route::delete('ocorrencias/{ocorrencia}', [OcorrenciaController::class, 'destroy'])->name('ocorrencias.destroy');

    // Financeiro
    Route::get('financeiro', [FinanceiroController::class, 'index'])->name('financeiro.index');
    Route::post('financeiro/calcular', [FinanceiroController::class, 'calcular'])->name('financeiro.calcular');
    Route::get('financeiro/{financeiroMensal}', [FinanceiroController::class, 'show'])->name('financeiro.show');
    Route::put('financeiro/{financeiroMensal}', [FinanceiroController::class, 'update'])->name('financeiro.update');

    // Relatórios
    Route::get('relatorios/escala', [RelatorioController::class, 'escala'])->name('relatorios.escala');
    Route::get('relatorios/financeiro', [RelatorioController::class, 'financeiro'])->name('relatorios.financeiro');
    Route::get('relatorios/ocorrencias', [RelatorioController::class, 'ocorrencias'])->name('relatorios.ocorrencias');
});

require __DIR__.'/settings.php';