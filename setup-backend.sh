#!/bin/bash

echo "🔧 Setting up Laravel Backend..."
echo ""

cd backend

# Remove existing incomplete Laravel setup
echo "📦 Installing fresh Laravel..."

cd ..

# Install Laravel in a temp directory
composer create-project laravel/laravel temp-backend "^10.0" --prefer-dist --no-interaction

if [ $? -eq 0 ]; then
    echo "✅ Laravel installed successfully"
    
    # Move our custom files to temp
    echo "📋 Copying custom files..."
    cp -r backend/app/Models temp-backend/app/ 2>/dev/null
    cp -r backend/app/Http/Controllers temp-backend/app/Http/ 2>/dev/null
    cp -r backend/app/Services temp-backend/app/ 2>/dev/null
    cp -r backend/app/Events temp-backend/app/ 2>/dev/null
    cp -r backend/routes/api.php temp-backend/routes/ 2>/dev/null
    cp -r backend/database/migrations temp-backend/database/ 2>/dev/null
    cp backend/.env.example temp-backend/.env.example 2>/dev/null
    
    # Replace backend with temp
    rm -rf backend
    mv temp-backend backend
    
    echo "✅ Custom files integrated"
    
    # Setup environment
    cd backend
    cp .env.example .env
    php artisan key:generate
    
    echo ""
    echo "✅ Backend setup complete!"
    echo ""
    echo "Next steps:"
    echo "1. Create database: mysql -u root -e \"CREATE DATABASE party_games;\""
    echo "2. Update backend/.env with your database credentials"
    echo "3. Run migrations: cd backend && php artisan migrate"
    echo "4. Start server: cd backend && php artisan serve"
else
    echo "❌ Failed to install Laravel"
    echo "Please check your Composer installation"
fi
