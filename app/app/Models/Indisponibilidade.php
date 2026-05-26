<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Indisponibilidade extends Model
{
    protected $fillable = ['cuidador_id', 'inicio', 'fim', 'motivo'];

    public function cuidador()
    {
        return $this->belongsTo(Cuidador::class);
    }
}
