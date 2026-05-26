<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RegistroPresenca extends Model
{
    protected $fillable = ['plantao_id', 'tipo', 'data_hora', 'latitude', 'longitude', 'justificativa'];

    public function plantao()
    {
        return $this->belongsTo(Plantao::class);
    }
}
