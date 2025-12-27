<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\GameRoomController;
use App\Http\Controllers\GameActionController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::get('/health', function () {
    return response()->json(['status' => 'ok']);
});

// Game Room Management - with session support
Route::middleware('web')->prefix('rooms')->group(function () {
    Route::post('/', [GameRoomController::class, 'create']);
    Route::get('/{code}', [GameRoomController::class, 'show']);
    Route::post('/{code}/join', [GameRoomController::class, 'join']);
    Route::post('/{code}/start', [GameRoomController::class, 'start']);
    Route::post('/{code}/leave', [GameRoomController::class, 'leave']);
});

// Game Actions - with session support
Route::middleware('web')->prefix('game')->group(function () {
    Route::post('/{code}/action', [GameActionController::class, 'handleAction']);
    Route::post('/{code}/vote', [GameActionController::class, 'vote']);
    Route::get('/{code}/state', [GameActionController::class, 'getState']);
});

// Player Routes
Route::prefix('player')->middleware('auth:sanctum')->group(function () {
    Route::get('/me', function (Request $request) {
        return $request->user();
    });
    Route::post('/reconnect', [GameActionController::class, 'reconnect']);
});
