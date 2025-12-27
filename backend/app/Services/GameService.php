<?php

namespace App\Services;

use App\Models\GameRoom;
use App\Models\Player;
use App\Services\Games\SpyCatchService;
use App\Services\Games\MafiaService;
use App\Services\Games\TriviaService;
use Illuminate\Support\Facades\Redis;

class GameService
{
    /**
     * Initialize a game based on its type
     */
    public function initializeGame(GameRoom $room): void
    {
        $service = $this->getGameService($room->game_type);
        
        // Assign roles
        $service->assignRoles($room);
        
        // Set initial game state
        $room->update([
            'status' => 'in_progress',
            'current_phase' => $service->getInitialPhase(),
            'started_at' => now(),
            'state' => $service->getInitialState($room),
        ]);

        // Broadcast game start
        broadcast(new \App\Events\GameStarted($room));

        // Send private roles to each player
        foreach ($room->players as $player) {
            broadcast(new \App\Events\RoleAssigned($player));
        }
    }

    /**
     * Process player action
     */
    public function processAction(GameRoom $room, Player $player, string $action, array $data): mixed
    {
        $service = $this->getGameService($room->game_type);
        return $service->handleAction($room, $player, $action, $data);
    }

    /**
     * Advance to next phase
     */
    public function advancePhase(GameRoom $room): void
    {
        $service = $this->getGameService($room->game_type);
        $nextPhase = $service->getNextPhase($room);

        $room->update([
            'current_phase' => $nextPhase,
            'state' => $service->updateState($room, $nextPhase),
        ]);

        broadcast(new \App\Events\PhaseChanged($room, $nextPhase));

        // Check win condition
        $winner = $service->checkWinCondition($room);
        if ($winner) {
            $this->endGame($room, $winner);
        }
    }

    /**
     * End the game
     */
    public function endGame(GameRoom $room, ?string $winner = null): void
    {
        $room->update([
            'status' => 'ended',
            'ended_at' => now(),
            'state' => array_merge($room->state, [
                'winner' => $winner,
                'final_scores' => $room->players->pluck('score', 'id'),
            ]),
        ]);

        broadcast(new \App\Events\GameEnded($room, $winner));

        // Cleanup
        Redis::del("room:{$room->code}");
    }

    /**
     * Get the appropriate game service
     */
    private function getGameService(string $gameType)
    {
        return match($gameType) {
            'spy-catch' => app(SpyCatchService::class),
            'mafia' => app(MafiaService::class),
            'trivia' => app(TriviaService::class),
            default => throw new \Exception("Unknown game type: {$gameType}"),
        };
    }
}
