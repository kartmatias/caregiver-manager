<?php

namespace App\Http\Controllers;

use App\Models\Ocorrencia;
use App\Models\Plantao;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class OcorrenciaController extends Controller
{
    public function index(Request $request)
    {
        $query = Ocorrencia::with('plantao.cuidador.user', 'responsavel', 'anexos');

        if ($request->has('plantao_id')) {
            $query->where('plantao_id', $request->plantao_id);
        }

        return Inertia::render('Ocorrencias/Index', [
            'ocorrencias' => $query->orderBy('horario', 'desc')->get(),
        ]);
    }

    public function create()
    {
        $plantoes = Plantao::with('cuidador.user', 'escala')->get();
        return Inertia::render('Ocorrencias/Create', [
            'plantoes' => $plantoes,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'plantao_id' => 'required|exists:plantoes,id',
            'tipo' => 'required|string|max:100',
            'descricao' => 'required|string|max:2000',
            'anexos.*' => 'nullable|file|image|max:5120',
        ]);

        $ocorrencia = Ocorrencia::create([
            'plantao_id' => $validated['plantao_id'],
            'horario' => now(),
            'tipo' => $validated['tipo'],
            'descricao' => $validated['descricao'],
            'responsavel_id' => auth()->id(),
        ]);

        if ($request->hasFile('anexos')) {
            foreach ($request->file('anexos') as $anexo) {
                $caminho = $anexo->store('ocorrencias/' . $ocorrencia->id, 'public');
                $ocorrencia->anexos()->create(['caminho_arquivo' => $caminho]);
            }
        }

        return to_route('ocorrencias.index')->with('success', 'Ocorrência registrada');
    }

    public function show(Ocorrencia $ocorrencia)
    {
        return Inertia::render('Ocorrencias/Show', [
            'ocorrencia' => $ocorrencia->load('plantao.cuidador.user', 'responsavel', 'anexos'),
        ]);
    }

    public function update(Request $request, Ocorrencia $ocorrencia)
    {
        $validated = $request->validate([
            'tipo' => 'sometimes|string|max:100',
            'descricao' => 'sometimes|string|max:2000',
        ]);

        $ocorrencia->update($validated);

        return to_route('ocorrencias.show', $ocorrencia)->with('success', 'Ocorrência atualizada');
    }

    public function destroy(Ocorrencia $ocorrencia)
    {
        foreach ($ocorrencia->anexos as $anexo) {
            Storage::disk('public')->delete($anexo->caminho_arquivo);
        }

        $ocorrencia->delete();

        return to_route('ocorrencias.index')->with('success', 'Ocorrência excluída');
    }
}