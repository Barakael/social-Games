# 🎮 Testing Guide

## Current Setup

✅ **Frontend**: Running at http://localhost:3000  
⏸️  **Backend**: Not required for testing (using mock mode)

## Quick Test

1. **Open the app**: http://localhost:3000

2. **Create a game:**
   - Click "Create Game"
   - Enter your name (e.g., "Player 1")
   - Select "Spy Catch"
   - Click "Create Room"

3. **You'll see:**
   - A 6-character room code
   - Your name in the players list
   - "Host" badge next to your name

4. **Test game flow:**
   - Click "Start Game" (works even with 1 player in test mode)
   - See your secret role revealed
   - Progress through discussion phase
   - Vote on who's the spy
   - See game results

## Test with Multiple Players

**Option 1: Multiple Tabs**
- Open http://localhost:3000 in another tab
- Click "Join Game"
- Enter a different name
- Enter the room code from the first tab

**Option 2: Multiple Devices**
- Same steps as above but on different devices
- Make sure they're on the same WiFi network

## Current Features Working

✅ Home screen with game selection  
✅ Room creation with unique codes  
✅ Player lobby with avatars  
✅ Spy Catch game flow  
✅ Role reveal animations  
✅ Discussion timer  
✅ Voting system  
✅ Results screen  
✅ Beautiful UI with smooth animations  
✅ Responsive mobile design  

## To Connect Backend (Optional)

If you want to test with real backend:

1. **Update environment:**
   ```bash
   # Edit frontend/.env.local
   NEXT_PUBLIC_USE_MOCK=false
   ```

2. **Start Laravel backend:**
   ```bash
   cd backend
   composer install
   cp .env.example .env
   php artisan key:generate
   php artisan migrate
   php artisan serve
   ```

3. **Restart frontend** to pick up new env

## Known Limitations (Mock Mode)

- Only one room persists at a time
- No real-time sync between tabs/devices
- Game state resets on page refresh
- Backend features not available

## Next Steps

To enable full features:
1. Set up MySQL database
2. Start Laravel backend
3. Start Redis
4. Start WebSocket server (Soketi)
5. Set `NEXT_PUBLIC_USE_MOCK=false`

---

**Current Status**: ✅ Frontend fully functional in mock mode for testing UI/UX
