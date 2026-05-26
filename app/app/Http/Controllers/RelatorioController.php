<?php

namespace App\Http\Controllers;

use App\Models\Escala;
use App\Models\FinanceiroMensal;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;

class RelatorioController extends Controller
{
    public function escala(Request $request)
    {
        $validated = $request->validate([
            'escala_id' => 'required|exists:escalas,id',
        ]);

        $escala = Escala::with('plantoes.cuidador.user')->findOrFail($validated['escala_id']);

        $pdf = Pdf::loadView('relatorios.escala', ['escala' => $escala]);

        return $pdf->download("escala-{$escala->mes}-{$escala->ano}.pdf");
    }

    public function financeiro(Request $request)
    {
        $validated = $request->validate([
            'mes' => 'required|integer|min:1|max:12',
            'ano' => 'required|integer|min:2024',
        ]);

        $financeiros = FinanceiroMensal::with('cuidador.user')
            ->where('mes', $validated['mes'])
            ->where('ano', $validated['ano'])
            ->get();

        $pdf = Pdf::loadView('relatorios.financeiro', [
            'financeiros' => $financeiros,
            'mes' => $validated['mes'],
            'ano' => $validated['ano'],
        ]);

        return $pdf->download("financeiro-{$validated['mes']}-{$validated['ano']}.pdf");
    }

    public function ocorrencias(Request $request)
    {
        $validated = $request->validate([
            'escala_id' => 'required|exists:escalas,id',
        ]);

        $escala = Escala::with('plantoes.ocorrencias.anexos')->findOrFail($validated['escala_id']);

        $ocorrencias = $escala->plantoes->flatMap->ocorrencias;

        $pdf = Pdf::loadView('relatorios.ocorrencias', [
            'ocorrencias' => $ocorrencias,
            'escala' => $escala,
        ]);

        return $pdf->download("ocorrencias-{$escala->mes}-{$escala->ano}.pdf");
    }
}