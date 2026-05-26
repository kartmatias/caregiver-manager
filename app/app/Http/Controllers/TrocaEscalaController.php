<?php

namespace App\Http\Controllers;

use App\Models\Plantao;
use App\Models\TrocaEscala;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class TrocaEscalaController extends Controller
{
    public function index(Request $request)
    {
        $query = TrocaEscala::with('plantaoOrigem.cuidador.user', 'plantaoDestino.cuidador.user', 'solicitante');

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        return Inertia::render('Trocas/Index', [
            'trocas' => $query->orderBy('created_at', 'desc')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'plantao_origem_id' => 'required|exists:plantoes,id',
            'plantao_destino_id' => 'required|exists:plantoes,id',
        ]);

        $origem = Plantao::findOrFail($validated['plantao_origem_id']);
        $destino = Plantao::findOrFail($validated['plantao_destino_id']);

        if ($origem->escala->status !== 'publicada' || $destino->escala->status !== 'publicada') {
            return back()->withErrors(['error' => 'Escalas devem estar publicadas']);
        }

        $troca = TrocaEscala::create([
            'plantao_origem_id' => $validated['plantao_origem_id'],
            'plantao_destino_id' => $validated['plantao_destino_id'],
            'solicitante_id' => auth()->id(),
            'status' => 'pendente_cuidador',
        ]);

        return to_route('trocas.index')->with('success', 'Troca solicitada');
    }

    public function show(TrocaEscala $trocaEscala)
    {
        return Inertia::render('Trocas/Show', [
            'troca' => $trocaEscala->load('plantaoOrigem.cuidador.user', 'plantaoDestino.cuidador.user', 'solicitante'),
        ]);
    }

    public function update(Request $request, TrocaEscala $trocaEscala)
    {
        return to_route('trocas.show', $trocaEscala);
    }

    public function destroy(TrocaEscala $trocaEscala)
    {
        $trocaEscala->delete();
        return to_route('trocas.index')->with('success', 'Troca cancelada');
    }

    public function aceitar(Request $request, TrocaEscala $trocaEscala)
    {
        if ($trocaEscala->status !== 'pendente_cuidador') {
            return back()->withErrors(['error' => 'Troca não está pendente']);
        }

        $trocaEscala->update(['status' => 'pendente_aprovacao']);

        return to_route('trocas.show', $trocaEscala)->with('success', 'Troca aceita');
    }

    public function aprovar(Request $request, TrocaEscala $trocaEscala)
    {
        if ($trocaEscala->status !== 'pendente_aprovacao') {
            return back()->withErrors(['error' => 'Troca não está pendente aprovação']);
        }

        DB::transaction(function () use ($trocaEscala) {
            $tempCuidadorId = $trocaEscala->plantaoOrigem->cuidador_id;

            $trocaEscala->plantaoOrigem->update(['cuidador_id' => $trocaEscala->plantaoDestino->cuidador_id]);
            $trocaEscala->plantaoDestino->update(['cuidador_id' => $tempCuidadorId]);

            $trocaEscala->update(['status' => 'aprovada']);
        });

        return to_route('trocas.show', $trocaEscala)->with('success', 'Troca aprovada');
    }

    public function rejeitar(Request $request, TrocaEscala $trocaEscala)
    {
        $validated = $request->validate([
            'motivo' => 'nullable|string|max:500',
        ]);

        $trocaEscala->update([
            'status' => 'rejeitada',
            'motivo' => $validated['motivo'] ?? null,
        ]);

        return to_route('trocas.show', $trocaEscala)->with('success', 'Troca rejeitada');
    }
}