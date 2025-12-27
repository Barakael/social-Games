// lib/websocket/client.ts - WebSocket client for real-time updates

import { io, Socket } from 'socket.io-client'

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:6001'
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true' || !process.env.NEXT_PUBLIC_WS_URL

type EventCallback = (data: any) => void

class WebSocketClient {
  private socket: Socket | null = null
  private roomCode: string | null = null
  private listeners: Map<string, Set<EventCallback>> = new Map()
  private mockMode: boolean = USE_MOCK

  connect(roomCode: string) {
    if (this.mockMode) {
      console.log('WebSocket: Using mock mode (no backend)')
      this.roomCode = roomCode
      return // Mock mode - no actual connection
    }

    if (this.socket?.connected && this.roomCode === roomCode) {
      return // Already connected to this room
    }

    this.disconnect()
    this.roomCode = roomCode

    try {
      this.socket = io(WS_URL, {
        transports: ['websocket', 'polling'],
        auth: {
          room_code: roomCode,
        },
      })

      this.socket.on('connect', () => {
        console.log('WebSocket connected')
        this.joinRoom()
      })

      this.socket.on('disconnect', () => {
        console.log('WebSocket disconnected')
      })

      this.socket.on('error', (error) => {
        console.error('WebSocket error:', error)
      })

      // Set up event listeners
      this.setupEventListeners()
    } catch (error) {
      console.error('Failed to connect WebSocket:', error)
      this.mockMode = true
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
      this.roomCode = null
    }
  }

  private joinRoom() {
    if (this.socket && this.roomCode) {
      this.socket.emit('join-room', { room_code: this.roomCode })
    }
  }

  private setupEventListeners() {
    if (!this.socket) return

    // Room events
    this.socket.on('player-joined', (data) => this.emit('player-joined', data))
    this.socket.on('player-left', (data) => this.emit('player-left', data))
    
    // Game events
    this.socket.on('game-started', (data) => this.emit('game-started', data))
    this.socket.on('phase-changed', (data) => this.emit('phase-changed', data))
    this.socket.on('game-ended', (data) => this.emit('game-ended', data))
    
    // Player events
    this.socket.on('role-assigned', (data) => this.emit('role-assigned', data))
    this.socket.on('vote-cast', (data) => this.emit('vote-cast', data))
    
    // Timer events
    this.socket.on('timer-update', (data) => this.emit('timer-update', data))
  }

  // Event emitter
  private emit(event: string, data: any) {
    const callbacks = this.listeners.get(event)
    if (callbacks) {
      callbacks.forEach((callback) => callback(data))
    }
  }

  // Subscribe to events
  on(event: string, callback: EventCallback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set())
    }
    this.listeners.get(event)!.add(callback)

    // Return unsubscribe function
    return () => {
      const callbacks = this.listeners.get(event)
      if (callbacks) {
        callbacks.delete(callback)
      }
    }
  }

  // Send events to server
  send(event: string, data: any) {
    if (this.socket?.connected) {
      this.socket.emit(event, data)
    } else {
      console.warn('Socket not connected')
    }
  }

  isConnected(): boolean {
    return this.mockMode ? true : (this.socket?.connected || false)
  }
}

export const wsClient = new WebSocketClient()
