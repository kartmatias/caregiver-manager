<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FinanceiroMensal extends Model
{
    protected $fillable = ['cuidador_id', 'mes', 'ano', 'horas_diurnas', 'horas_noturnas', 'horas_fim_semana', 'valor_total'];

    public function cuidador()
    {
        return $this->belongsTo(Cuidador::class);
    }
}
