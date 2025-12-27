<?php

namespace App\Http\Controllers;

use App\Models\GameRoom;
use App\Models\Player;
use App\Services\GameService;
use Illuminate\Http\Request;

class GameRoomController extends Controller
{
    public function __construct(
        private GameService $gameService
    ) {}

    /**
     * Create a new game room
     */
    public function create(Request $request)
    {
        $validated = $request->validate([
            'game_type' => 'required|in:spy-catch,police-thief,trivia,pictionary,truth-dare,mafia',
            'player_name' => 'required|string|max:50',
            'max_players' => 'integer|min:3|max:20',
        ]);

        $room = GameRoom::create([
            'code' => GameRoom::generateUniqueCode(),
            'game_type' => $validated['game_type'],
            'status' => 'waiting',
            'max_players' => $validated['max_players'] ?? 20,
            'settings' => $this->getDefaultSettings($validated['game_type']),
            'state' => [],
        ]);

        // Create host player
        $player = Player::create([
            'room_id' => $room->id,
            'session_id' => $request->session()->getId(),
            'name' => $validated['player_name'],
            'avatar_color' => $this->generateAvatarColor(),
            'is_host' => true,
            'is_connected' => true,
            'status' => 'active',
        ]);

        $room->update(['host_id' => $player->id]);

        return response()->json([
            'room' => $room,
            'player' => $player->getPrivateData(),
        ], 201);
    }

    /**
     * Join an existing game room
     */
    public function join(Request $request, string $code)
    {
        $validated = $request->validate([
            'player_name' => 'required|string|max:50',
        ]);

        $room = GameRoom::where('code', strtoupper($code))
            ->active()
            ->firstOrFail();

        if ($room->isFull()) {
            return response()->json(['error' => 'Room is full'], 422);
        }

        if ($room->status !== 'waiting') {
            return response()->json(['error' => 'Game already started'], 422);
        }

        // Create player
        $player = Player::create([
            'room_id' => $room->id,
            'session_id' => $request->session()->getId(),
            'name' => $validated['player_name'],
            'avatar_color' => $this->generateAvatarColor(),
            'is_host' => false,
            'is_connected' => true,
            'status' => 'active',
        ]);

        // Broadcast player joined
        broadcast(new \App\Events\PlayerJoined($room, $player));

        return response()->json([
            'room' => $room,
            'player' => $player->getPrivateData(),
            'players' => $room->players->map->getPublicData(),
        ]);
    }

    /**
     * Get room details
     */
    public function show(string $code)
    {
        $room = GameRoom::where('code', strtoupper($code))
            ->with('players')
            ->firstOrFail();

        return response()->json([
            'room' => $room,
            'players' => $room->players->map->getPublicData(),
        ]);
    }

    /**
     * Start the game
     */
    public function start(Request $request, string $code)
    {
        $room = GameRoom::where('code', strtoupper($code))
            ->firstOrFail();

        $player = Player::where('room_id', $room->id)
            ->where('session_id', $request->session()->getId())
            ->first();

        if (!$player || !$player->is_host) {
            return response()->json(['error' => 'Only host can start the game'], 403);
        }

        if (!$room->canStart()) {
            return response()->json(['error' => 'Not enough players'], 422);
        }

        // Initialize game
        $this->gameService->initializeGame($room);

        return response()->json([
            'room' => $room->fresh(),
            'message' => 'Game started',
        ]);
    }

    /**
     * Leave room
     */
    public function leave(Request $request, string $code)
    {
        $room = GameRoom::where('code', strtoupper($code))->firstOrFail();
        
        $player = Player::where('room_id', $room->id)
            ->where('session_id', $request->session()->getId())
            ->first();

        if ($player) {
            if ($player->is_host) {
                // Transfer host or close room
                $newHost = $room->players()
                    ->where('id', '!=', $player->id)
                    ->where('is_connected', true)
                    ->first();

                if ($newHost) {
                    $newHost->update(['is_host' => true]);
                    $room->update(['host_id' => $newHost->id]);
                } else {
                    $room->update(['status' => 'ended']);
                }
            }

            $player->delete();
            broadcast(new \App\Events\PlayerLeft($room, $player));
        }

        return response()->json(['message' => 'Left room']);
    }

    private function getDefaultSettings(string $gameType): array
    {
        return match($gameType) {
            'spy-catch' => [
                'discussion_time' => 180,
                'voting_time' => 30,
                'location_set' => 'classic',
            ],
            'trivia' => [
                'question_count' => 10,
                'time_per_question' => 30,
                'categories' => ['general'],
            ],
            'mafia' => [
                'night_duration' => 120,
                'day_duration' => 180,
                'special_roles' => ['doctor', 'detective'],
            ],
            default => [],
        };
    }

    private function generateAvatarColor(): string
    {
        $colors = [
            'from-blue-500 to-blue-700',
            'from-purple-500 to-purple-700',
            'from-pink-500 to-pink-700',
            'from-green-500 to-green-700',
            'from-yellow-500 to-yellow-700',
            'from-red-500 to-red-700',
            'from-indigo-500 to-indigo-700',
            'from-teal-500 to-teal-700',
        ];

        return $colors[array_rand($colors)];
    }
}
