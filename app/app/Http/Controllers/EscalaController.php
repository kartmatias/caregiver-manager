<?php

namespace App\Http\Controllers;

use App\Models\Escala;
use App\Models\Cuidador;
use App\Services\EscalaGeneratorService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class EscalaController extends Controller
{
    public function __construct(private EscalaGeneratorService $generator)
    {
    }

    public function index()
    {
        $escalas = Escala::orderBy('ano', 'desc')->orderBy('mes', 'desc')->get();
        return Inertia::render('Escala/Index', [
            'escalas' => $escalas->load('plantoes.cuidador.user'),
        ]);
    }

    public function create()
    {
        $cuidadores = Cuidador::where('ativo', true)->with('user')->get();
        return Inertia::render('Escala/Create', [
            'cuidadores' => $cuidadores,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'mes' => 'required|integer|min:1|max:12',
            'ano' => 'required|integer|min:2024',
        ]);

        $existente = Escala::where('mes', $validated['mes'])
            ->where('ano', $validated['ano'])
            ->first();

        if ($existente) {
            return back()->withErrors(['error' => 'Escala já existe para este período']);
        }

        $escala = $this->generator->gerar($validated['mes'], $validated['ano']);

        return to_route('escalas.index')->with('success', 'Escala gerada com sucesso');
    }

    public function show(Escala $escala)
    {
        return Inertia::render('Escala/Show', [
            'escala' => $escala->load(['plantoes.cuidador.user', 'plantoes.troca']),
        ]);
    }

    public function edit(Escala $escala)
    {
        $cuidadores = Cuidador::where('ativo', true)->with('user')->get();
        return Inertia::render('Escala/Edit', [
            'escala' => $escala->load('plantoes.cuidador.user'),
            'cuidadores' => $cuidadores,
        ]);
    }

    public function update(Request $request, Escala $escala)
    {
        if ($escala->status === 'publicada') {
            return back()->withErrors(['error' => 'Escala publicada não pode ser editada']);
        }

        $validated = $request->validate([
            'status' => 'sometimes|in:rascunho,revisao,publicada',
        ]);

        $escala->update($validated);

        return to_route('escalas.show', $escala)->with('success', 'Escala atualizada');
    }

    public function destroy(Escala $escala)
    {
        if ($escala->status === 'publicada') {
            return back()->withErrors(['error' => 'Escala publicada não pode ser excluída']);
        }

        DB::transaction(function () use ($escala) {
            $escala->plantoes()->delete();
            $escala->delete();
        });

        return to_route('escalas.index')->with('success', 'Escala excluída');
    }

    public function publicar(Request $request, Escala $escala)
    {
        $erros = $this->generator->validarCobertura($escala);
        if (!empty($erros)) {
            return back()->withErrors(['error' => 'Escala inválida: ' . implode(', ', $erros)]);
        }

        $escala->update(['status' => 'publicada']);

        return to_route('escalas.show', $escala)->with('success', 'Escala publicada');
    }

    public function validar(Escala $escala)
    {
        $erros = $this->generator->validarCobertura($escala);
        return response()->json(['valida' => empty($erros), 'erros' => $erros]);
    }
}