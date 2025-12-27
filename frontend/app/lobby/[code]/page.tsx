'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useSearchParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { Card } from '@/components/ui/Card'
import { apiClient } from '@/lib/api/client'

interface Player {
  id: string | number
  name: string
  is_host?: boolean
  isHost?: boolean
  is_connected?: boolean
  connected?: boolean
}

export default function LobbyPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  
  const code = params.code as string
  const gameName = searchParams.get('game') || 'spy-catch'
  const playerName = searchParams.get('name') || 'Player'
  
  const [players, setPlayers] = useState<Player[]>([])
  const [copied, setCopied] = useState(false)
  const [isHost, setIsHost] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setMounted(true)
  }, [])

  // Fetch room data from backend
  useEffect(() => {
    if (!mounted || !code) return
    
    const fetchRoomData = async () => {
      try {
        const response = await apiClient.getRoomDetails(code)
        if (response.error) {
          setError(response.error)
          setLoading(false)
          return
        }
        
        const players_data = response.data?.players || []
        const normalized_players = players_data.map((p: any) => ({
          id: p.id,
          name: p.name,
          isHost: p.is_host,
          connected: p.is_connected,
        }))
        
        setPlayers(normalized_players)
        setIsHost(normalized_players[0]?.isHost || false)
        setError('')
        setLoading(false)
      } catch (err) {
        console.error('Failed to fetch room:', err)
        // Only set error once, don't keep polling if failed
        if (loading) {
          setError('Failed to connect to server. Check if backend is running on localhost:8000')
          setLoading(false)
        }
      }
    }
    
    fetchRoomData()
    
    // Poll less frequently - every 3 seconds only if successfully loaded
    if (!loading && !error) {
      const interval = setInterval(fetchRoomData, 3000)
      return () => clearInterval(interval)
    }
  }, [mounted, code, loading])

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(code.toUpperCase())
      setCopied(true)
      if ('vibrate' in navigator) {
        navigator.vibrate(50)
      }
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleStartGame = async () => {
    try {
      const response = await apiClient.startGame(code)
      if (response.error) {
        setError(response.error)
        return
      }
      router.push(`/game/${code}?name=${encodeURIComponent(playerName)}`)
    } catch (err) {
      setError('Failed to start game')
    }
  }

  const handleKickPlayer = (playerId: string) => {
    setPlayers((prev) => prev.filter((p) => p.id !== playerId))
  }

  const gameInfo = {
    'spy-catch': { name: 'Spy Catch', emoji: '🕵️', minPlayers: 3 },
    'police-thief': { name: 'Police & Thief', emoji: '👮', minPlayers: 4 },
    'trivia': { name: 'Trivia Challenge', emoji: '🧠', minPlayers: 2 },
    'pictionary': { name: 'Pictionary', emoji: '🎨', minPlayers: 3 },
    'truth-dare': { name: 'Truth or Dare', emoji: '🎭', minPlayers: 3 },
    'mafia': { name: 'Mafia', emoji: '🐺', minPlayers: 6 },
  }[gameName] || { name: 'Game', emoji: '🎮', minPlayers: 3 }

  const canStart = players.length >= gameInfo.minPlayers

  return (
    <div className="min-h-screen flex flex-col p-6 safe-area-top safe-area-bottom">
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="text-6xl mb-4"
        >
          {gameInfo.emoji}
        </motion.div>
        <h1 className="text-3xl font-display font-bold mb-2">{gameInfo.name}</h1>
        <p className="text-text-secondary">Waiting for players to join...</p>
      </div>

      {/* Game Code */}
      <Card className="mb-6">
        <div className="text-center">
          <p className="text-text-secondary text-sm mb-2">Game Code</p>
          <div className="flex items-center justify-center gap-4">
            <div className="text-4xl font-bold tracking-widest text-gradient">
              {code.toUpperCase()}
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopyCode}
              className="min-h-[40px]"
            >
              {copied ? '✓ Copied' : '📋 Copy'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Players List */}
      <div className="flex-1 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">
            Players ({players.length}/{gameInfo.minPlayers}+ needed)
          </h2>
          {!canStart && (
            <span className="badge badge-warning">Waiting...</span>
          )}
          {canStart && (
            <span className="badge badge-success">Ready!</span>
          )}
        </div>

        <div className="space-y-3">
          <AnimatePresence>
            {players.map((player, index) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar name={player.name} size="md" />
                    <div>
                      <div className="font-semibold flex items-center gap-2">
                        {player.name}
                        {player.isHost && (
                          <span className="badge badge-info text-xs">Host</span>
                        )}
                      </div>
                      <div className="text-sm text-text-tertiary">
                        {player.connected ? '🟢 Connected' : '🔴 Disconnected'}
                      </div>
                    </div>
                  </div>
                  {isHost && !player.isHost && (
                    <button
                      onClick={() => handleKickPlayer(player.id)}
                      className="text-danger hover:text-red-400 transition-colors px-4 py-2"
                    >
                      ✕
                    </button>
                  )}
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {players.length === 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-8 text-text-tertiary"
          >
            <p className="text-lg mb-2">👻</p>
            <p>Waiting for other players to join...</p>
            <p className="text-sm mt-2">Share the game code with your friends!</p>
          </motion.div>
        )}
      </div>

      {/* Actions */}
      <div className="space-y-3">
        {isHost && (
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleStartGame}
            disabled={!canStart}
          >
            {canStart ? '🚀 Start Game' : `Need ${gameInfo.minPlayers - players.length} more player(s)`}
          </Button>
        )}
        {!isHost && (
          <Card className="text-center py-4">
            <p className="text-text-secondary">
              Waiting for host to start the game...
            </p>
          </Card>
        )}
        <Button
          variant="secondary"
          size="md"
          fullWidth
          onClick={() => router.push('/')}
        >
          Leave Lobby
        </Button>
      </div>
    </div>
  )
}
