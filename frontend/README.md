# 🎉 Social Party Games

A modern, mobile-first party game platform for playing social deduction and party games with friends. Built with Next.js, TypeScript, and Tailwind CSS.

## 🎮 Featured Games

- **🕵️ Spy Catch** - Find the spy before time runs out
- **👮 Police & Thief** - Catch the thief or escape justice  
- **🧠 Trivia Challenge** - Test your knowledge in real-time
- **🎨 Pictionary** - Draw and guess with friends
- **🎭 Truth or Dare** - Classic party game with a twist
- **🐺 Mafia / Werewolf** - Survive the night, find the mafia

## ✨ Features

- 📱 **Mobile-First Design** - Optimized for phone screens
- 🎨 **Beautiful UI** - Clean, modern interface with smooth animations
- 🔗 **Easy Joining** - Join games with simple room codes
- 👥 **Multiplayer** - 3-20 players per game
- 🌙 **Dark Mode** - Easy on the eyes
- ⚡ **Real-Time Sync** - WebSocket-powered live updates
- 💾 **PWA Support** - Install as a native app

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd "Social Games"
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Design System

### Color Palette

- **Background**: Charcoal (#1a1f2e)
- **Primary**: Calm Teal (#16a3a3)
- **Accent**: Muted Orange (#e69500)
- **Text**: Off-white (#f5f5f5)

### Typography

- **Body**: Inter
- **Display**: Poppins

### Components

- Buttons with haptic feedback
- Animated cards with flip effects
- Avatars with gradient colors
- Game code inputs
- Countdown timers
- Voting interfaces

## 🏗️ Project Structure

\`\`\`
Social Games/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Home page (game selection)
│   ├── globals.css         # Global styles & design system
│   ├── lobby/
│   │   └── [code]/
│   │       └── page.tsx    # Lobby waiting room
│   └── game/
│       └── [code]/
│           └── page.tsx    # Game play interface
├── components/
│   └── ui/
│       ├── Button.tsx      # Button component
│       ├── Avatar.tsx      # Player avatar
│       ├── Card.tsx        # Card containers
│       ├── GameCodeInput.tsx   # 6-digit code input
│       └── CountdownTimer.tsx  # Animated timer
├── public/
│   └── manifest.json       # PWA manifest
├── tailwind.config.ts      # Tailwind configuration
└── package.json
\`\`\`

## 🎯 Game Flow

1. **Home Screen** - Create or join a game
2. **Lobby** - Wait for players to join
3. **Role Reveal** - Private role assignment
4. **Game Play** - Discussion, actions, voting
5. **Results** - Winner announcement and role reveal

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Zustand** - State management (planned)

### Backend (Planned)
- **Laravel** - API and game engine
- **Socket.IO** - Real-time communication
- **Redis** - Session storage

## 🎮 How to Play Spy Catch

1. Players join using a room code
2. Each player receives a secret role:
   - **Spy**: Doesn't know the location
   - **Innocent**: Knows the location
3. Discuss and ask questions (3 minutes)
4. Vote for who you think is the spy
5. Spy wins if not caught, innocents win if spy is found

## 📱 PWA Installation

### iOS
1. Open in Safari
2. Tap the Share button
3. Tap "Add to Home Screen"

### Android
1. Open in Chrome
2. Tap the menu
3. Tap "Install App" or "Add to Home Screen"

## 🔜 Upcoming Features

- [ ] Complete WebSocket integration
- [ ] Laravel backend API
- [ ] Additional games (Pictionary, Trivia, etc.)
- [ ] Voice chat integration
- [ ] Player statistics and rankings
- [ ] Custom game settings
- [ ] Replay system

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🎉 Have Fun!

Enjoy playing with friends and family. Report any issues or suggestions!

---

**Made with ❤️ for party game lovers**
