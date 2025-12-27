<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class GameRoom extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'game_type',
        'host_id',
        'status',
        'settings',
        'state',
        'max_players',
        'current_phase',
        'started_at',
        'ended_at',
    ];

    protected $casts = [
        'settings' => 'array',
        'state' => 'array',
        'started_at' => 'datetime',
        'ended_at' => 'datetime',
    ];

    public function players()
    {
        return $this->hasMany(Player::class, 'room_id');
    }

    public function host()
    {
        return $this->belongsTo(Player::class, 'host_id');
    }

    public function votes()
    {
        return $this->hasMany(Vote::class, 'room_id');
    }

    /**
     * Generate a unique game code
     */
    public static function generateUniqueCode(): string
    {
        do {
            $code = strtoupper(Str::random(6));
        } while (self::where('code', $code)->exists());

        return $code;
    }

    /**
     * Check if room is full
     */
    public function isFull(): bool
    {
        return $this->players()->count() >= $this->max_players;
    }

    /**
     * Check if room can start
     */
    public function canStart(): bool
    {
        $minPlayers = config('game.min_players.' . $this->game_type, 3);
        return $this->players()->count() >= $minPlayers;
    }

    /**
     * Get active rooms
     */
    public function scopeActive($query)
    {
        return $query->whereIn('status', ['waiting', 'in_progress']);
    }
}
