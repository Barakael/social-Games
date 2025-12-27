<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('game_rooms', function (Blueprint $table) {
            $table->id();
            $table->string('code', 6)->unique();
            $table->string('game_type');
            $table->unsignedBigInteger('host_id')->nullable();
            $table->enum('status', ['waiting', 'in_progress', 'ended'])->default('waiting');
            $table->json('settings')->nullable();
            $table->json('state')->nullable();
            $table->integer('max_players')->default(20);
            $table->string('current_phase')->nullable();
            $table->timestamp('started_at')->nullable();
            $table->timestamp('ended_at')->nullable();
            $table->timestamps();

            $table->index('code');
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('game_rooms');
    }
};
