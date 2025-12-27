<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Player extends Model
{
    use HasFactory;

    protected $fillable = [
        'room_id',
        'session_id',
        'name',
        'avatar_color',
        'is_host',
        'is_connected',
        'role',
        'role_data',
        'score',
        'status',
        'last_seen_at',
    ];

    protected $casts = [
        'is_host' => 'boolean',
        'is_connected' => 'boolean',
        'role_data' => 'array',
        'last_seen_at' => 'datetime',
    ];

    protected $hidden = [
        'role',
        'role_data',
    ];

    public function room()
    {
        return $this->belongsTo(GameRoom::class, 'room_id');
    }

    public function votes()
    {
        return $this->hasMany(Vote::class, 'player_id');
    }

    /**
     * Get player's public data (without role)
     */
    public function getPublicData(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'avatar_color' => $this->avatar_color,
            'is_host' => $this->is_host,
            'is_connected' => $this->is_connected,
            'score' => $this->score,
            'status' => $this->status,
        ];
    }

    /**
     * Get player's private data (includes role)
     */
    public function getPrivateData(): array
    {
        return array_merge($this->getPublicData(), [
            'role' => $this->role,
            'role_data' => $this->role_data,
        ]);
    }
}
