<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Plantao extends Model
{
    protected $fillable = ['escala_id', 'cuidador_id', 'inicio', 'fim', 'bloco_horas'];

    public function escala()
    {
        return $this->belongsTo(Escala::class);
    }

    public function cuidador()
    {
        return $this->belongsTo(Cuidador::class);
    }

    public function registrosPresenca()
    {
        return $this->hasMany(RegistroPresenca::class);
    }

    public function ocorrencias()
    {
        return $this->hasMany(Ocorrencia::class);
    }
}
