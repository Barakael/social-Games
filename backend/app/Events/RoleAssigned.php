<?php

namespace App\Events;

use App\Models\Player;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class RoleAssigned implements ShouldBroadcast
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public Player $player
    ) {}

    public function broadcastOn(): array
    {
        return [
            new PrivateChannel("player.{$this->player->id}"),
        ];
    }

    public function broadcastWith(): array
    {
        return [
            'role' => $this->player->role,
            'role_data' => $this->player->role_data,
        ];
    }
}
