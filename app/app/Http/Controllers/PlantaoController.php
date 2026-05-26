<?php

namespace App\Http\Controllers;

use App\Models\Cuidador;
use App\Models\Escala;
use App\Models\Plantao;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PlantaoController extends Controller
{
    public function index(Request $request)
    {
        $query = Plantao::with('cuidador.user');

        if ($request->has('escala_id')) {
            $query->where('escala_id', $request->escala_id);
        }

        if ($request->has('cuidador_id')) {
            $query->where('cuidador_id', $request->cuidador_id);
        }

        if ($request->has('data')) {
            $data = Carbon::parse($request->data);
            $query->whereDate('inicio', $data);
        }

        return Inertia::render('Plantoes/Index', [
            'plantoes' => $query->orderBy('inicio')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'escala_id' => 'required|exists:escalas,id',
            'cuidador_id' => 'required|exists:cuidadores,id',
            'inicio' => 'required|date',
            'fim' => 'required|date|after:inicio',
            'bloco_horas' => 'required|in:24,48,72,96',
        ]);

        $escala = Escala::findOrFail($validated['escala_id']);
        if ($escala->status === 'publicada') {
            return back()->withErrors(['error' => 'Escala publicada não pode ser editada']);
        }

        $plantao = Plantao::create($validated);

        return to_route('escalas.show', $escala)->with('success', 'Plantão criado');
    }

    public function show(Plantao $plantao)
    {
        return Inertia::render('Plantoes/Show', [
            'plantao' => $plantao->load('cuidador.user', 'registrosPresenca', 'ocorrencias', 'escala'),
        ]);
    }

    public function update(Request $request, Plantao $plantao)
    {
        if ($plantao->escala->status === 'publicada') {
            return back()->withErrors(['error' => 'Escala publicada não pode ser editada']);
        }

        $validated = $request->validate([
            'cuidador_id' => 'sometimes|exists:cuidadores,id',
            'inicio' => 'sometimes|date',
            'fim' => 'sometimes|date|after:inicio',
            'bloco_horas' => 'sometimes|in:24,48,72,96',
        ]);

        $plantao->update($validated);

        return to_route('plantoes.show', $plantao)->with('success', 'Plantão atualizado');
    }

    public function destroy(Plantao $plantao)
    {
        if ($plantao->escala->status === 'publicada') {
            return back()->withErrors(['error' => 'Escala publicada não pode ser editada']);
        }

        $escalaId = $plantao->escala_id;
        $plantao->delete();

        return to_route('escalas.show', $escalaId)->with('success', 'Plantão excluído');
    }
}