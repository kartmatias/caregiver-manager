<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TrocaEscala extends Model
{
    protected $fillable = ['plantao_origem_id', 'plantao_destino_id', 'solicitante_id', 'status'];

    public function plantaoOrigem()
    {
        return $this->belongsTo(Plantao::class, 'plantao_origem_id');
    }

    public function plantaoDestino()
    {
        return $this->belongsTo(Plantao::class, 'plantao_destino_id');
    }

    public function solicitante()
    {
        return $this->belongsTo(User::class, 'solicitante_id');
    }
}
