// hooks/useGameConnection.ts - Custom hook for game connection management

import { useEffect } from 'react'
import { useGameStore } from '@/store/gameStore'
import { wsClient } from '@/lib/websocket/client'
import { apiClient } from '@/lib/api/client'

export function useGameConnection(roomCode: string) {
  const {
    setRoom,
    setPlayers,
    addPlayer,
    removePlayer,
    updatePlayer,
    updateRoomState,
    setConnected,
    setError,
    currentPlayer,
  } = useGameStore()

  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return

    // Connect to WebSocket
    wsClient.connect(roomCode)
    setConnected(true)

    // Subscribe to events
    const unsubscribePlayerJoined = wsClient.on('player-joined', (data) => {
      addPlayer(data.player)
    })

    const unsubscribePlayerLeft = wsClient.on('player-left', (data) => {
      removePlayer(data.player_id)
    })

    const unsubscribeGameStarted = wsClient.on('game-started', (data) => {
      updateRoomState(data.state)
    })

    const unsubscribePhaseChanged = wsClient.on('phase-changed', (data) => {
      updateRoomState(data.state)
    })

    const unsubscribeRoleAssigned = wsClient.on('role-assigned', (data) => {
      if (currentPlayer) {
        updatePlayer(currentPlayer.id, {
          role: data.role,
          role_data: data.role_data,
        })
      }
    })

    const unsubscribeVoteCast = wsClient.on('vote-cast', (data) => {
      // Handle vote cast
      console.log('Vote cast:', data)
    })

    const unsubscribeGameEnded = wsClient.on('game-ended', (data) => {
      updateRoomState({ ...data.state, winner: data.winner })
    })

    // Fetch initial room data
    const fetchRoomData = async () => {
      const response = await apiClient.getRoomDetails(roomCode)
      if (response.data) {
        setRoom(response.data.room)
        setPlayers(response.data.players)
      } else if (response.error) {
        setError(response.error)
      }
    }

    fetchRoomData()

    // Cleanup
    return () => {
      unsubscribePlayerJoined()
      unsubscribePlayerLeft()
      unsubscribeGameStarted()
      unsubscribePhaseChanged()
      unsubscribeRoleAssigned()
      unsubscribeVoteCast()
      unsubscribeGameEnded()
      wsClient.disconnect()
      setConnected(false)
    }
  }, [roomCode])

  return {
    connected: wsClient.isConnected(),
  }
}
