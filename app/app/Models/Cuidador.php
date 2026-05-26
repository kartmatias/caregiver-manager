<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Cuidador extends Model
{
    protected $fillable = ['user_id', 'ativo'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function plantoes()
    {
        return $this->hasMany(Plantao::class);
    }

    public function indisponibilidades()
    {
        return $this->hasMany(Indisponibilidade::class);
    }

    public function financeiroMensal()
    {
        return $this->hasMany(FinanceiroMensal::class);
    }
}
