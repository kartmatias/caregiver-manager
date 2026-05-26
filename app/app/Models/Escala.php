<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Escala extends Model
{
    protected $fillable = ['mes', 'ano', 'status'];

    public function plantoes()
    {
        return $this->hasMany(Plantao::class);
    }
}
