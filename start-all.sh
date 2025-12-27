#!/bin/bash

echo "🎉 Starting All Services for Social Party Games"
echo "=============================================="
echo ""

# Start backend in background
echo "🚀 Starting Backend (Laravel)..."
cd backend

if [ ! -f ".env" ]; then
    cp .env.example .env
    php artisan key:generate
fi

if [ ! -d "vendor" ]; then
    echo "📦 Installing backend dependencies..."
    composer install --quiet
fi

php artisan serve > /dev/null 2>&1 &
BACKEND_PID=$!
cd ..

sleep 2

# Check if backend started
if kill -0 $BACKEND_PID 2>/dev/null; then
    echo "✅ Backend started (PID: $BACKEND_PID) - http://localhost:8000"
else
    echo "⚠️  Backend failed to start (using mock mode)"
fi

echo ""

# Start frontend
echo "🎨 Starting Frontend (Next.js)..."
cd frontend
npm run dev > /dev/null 2>&1 &
FRONTEND_PID=$!
cd ..

sleep 2

if kill -0 $FRONTEND_PID 2>/dev/null; then
    echo "✅ Frontend started (PID: $FRONTEND_PID) - http://localhost:3000"
else
    echo "❌ Frontend failed to start"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

echo ""
echo "=============================================="
echo "🎮 All services running!"
echo ""
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:8000/api"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Stopping all services..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "✅ All services stopped"
    exit 0
}

trap cleanup SIGINT SIGTERM

# Wait for processes
wait
