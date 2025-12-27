<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('players', function (Blueprint $table) {
            $table->id();
            $table->foreignId('room_id')->constrained('game_rooms')->onDelete('cascade');
            $table->string('session_id');
            $table->string('name');
            $table->string('avatar_color');
            $table->boolean('is_host')->default(false);
            $table->boolean('is_connected')->default(true);
            $table->string('role')->nullable();
            $table->json('role_data')->nullable();
            $table->integer('score')->default(0);
            $table->string('status')->default('active');
            $table->timestamp('last_seen_at')->nullable();
            $table->timestamps();

            $table->index(['room_id', 'session_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('players');
    }
};
