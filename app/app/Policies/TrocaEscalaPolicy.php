<?php

namespace App\Policies;

use App\Models\User;

class TrocaEscalaPolicy
{
    public function viewAny(User $user): bool
    {
        return in_array($user->role, ['admin', 'familiar', 'cuidador']);
    }

    public function view(User $user, \App\Models\TrocaEscala $troca): bool
    {
        return in_array($user->role, ['admin', 'familiar']);
    }

    public function create(User $user): bool
    {
        return in_array($user->role, ['admin', 'cuidador']);
    }

    public function aceitar(User $user, \App\Models\TrocaEscala $troca): bool
    {
        return $user->role === 'cuidador' && $troca->plantaoDestino->cuidador->user_id === $user->id;
    }

    public function aprovar(User $user, \App\Models\TrocaEscala $troca): bool
    {
        return in_array($user->role, ['admin', 'familiar']);
    }

    public function reject(User $user, \App\Models\TrocaEscala $troca): bool
    {
        return in_array($user->role, ['admin', 'familiar']);
    }
}
