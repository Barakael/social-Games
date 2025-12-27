// lib/api/client.ts - API client for backend communication

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true' || !process.env.NEXT_PUBLIC_API_URL

interface ApiResponse<T = any> {
  data?: T
  error?: string
  message?: string
}

// Mock data for testing without backend
const mockRooms = new Map<string, any>()
const mockPlayers = new Map<string, any>()

class ApiClient {
  private baseUrl: string
  private sessionId: string | null = null

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl
  }

  private getSessionId(): string {
    if (typeof window === 'undefined') {
      return 'ssr-session'
    }
    
    if (!this.sessionId) {
      this.sessionId = localStorage.getItem('session_id') || this.generateSessionId()
      localStorage.setItem('session_id', this.sessionId)
    }
    return this.sessionId
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    // Use mock data if backend not available
    if (USE_MOCK) {
      return this.mockRequest(endpoint, options)
    }

    try {
      const headers = {
        'Content-Type': 'application/json',
        'X-Session-ID': this.getSessionId(),
        ...options.headers,
      }

      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers,
      })

      const data = await response.json()

      if (!response.ok) {
        return { error: data.error || data.message || 'An error occurred' }
      }

      return { data }
    } catch (error) {
      console.error('API Error:', error)
      // Only fallback to mock if explicitly using mock mode
      if (USE_MOCK) {
        return this.mockRequest(endpoint, options)
      }
      // Otherwise return the real error
      return { error: error instanceof Error ? error.message : 'Failed to connect to server' }
    }
  }

  private async mockRequest(endpoint: string, options: RequestInit = {}): Promise<ApiResponse> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500))

    const method = options.method || 'GET'
    const body = options.body ? JSON.parse(options.body as string) : {}

    // Mock create room
    if (method === 'POST' && endpoint === '/rooms') {
      const code = Math.random().toString(36).substring(2, 8).toUpperCase()
      const room = {
        id: Date.now(),
        code,
        game_type: body.game_type,
        status: 'waiting',
        max_players: body.max_players || 20,
        settings: {},
        state: {},
      }
      const player = {
        id: Date.now(),
        name: body.player_name,
        avatar_color: 'from-blue-500 to-blue-700',
        is_host: true,
        is_connected: true,
        score: 0,
        status: 'active',
      }
      mockRooms.set(code, { room, players: [player] })
      mockPlayers.set(this.getSessionId(), player)
      return { data: { room, player } }
    }

    // Mock join room
    if (method === 'POST' && endpoint.includes('/join')) {
      const code = endpoint.split('/')[2]
      const roomData = mockRooms.get(code)
      if (!roomData) {
        return { error: 'Room not found' }
      }
      const player = {
        id: Date.now(),
        name: body.player_name,
        avatar_color: 'from-green-500 to-green-700',
        is_host: false,
        is_connected: true,
        score: 0,
        status: 'active',
      }
      roomData.players.push(player)
      mockPlayers.set(this.getSessionId(), player)
      return { data: { room: roomData.room, player, players: roomData.players } }
    }

    // Mock get room
    if (method === 'GET' && endpoint.startsWith('/rooms/')) {
      const code = endpoint.split('/')[2]
      const roomData = mockRooms.get(code)
      if (!roomData) {
        return { error: 'Room not found' }
      }
      return { data: { room: roomData.room, players: roomData.players } }
    }

    return { data: {} }
  }

  // Room Management
  async createRoom(gameType: string, playerName: string, maxPlayers: number = 20) {
    return this.request('/rooms', {
      method: 'POST',
      body: JSON.stringify({
        game_type: gameType,
        player_name: playerName,
        max_players: maxPlayers,
      }),
    })
  }

  async joinRoom(code: string, playerName: string) {
    return this.request(`/rooms/${code}/join`, {
      method: 'POST',
      body: JSON.stringify({ player_name: playerName }),
    })
  }

  async getRoomDetails(code: string) {
    return this.request(`/rooms/${code}`)
  }

  async startGame(code: string) {
    return this.request(`/rooms/${code}/start`, {
      method: 'POST',
    })
  }

  async leaveRoom(code: string) {
    return this.request(`/rooms/${code}/leave`, {
      method: 'POST',
    })
  }

  // Game Actions
  async sendAction(code: string, action: string, data: any = {}) {
    return this.request(`/game/${code}/action`, {
      method: 'POST',
      body: JSON.stringify({ action, data }),
    })
  }

  async submitVote(code: string, targetPlayerId: number) {
    return this.request(`/game/${code}/vote`, {
      method: 'POST',
      body: JSON.stringify({ target_player_id: targetPlayerId }),
    })
  }

  async getGameState(code: string) {
    return this.request(`/game/${code}/state`)
  }

  async reconnect(code: string) {
    return this.request('/player/reconnect', {
      method: 'POST',
      body: JSON.stringify({ room_code: code }),
    })
  }
}

export const apiClient = new ApiClient(API_URL)
