<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('votes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('room_id')->constrained('game_rooms')->onDelete('cascade');
            $table->foreignId('player_id')->constrained('players')->onDelete('cascade');
            $table->foreignId('target_player_id')->constrained('players')->onDelete('cascade');
            $table->string('vote_type');
            $table->integer('round')->default(1);
            $table->timestamps();

            $table->unique(['room_id', 'player_id', 'round']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('votes');
    }
};
