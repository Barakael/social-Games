# 🎉 Social Party Games

A modern, mobile-first party game platform for playing social deduction and party games with friends.

## 📁 Project Structure

```
Social Games/
├── frontend/          # Next.js frontend application
│   ├── app/          # Next.js app directory
│   ├── components/   # React components
│   ├── hooks/        # Custom React hooks
│   ├── lib/          # API & WebSocket clients
│   └── store/        # State management
│
└── backend/          # Laravel API backend
    ├── app/          # Laravel application
    ├── routes/       # API routes
    └── database/     # Migrations & models
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PHP 8.1+
- MySQL
- Redis
- Composer

### 1. Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:3000

### 2. Start Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

Backend runs at: http://localhost:8000

### 3. Start WebSocket Server (Optional for real-time)

```bash
npm install -g @soketi/soketi
soketi start
```

WebSocket runs at: http://localhost:6001

## 🎮 Features

- **6 Party Games**: Spy Catch, Police & Thief, Trivia, Pictionary, Truth or Dare, Mafia
- **Mobile-First Design**: Optimized for phones
- **Real-Time Multiplayer**: WebSocket-powered live updates
- **No Login Required**: Just enter your name and play
- **PWA Support**: Install as a native app

## 📖 Documentation

- [Frontend README](frontend/README.md)
- [Backend README](backend/README.md)
- [Design System](frontend/DESIGN_SYSTEM.md)
- [Game Rules](frontend/GAME_RULES.md)
- [Setup Guide](frontend/SETUP.md)

## 🎯 Testing

1. Open http://localhost:3000
2. Click "Create Game"
3. Select a game type
4. Enter your name
5. Share the code with friends
6. Start playing!

## 📝 License

MIT
