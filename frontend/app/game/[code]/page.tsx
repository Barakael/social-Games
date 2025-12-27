'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useSearchParams, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { Card, RoleCard } from '@/components/ui/Card'
import { CountdownTimer } from '@/components/ui/CountdownTimer'

type GamePhase = 'role-reveal' | 'discussion' | 'voting' | 'results'

interface Player {
  id: string
  name: string
  role?: 'spy' | 'innocent'
  votedFor?: string
  alive: boolean
}

export default function GamePage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  
  const code = params.code as string
  const playerName = searchParams.get('name') || 'Player'
  
  const [phase, setPhase] = useState<GamePhase>('role-reveal')
  const [players, setPlayers] = useState<Player[]>([
    { id: '1', name: playerName, role: 'innocent', alive: true },
    { id: '2', name: 'Alice', role: 'spy', alive: true },
    { id: '3', name: 'Bob', role: 'innocent', alive: true },
    { id: '4', name: 'Charlie', role: 'innocent', alive: true },
  ])
  const [currentPlayer] = useState(players[0])
  const [roleRevealed, setRoleRevealed] = useState(false)
  const [selectedVote, setSelectedVote] = useState<string | null>(null)
  const [location] = useState('Beach')

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleRoleReveal = () => {
    setRoleRevealed(true)
    setTimeout(() => {
      setPhase('discussion')
    }, 3000)
  }

  const handleVote = () => {
    if (!selectedVote) return
    
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === currentPlayer.id ? { ...p, votedFor: selectedVote } : p
      )
    )
    
    // In real app, wait for all players to vote
    setTimeout(() => {
      setPhase('results')
    }, 1000)
  }

  const handleDiscussionComplete = () => {
    setPhase('voting')
  }

  const handlePlayAgain = () => {
    router.push(`/lobby/${code}?name=${encodeURIComponent(playerName)}`)
  }

  return (
    <div className="min-h-screen flex flex-col p-6 safe-area-top safe-area-bottom">
      <AnimatePresence mode="wait">
        {/* Role Reveal Phase */}
        {phase === 'role-reveal' && (
          <motion.div
            key="role-reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center"
          >
            <h2 className="text-2xl font-bold mb-8 text-center">
              Your Secret Role
            </h2>
            
            {!roleRevealed ? (
              <RoleCard
                roleName={
                  currentPlayer.role === 'spy'
                    ? '🕵️ You are the SPY'
                    : '✅ You are INNOCENT'
                }
                description={
                  currentPlayer.role === 'spy'
                    ? `You don't know the location. Blend in and figure it out without getting caught!`
                    : `The location is: ${location}. Find the spy who doesn't know it!`
                }
                revealed={false}
                onReveal={handleRoleReveal}
              />
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="role-card"
              >
                <h2 className="text-4xl font-bold text-gradient mb-4">
                  {currentPlayer.role === 'spy' ? '🕵️ You are the SPY' : '✅ You are INNOCENT'}
                </h2>
                <p className="text-text-secondary text-center text-lg leading-relaxed">
                  {currentPlayer.role === 'spy'
                    ? `You don't know the location. Blend in and figure it out without getting caught!`
                    : `The location is: ${location}. Find the spy who doesn't know it!`}
                </p>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Discussion Phase */}
        {phase === 'discussion' && (
          <motion.div
            key="discussion"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col"
          >
            {/* Timer */}
            <div className="flex flex-col items-center mb-8">
              <CountdownTimer
                duration={180}
                onComplete={handleDiscussionComplete}
                size="lg"
              />
              <p className="text-text-secondary mt-4">Discussion Time</p>
            </div>

            {/* Location Reminder (only for innocents) */}
            {currentPlayer.role === 'innocent' && (
              <Card className="mb-6 text-center bg-primary-500/10 border-2 border-primary-500">
                <p className="text-sm text-text-secondary mb-1">Location</p>
                <p className="text-2xl font-bold text-gradient">{location}</p>
              </Card>
            )}

            {/* Spy Reminder */}
            {currentPlayer.role === 'spy' && (
              <Card className="mb-6 text-center bg-danger/10 border-2 border-danger">
                <p className="text-sm text-text-secondary mb-1">Your Mission</p>
                <p className="text-lg font-semibold">Figure out the location!</p>
              </Card>
            )}

            {/* Players */}
            <div className="flex-1 mb-6">
              <h3 className="text-lg font-bold mb-4">Players ({players.length})</h3>
              <div className="grid grid-cols-2 gap-3">
                {players.map((player) => (
                  <Card
                    key={player.id}
                    className="flex flex-col items-center justify-center p-4"
                  >
                    <Avatar name={player.name} size="md" className="mb-2" />
                    <p className="text-sm font-semibold text-center">{player.name}</p>
                  </Card>
                ))}
              </div>
            </div>

            {/* Tips */}
            <Card className="mb-6 glass">
              <h4 className="font-bold mb-2 flex items-center gap-2">
                💡 Discussion Tips
              </h4>
              <ul className="text-sm text-text-secondary space-y-1">
                <li>• Ask questions about the location</li>
                <li>• Watch for suspicious answers</li>
                <li>• Don't reveal too much information</li>
              </ul>
            </Card>

            <Button
              variant="accent"
              size="lg"
              fullWidth
              onClick={handleDiscussionComplete}
            >
              Ready to Vote
            </Button>
          </motion.div>
        )}

        {/* Voting Phase */}
        {phase === 'voting' && (
          <motion.div
            key="voting"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col"
          >
            <h2 className="text-3xl font-display font-bold mb-2">Vote</h2>
            <p className="text-text-secondary mb-6">Who do you think is the spy?</p>

            {/* Timer */}
            <div className="flex justify-center mb-6">
              <CountdownTimer
                duration={30}
                onComplete={() => setPhase('results')}
                size="md"
              />
            </div>

            {/* Voting Cards */}
            <div className="flex-1 space-y-3 mb-6">
              {players
                .filter((p) => p.id !== currentPlayer.id)
                .map((player) => (
                  <Card
                    key={player.id}
                    interactive
                    selected={selectedVote === player.id}
                    onClick={() => setSelectedVote(player.id)}
                    className="vote-card"
                  >
                    <Avatar name={player.name} size="md" />
                    <div className="flex-1">
                      <p className="font-semibold">{player.name}</p>
                      {selectedVote === player.id && (
                        <p className="text-sm text-primary-400">Selected</p>
                      )}
                    </div>
                    {selectedVote === player.id && (
                      <div className="text-2xl">✓</div>
                    )}
                  </Card>
                ))}
            </div>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleVote}
              disabled={!selectedVote}
            >
              Submit Vote
            </Button>
          </motion.div>
        )}

        {/* Results Phase */}
        {phase === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex-1 flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="text-8xl mb-6"
            >
              🎉
            </motion.div>
            
            <h2 className="text-4xl font-display font-bold text-gradient mb-4">
              Innocents Win!
            </h2>
            
            <p className="text-text-secondary text-lg mb-8 text-center">
              The spy was caught!
            </p>

            {/* Reveal Roles */}
            <Card className="mb-8 w-full max-w-md">
              <h3 className="font-bold mb-4">Role Reveal</h3>
              <div className="space-y-2">
                {players.map((player) => (
                  <div key={player.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar name={player.name} size="sm" />
                      <span>{player.name}</span>
                    </div>
                    <span className={player.role === 'spy' ? 'text-danger' : 'text-success'}>
                      {player.role === 'spy' ? '🕵️ Spy' : '✅ Innocent'}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <div className="space-y-3 w-full max-w-md">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handlePlayAgain}
              >
                Play Again
              </Button>
              <Button
                variant="secondary"
                size="lg"
                fullWidth
                onClick={() => router.push('/')}
              >
                Back to Home
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
