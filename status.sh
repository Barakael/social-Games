#!/bin/bash

echo "🎉 Social Party Games - Status Check"
echo "======================================"
echo ""

# Check Frontend
if [ -d "frontend/node_modules" ]; then
    echo "✅ Frontend dependencies installed"
else
    echo "❌ Frontend dependencies missing - run: cd frontend && npm install"
fi

# Check if frontend is running
if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
    echo "✅ Frontend server running on http://localhost:3000"
else
    echo "⏸️  Frontend server not running - run: cd frontend && npm run dev"
fi

echo ""
echo "📁 Project Structure:"
echo "   frontend/  - Next.js app (TypeScript, React, Tailwind)"
echo "   backend/   - Laravel API (PHP, MySQL, Redis)"
echo ""

# Check Backend
if [ -d "backend/vendor" ]; then
    echo "✅ Backend dependencies installed"
else
    echo "⏸️  Backend dependencies not installed (optional for testing)"
fi

# Check if backend is running
if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null ; then
    echo "✅ Backend API running on http://localhost:8000"
else
    echo "⏸️  Backend API not running (using mock mode)"
fi

echo ""
echo "🎮 Quick Start:"
echo "   1. Open http://localhost:3000"
echo "   2. Click 'Create Game'"
echo "   3. Enter your name"
echo "   4. Select a game"
echo "   5. Start playing!"
echo ""
