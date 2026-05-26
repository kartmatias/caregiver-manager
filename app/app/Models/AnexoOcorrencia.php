<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AnexoOcorrencia extends Model
{
    protected $fillable = ['ocorrencia_id', 'caminho_arquivo'];

    public function ocorrencia()
    {
        return $this->belongsTo(Ocorrencia::class);
    }
}
