<?php

namespace App\Policies;

use App\Models\User;

class EscalaPolicy
{
    public function viewAny(User $user): bool
    {
        return in_array($user->role, ['admin', 'familiar', 'cuidador']);
    }

    public function view(User $user, \App\Models\Escala $escala): bool
    {
        return in_array($user->role, ['admin', 'familiar', 'cuidador']);
    }

    public function create(User $user): bool
    {
        return $user->role === 'admin';
    }

    public function update(User $user, \App\Models\Escala $escala): bool
    {
        return $user->role === 'admin';
    }

    public function delete(User $user, \App\Models\Escala $escala): bool
    {
        return $user->role === 'admin';
    }

    public function publish(User $user, \App\Models\Escala $escala): bool
    {
        return in_array($user->role, ['admin', 'familiar']);
    }

    public function gerar(User $user): bool
    {
        return $user->role === 'admin';
    }
}
