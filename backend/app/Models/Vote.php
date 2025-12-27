<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Vote extends Model
{
    use HasFactory;

    protected $fillable = [
        'room_id',
        'player_id',
        'target_player_id',
        'vote_type',
        'round',
    ];

    public function room()
    {
        return $this->belongsTo(GameRoom::class, 'room_id');
    }

    public function player()
    {
        return $this->belongsTo(Player::class, 'player_id');
    }

    public function targetPlayer()
    {
        return $this->belongsTo(Player::class, 'target_player_id');
    }
}
