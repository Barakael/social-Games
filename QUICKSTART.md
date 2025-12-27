# 🚀 Quick Start Guide

## Option 1: Frontend Only (Fastest - For Testing UI)

Currently running! Just open: **http://localhost:3000**

The frontend is using mock mode, so you can test the UI without the backend.

---

## Option 2: Start Backend + Frontend (Full Features)

### Step 1: Install Backend Dependencies

```bash
cd backend
composer install
```

### Step 2: Set Up Database (One-time setup)

```bash
# Create database
mysql -u root -e "CREATE DATABASE party_games;"

# Or if you have a password:
mysql -u root -p -e "CREATE DATABASE party_games;"

# Run migrations
php artisan migrate
```

### Step 3: Start Backend

**Option A - Use the script:**
```bash
./start-backend.sh
```

**Option B - Manual:**
```bash
cd backend
php artisan serve
```

Backend will run at: **http://localhost:8000**

### Step 4: Update Frontend to Use Backend

Edit `frontend/.env.local`:
```env
NEXT_PUBLIC_USE_MOCK=false
```

Refresh the browser and the frontend will connect to the backend!

---

## Option 3: Start Everything at Once

```bash
./start-all.sh
```

This starts both frontend and backend automatically.

---

## Current Status

✅ **Frontend**: Running at http://localhost:3000 (mock mode)  
⏸️ **Backend**: Not started (run `./start-backend.sh`)

---

## What's Fixed

✅ Hydration errors resolved  
✅ Project structure organized (frontend/ and backend/)  
✅ Mock mode for testing without backend  
✅ Scripts to easily start services  

---

## Testing Without Backend

The app works perfectly in mock mode:
- Create games
- Join rooms
- Play Spy Catch
- See all animations and UI

Just open: **http://localhost:3000**

---

## Need Help?

Run `./status.sh` to check what's running
