<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ocorrencia extends Model
{
    protected $fillable = ['plantao_id', 'horario', 'tipo', 'descricao', 'responsavel_id'];

    public function plantao()
    {
        return $this->belongsTo(Plantao::class);
    }

    public function responsavel()
    {
        return $this->belongsTo(User::class, 'responsavel_id');
    }

    public function anexos()
    {
        return $this->hasMany(AnexoOcorrencia::class);
    }
}
