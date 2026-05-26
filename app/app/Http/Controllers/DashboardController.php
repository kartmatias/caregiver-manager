<?php

namespace App\Http\Controllers;

use App\Models\Cuidador;
use App\Models\Escala;
use App\Models\Ocorrencia;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        $estatisticas = [
            'totalCuidadores' => Cuidador::count(),
            'cuidadoresAtivos' => Cuidador::where('ativo', true)->count(),
            'escalasPublicadas' => Escala::where('status', 'publicada')->count(),
            'ocorrenciasMes' => Ocorrencia::where('horario', '>=', Carbon::now()->startOfMonth())->count(),
        ];

        return Inertia::render('dashboard', [
            'estatisticas' => $estatisticas,
        ]);
    }
}
