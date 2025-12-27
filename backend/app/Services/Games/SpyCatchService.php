<?php

namespace App\Services\Games;

use App\Models\GameRoom;
use App\Models\Player;

class SpyCatchService
{
    private const LOCATIONS = [
        'Beach', 'Casino', 'Hospital', 'School', 'Restaurant', 'Airport',
        'Bank', 'Library', 'Theater', 'Museum', 'Gym', 'Office',
        'Park', 'Hotel', 'Mall', 'Church', 'Stadium', 'Train Station',
        'Spa', 'Zoo', 'Aquarium', 'Factory', 'Farm', 'Laboratory',
    ];

    /**
     * Assign roles to players
     */
    public function assignRoles(GameRoom $room): void
    {
        $players = $room->players;
        $location = $this->getRandomLocation();
        
        // Randomly select one spy
        $spyIndex = random_int(0, $players->count() - 1);

        foreach ($players as $index => $player) {
            $isSpy = ($index === $spyIndex);
            
            $player->update([
                'role' => $isSpy ? 'spy' : 'innocent',
                'role_data' => $isSpy ? [] : ['location' => $location],
            ]);
        }

        // Store location in room state
        $room->update([
            'state' => ['location' => $location],
        ]);
    }

    /**
     * Get initial game phase
     */
    public function getInitialPhase(): string
    {
        return 'role_reveal';
    }

    /**
     * Get initial state
     */
    public function getInitialState(GameRoom $room): array
    {
        return [
            'location' => $room->state['location'] ?? $this->getRandomLocation(),
            'phase_start_time' => now()->timestamp,
            'discussion_duration' => $room->settings['discussion_time'] ?? 180,
            'voting_duration' => $room->settings['voting_time'] ?? 30,
        ];
    }

    /**
     * Handle player actions
     */
    public function handleAction(GameRoom $room, Player $player, string $action, array $data): mixed
    {
        return match($action) {
            'vote' => $this->handleVote($room, $player, $data),
            'ready' => $this->handleReady($room, $player),
            'guess_location' => $this->handleGuessLocation($room, $player, $data),
            default => throw new \Exception("Unknown action: {$action}"),
        };
    }

    /**
     * Get next phase
     */
    public function getNextPhase(GameRoom $room): string
    {
        return match($room->current_phase) {
            'role_reveal' => 'discussion',
            'discussion' => 'voting',
            'voting' => 'results',
            default => 'ended',
        };
    }

    /**
     * Update state for new phase
     */
    public function updateState(GameRoom $room, string $newPhase): array
    {
        $state = $room->state;
        $state['phase_start_time'] = now()->timestamp;
        
        if ($newPhase === 'voting') {
            $state['votes'] = [];
        }

        return $state;
    }

    /**
     * Check win condition
     */
    public function checkWinCondition(GameRoom $room): ?string
    {
        if ($room->current_phase !== 'results') {
            return null;
        }

        $votes = $room->votes()->where('vote_type', 'suspect')->get();
        $voteCounts = $votes->groupBy('target_player_id')
            ->map->count()
            ->sortDesc();

        if ($voteCounts->isEmpty()) {
            return 'spy'; // Spy wins if no votes
        }

        $accusedId = $voteCounts->keys()->first();
        $accused = Player::find($accusedId);

        return $accused->role === 'spy' ? 'innocents' : 'spy';
    }

    private function handleVote(GameRoom $room, Player $player, array $data): array
    {
        $room->votes()->create([
            'player_id' => $player->id,
            'target_player_id' => $data['target_player_id'],
            'vote_type' => 'suspect',
        ]);

        broadcast(new \App\Events\VoteCast($room, $player));

        return ['success' => true];
    }

    private function handleReady(GameRoom $room, Player $player): array
    {
        $player->update(['status' => 'ready']);
        
        // Check if all ready
        $allReady = $room->players()->where('status', '!=', 'ready')->count() === 0;
        
        if ($allReady) {
            app(\App\Services\GameService::class)->advancePhase($room);
        }

        return ['success' => true, 'all_ready' => $allReady];
    }

    private function handleGuessLocation(GameRoom $room, Player $player, array $data): array
    {
        if ($player->role !== 'spy') {
            return ['success' => false, 'error' => 'Only spy can guess location'];
        }

        $correct = strtolower($data['location']) === strtolower($room->state['location']);

        if ($correct) {
            // Spy wins by guessing correctly
            app(\App\Services\GameService::class)->endGame($room, 'spy');
        }

        return ['success' => true, 'correct' => $correct];
    }

    private function getRandomLocation(): string
    {
        return self::LOCATIONS[array_rand(self::LOCATIONS)];
    }
}
