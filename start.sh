#!/bin/bash

# Social Party Games - Quick Start Script

echo "🎉 Starting Social Party Games..."

# Check if frontend dependencies are installed
if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    cd frontend && npm install && cd ..
fi

# Start frontend
echo "🚀 Starting frontend on http://localhost:3000"
cd frontend && npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Frontend started (PID: $FRONTEND_PID)"
echo ""
echo "Open http://localhost:3000 to play!"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for Ctrl+C
wait $FRONTEND_PID
