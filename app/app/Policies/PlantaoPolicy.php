<?php

namespace App\Policies;

use App\Models\User;

class PlantaoPolicy
{
    public function viewAny(User $user): bool
    {
        return in_array($user->role, ['admin', 'familiar', 'cuidador']);
    }

    public function view(User $user, \App\Models\Plantao $plantao): bool
    {
        return in_array($user->role, ['admin', 'familiar']);
    }

    public function viewProprio(User $user, \App\Models\Plantao $plantao): bool
    {
        return $user->role === 'cuidador' && $plantao->cuidador->user_id === $user->id;
    }

    public function update(User $user, \App\Models\Plantao $plantao): bool
    {
        return $user->role === 'admin';
    }

    public function delete(User $user, \App\Models\Plantao $plantao): bool
    {
        return $user->role === 'admin';
    }
}
