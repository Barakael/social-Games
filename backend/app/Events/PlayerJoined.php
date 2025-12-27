<?php

namespace App\Events;

use App\Models\GameRoom;
use App\Models\Player;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class PlayerJoined implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public GameRoom $room,
        public Player $player
    ) {}

    public function broadcastOn(): array
    {
        return [
            new Channel("room.{$this->room->code}"),
        ];
    }

    public function broadcastWith(): array
    {
        return [
            'player' => $this->player->getPublicData(),
            'players_count' => $this->room->players()->count(),
        ];
    }
}
