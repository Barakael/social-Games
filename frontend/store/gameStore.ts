// store/gameStore.ts - Zustand store for game state management

import { create } from 'zustand'

export interface Player {
  id: number
  name: string
  avatar_color: string
  is_host: boolean
  is_connected: boolean
  score: number
  status: string
  role?: string
  role_data?: any
}

export interface GameRoom {
  id: number
  code: string
  game_type: string
  status: 'waiting' | 'in_progress' | 'ended'
  current_phase?: string
  settings: any
  state: any
  max_players: number
}

interface GameState {
  // Room data
  room: GameRoom | null
  players: Player[]
  currentPlayer: Player | null
  
  // Connection state
  connected: boolean
  loading: boolean
  error: string | null
  
  // Actions
  setRoom: (room: GameRoom) => void
  setPlayers: (players: Player[]) => void
  setCurrentPlayer: (player: Player) => void
  addPlayer: (player: Player) => void
  removePlayer: (playerId: number) => void
  updatePlayer: (playerId: number, updates: Partial<Player>) => void
  updateRoomState: (state: any) => void
  setConnected: (connected: boolean) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  reset: () => void
}

const initialState = {
  room: null,
  players: [],
  currentPlayer: null,
  connected: false,
  loading: false,
  error: null,
}

export const useGameStore = create<GameState>((set) => ({
  ...initialState,

  setRoom: (room) => set({ room }),
  
  setPlayers: (players) => set({ players }),
  
  setCurrentPlayer: (player) => set({ currentPlayer: player }),
  
  addPlayer: (player) =>
    set((state) => ({
      players: [...state.players, player],
    })),
  
  removePlayer: (playerId) =>
    set((state) => ({
      players: state.players.filter((p) => p.id !== playerId),
    })),
  
  updatePlayer: (playerId, updates) =>
    set((state) => ({
      players: state.players.map((p) =>
        p.id === playerId ? { ...p, ...updates } : p
      ),
    })),
  
  updateRoomState: (state) =>
    set((prev) => ({
      room: prev.room ? { ...prev.room, state } : null,
    })),
  
  setConnected: (connected) => set({ connected }),
  
  setLoading: (loading) => set({ loading }),
  
  setError: (error) => set({ error }),
  
  reset: () => set(initialState),
}))
