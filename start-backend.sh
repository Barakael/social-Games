#!/bin/bash

# Backend Start Script for Social Party Games

echo "🚀 Starting Laravel Backend..."
echo ""

cd backend

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    php artisan key:generate
fi

# Check if vendor exists
if [ ! -d "vendor" ]; then
    echo "📦 Installing Composer dependencies..."
    composer install
    echo ""
fi

# Check if database is set up
echo "🗄️  Checking database..."
php artisan migrate:status 2>/dev/null
if [ $? -ne 0 ]; then
    echo "⚠️  Database not set up. Run these commands:"
    echo "   mysql -u root -e \"CREATE DATABASE party_games;\""
    echo "   php artisan migrate"
    echo ""
fi

echo "✅ Starting Laravel server on http://localhost:8000"
echo ""
php artisan serve
