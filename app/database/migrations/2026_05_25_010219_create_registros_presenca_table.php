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
        Schema::create('registros_presenca', function (Blueprint $table) {
            $table->id();
            $table->foreignId('plantao_id')->constrained('plantoes')->onDelete('cascade');
            $table->enum('tipo', ['checkin', 'checkout']);
            $table->dateTime('data_hora');
            $table->decimal('latitude', 10, 8)->nullable();
            $table->decimal('longitude', 11, 8)->nullable();
            $table->text('justificativa')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('registros_presenca');
    }
};
