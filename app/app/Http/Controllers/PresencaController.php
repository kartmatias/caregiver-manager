<?php

namespace App\Http\Controllers;

use App\Models\Plantao;
use App\Models\RegistroPresenca;
use Illuminate\Http\Request;
use Carbon\Carbon;
use Inertia\Inertia;

class PresencaController extends Controller
{
    public function index(Request $request)
    {
        $query = RegistroPresenca::with('plantao.cuidador.user');

        if ($request->has('plantao_id')) {
            $query->where('plantao_id', $request->plantao_id);
        }

        return Inertia::render('Presenca/Index', [
            'registros' => $query->orderBy('data_hora', 'desc')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'plantao_id' => 'required|exists:plantoes,id',
            'tipo' => 'required|in:checkin,checkout',
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
            'justificativa' => 'nullable|string|max:500',
        ]);

        $plantao = Plantao::with('cuidador.user')->findOrFail($validated['plantao_id']);
        $horaAtual = Carbon::now();
        $inicio = Carbon::parse($plantao->inicio);
        $fim = Carbon::parse($plantao->fim);

        $dentroHorario = $horaAtual->between($inicio->subMinutes(30), $fim->addMinutes(30));

        if (!$dentroHorario && empty($validated['justificativa'])) {
            return back()->withErrors(['error' => 'Fora do horário do plantão. Justificativa obrigatória.']);
        }

        $registro = RegistroPresenca::create([
            'plantao_id' => $validated['plantao_id'],
            'tipo' => $validated['tipo'],
            'data_hora' => $horaAtual,
            'latitude' => $validated['latitude'] ?? null,
            'longitude' => $validated['longitude'] ?? null,
            'justificativa' => $validated['justificativa'] ?? null,
        ]);

        return back()->with('success', ucfirst($validated['tipo']) . ' registrado');
    }

    public function show(RegistroPresenca $registroPresenca)
    {
        return Inertia::render('Presenca/Show', [
            'registro' => $registroPresenca->load('plantao.cuidador.user'),
        ]);
    }
}