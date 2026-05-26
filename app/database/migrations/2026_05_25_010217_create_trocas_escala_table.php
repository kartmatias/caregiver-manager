<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('trocas_escala', function (Blueprint $table) {
            $table->id();
            $table->foreignId('plantao_origem_id')->constrained('plantoes')->onDelete('cascade');
            $table->foreignId('plantao_destino_id')->constrained('plantoes')->onDelete('cascade');
            $table->foreignId('solicitante_id')->constrained('users')->onDelete('cascade');
            $table->enum('status', ['pendente_cuidador', 'pendente_aprovacao', 'aprovada', 'rejeitada'])->default('pendente_cuidador');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('trocas_escala');
    }
};
