'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { GameCodeInput } from '@/components/ui/GameCodeInput'
import { Card } from '@/components/ui/Card'
import { useRouter } from 'next/navigation'
import { apiClient } from '@/lib/api/client'

const games = [
  {
    id: 'spy-catch',
    name: 'Spy Catch',
    emoji: '🕵️',
    description: 'Find the spy before time runs out',
    players: '3-10 players',
    duration: '10-15 min',
  },
  {
    id: 'police-thief',
    name: 'Police & Thief',
    emoji: '👮',
    description: 'Catch the thief or escape justice',
    players: '4-12 players',
    duration: '15-20 min',
  },
  {
    id: 'trivia',
    name: 'Trivia Challenge',
    emoji: '🧠',
    description: 'Test your knowledge in real-time',
    players: '2-20 players',
    duration: '10-15 min',
  },
  {
    id: 'pictionary',
    name: 'Pictionary',
    emoji: '🎨',
    description: 'Draw and guess with friends',
    players: '3-12 players',
    duration: '15-20 min',
  },
  {
    id: 'truth-dare',
    name: 'Truth or Dare',
    emoji: '🎭',
    description: 'Classic party game with a twist',
    players: '3-10 players',
    duration: '10-30 min',
  },
  {
    id: 'mafia',
    name: 'Mafia / Werewolf',
    emoji: '🐺',
    description: 'Survive the night, find the mafia',
    players: '6-20 players',
    duration: '20-40 min',
  },
]

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [mode, setMode] = useState<'menu' | 'join' | 'create'>('menu')
  const [selectedGame, setSelectedGame] = useState<string | null>(null)
  const [playerName, setPlayerName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleJoinGame = async (code: string) => {
    if (!playerName.trim()) {
      setError('Please enter your name first')
      return
    }
    setLoading(true)
    setError('')
    
    try {
      const response = await apiClient.joinRoom(code, playerName)
      if (response.error) {
        setError(response.error)
        setLoading(false)
        return
      }
      // Store player ID in localStorage for session
      if (response.data?.player?.id) {
        localStorage.setItem('player_id', response.data.player.id.toString())
      }
      router.push(`/game/${code}?name=${encodeURIComponent(playerName)}`)
    } catch (err) {
      setError('Failed to join game')
      setLoading(false)
    }
  }

  const handleCreateRoom = async () => {
    if (!playerName.trim()) {
      setError('Please enter your name first')
      return
    }
    if (!selectedGame) {
      setError('Please select a game first')
      return
    }
    
    setLoading(true)
    setError('')
    
    try {
      const response = await apiClient.createRoom(selectedGame, playerName)
      if (response.error) {
        setError(response.error)
        setLoading(false)
        return
      }
      
      const code = response.data?.room?.code
      if (!code) {
        setError('Failed to create room')
        setLoading(false)
        return
      }
      
      // Store player ID in localStorage for session
      if (response.data?.player?.id) {
        localStorage.setItem('player_id', response.data.player.id.toString())
      }
      
      router.push(`/lobby/${code}?game=${selectedGame}&name=${encodeURIComponent(playerName)}`)
    } catch (err) {
      setError('Failed to create room')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 safe-area-top safe-area-bottom">
      {mounted && (
        <AnimatePresence mode="wait">
          {mode === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md"
          >
            {/* Logo and Title */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="text-7xl mb-4"
              >
                🎉
              </motion.div>
              <h1 className="text-4xl font-display font-bold text-gradient mb-2">
                Party Games
              </h1>
              <p className="text-text-secondary">Play social games with friends</p>
            </div>

            {/* Main Actions */}
            <div className="space-y-4">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => setMode('create')}
              >
                🎮 Create Game
              </Button>
              <Button
                variant="secondary"
                size="lg"
                fullWidth
                onClick={() => setMode('join')}
              >
                🔗 Join Game
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="mt-12 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary-400">6</div>
                <div className="text-xs text-text-tertiary">Games</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent-400">3-20</div>
                <div className="text-xs text-text-tertiary">Players</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-success">Free</div>
                <div className="text-xs text-text-tertiary">Always</div>
              </div>
            </div>
          </motion.div>
        )}

        {mode === 'join' && (
          <motion.div
            key="join"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-md"
          >
            <button
              onClick={() => setMode('menu')}
              className="mb-6 text-text-secondary hover:text-text-primary transition-colors"
            >
              ← Back
            </button>

            <h2 className="text-3xl font-display font-bold mb-2">Join Game</h2>
            <p className="text-text-secondary mb-8">
              Enter your name and the game code
            </p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Your Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="input"
                  maxLength={20}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Game Code</label>
                <GameCodeInput
                  onSubmit={handleJoinGame}
                  loading={loading}
                  error={error}
                />
              </div>

              {error && (
                <p className="text-danger text-sm text-center">{error}</p>
              )}
            </div>
          </motion.div>
        )}

        {mode === 'create' && (
          <motion.div
            key="create"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-2xl"
          >
            <button
              onClick={() => setMode('menu')}
              className="mb-6 text-text-secondary hover:text-text-primary transition-colors"
            >
              ← Back
            </button>

            <h2 className="text-3xl font-display font-bold mb-2">Create Game</h2>
            <p className="text-text-secondary mb-6">
              Choose a game and enter your name
            </p>

            {/* Name Input */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                className="input"
                maxLength={20}
              />
            </div>

            {/* Game Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-4">Select Game</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {games.map((game) => (
                  <Card
                    key={game.id}
                    interactive
                    selected={selectedGame === game.id}
                    onClick={() => setSelectedGame(game.id)}
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">{game.emoji}</div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1">{game.name}</h3>
                        <p className="text-text-secondary text-sm mb-2">
                          {game.description}
                        </p>
                        <div className="flex gap-2 text-xs text-text-tertiary">
                          <span>👥 {game.players}</span>
                          <span>⏱️ {game.duration}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {error && (
              <p className="text-danger text-sm text-center mb-4">{error}</p>
            )}

            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleCreateRoom}
              loading={loading}
              disabled={!selectedGame || !playerName.trim()}
            >
              Create Room
            </Button>
          </motion.div>
        )}
        </AnimatePresence>
      )}
    </div>
  )
}
