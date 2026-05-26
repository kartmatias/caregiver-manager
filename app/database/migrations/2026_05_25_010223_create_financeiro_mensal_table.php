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
        Schema::create('financeiro_mensal', function (Blueprint $table) {
            $table->id();
            $table->foreignId('cuidador_id')->constrained('cuidadores')->onDelete('cascade');
            $table->tinyInteger('mes');
            $table->smallInteger('ano');
            $table->decimal('horas_diurnas', 5, 2)->default(0);
            $table->decimal('horas_noturnas', 5, 2)->default(0);
            $table->decimal('horas_fim_semana', 5, 2)->default(0);
            $table->decimal('valor_total', 10, 2)->default(0);
            $table->timestamps();
            $table->unique(['cuidador_id', 'mes', 'ano']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('financeiro_mensal');
    }
};
