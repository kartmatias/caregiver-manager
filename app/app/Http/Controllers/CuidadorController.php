<?php

namespace App\Http\Controllers;

use App\Models\Cuidador;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class CuidadorController extends Controller
{
    public function index()
    {
        $cuidadores = Cuidador::with('user')->get();
        return Inertia::render('Cuidadores/Index', [
            'cuidadores' => $cuidadores,
        ]);
    }

    public function create()
    {
        return Inertia::render('Cuidadores/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'phone' => 'nullable|string|max:20',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
            'role' => 'cuidador',
            'status' => 'ativo',
            'password' => bcrypt('temp123'),
        ]);

        $cuidador = Cuidador::create([
            'user_id' => $user->id,
            'ativo' => true,
        ]);

        return to_route('cuidadores.index')->with('success', 'Cuidador criado com sucesso');
    }

    public function show(Cuidador $cuidador)
    {
        return Inertia::render('Cuidadores/Show', [
            'cuidador' => $cuidador->load('user', 'plantoes.escala', 'indisponibilidades'),
        ]);
    }

    public function edit(Cuidador $cuidador)
    {
        return Inertia::render('Cuidadores/Edit', [
            'cuidador' => $cuidador->load('user'),
        ]);
    }

    public function update(Request $request, Cuidador $cuidador)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => ['sometimes', 'email', Rule::unique('users')->ignore($cuidador->user_id)],
            'phone' => 'nullable|string|max:20',
            'ativo' => 'sometimes|boolean',
        ]);

        $cuidador->user->update($validated);
        if (isset($validated['ativo'])) {
            $cuidador->update(['ativo' => $validated['ativo']]);
        }

        return to_route('cuidadores.show', $cuidador)->with('success', 'Cuidador atualizado');
    }

    public function destroy(Cuidador $cuidador)
    {
        DB::transaction(function () use ($cuidador) {
            $cuidador->user->update(['status' => 'inativo']);
            $cuidador->update(['ativo' => false]);
        });

        return to_route('cuidadores.index')->with('success', 'Cuidador desativado');
    }
}