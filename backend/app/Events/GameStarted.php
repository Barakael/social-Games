<?php

namespace App\Events;

use App\Models\GameRoom;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class GameStarted implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public GameRoom $room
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
            'game_type' => $this->room->game_type,
            'current_phase' => $this->room->current_phase,
            'state' => $this->room->state,
        ];
    }
}
