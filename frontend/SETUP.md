# Backend Setup Instructions

## Quick Start

### 1. Install PHP and Dependencies

**macOS (using Homebrew):**
```bash
brew install php@8.1 composer mysql redis
brew services start mysql
brew services start redis
```

### 2. Set Up Laravel

```bash
cd backend

# Install Composer dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Create database
mysql -u root -e "CREATE DATABASE party_games;"

# Run migrations
php artisan migrate
```

### 3. Configure Environment

Edit `backend/.env`:
```env
DB_DATABASE=party_games
DB_USERNAME=root
DB_PASSWORD=your_password

REDIS_HOST=127.0.0.1
REDIS_PORT=6379

FRONTEND_URL=http://localhost:3000
```

### 4. Start Services

**Terminal 1 - Laravel API:**
```bash
cd backend
php artisan serve
```

**Terminal 2 - WebSocket Server (Soketi):**
```bash
npm install -g @soketi/soketi
soketi start
```

**Terminal 3 - Queue Worker:**
```bash
cd backend
php artisan queue:work
```

**Terminal 4 - Frontend:**
```bash
cd "Social Games"
npm run dev
```

## Verify Setup

1. API Health Check: http://localhost:8000/api/health
2. Frontend: http://localhost:3000
3. Soketi: http://localhost:9601 (metrics)

## Environment Variables for Frontend

Create `/Users/barakael0/Social Games/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_WS_URL=http://localhost:6001
```

## Testing the Full Stack

1. Open http://localhost:3000
2. Click "Create Game"
3. Select "Spy Catch"
4. Enter your name
5. Click "Create Room"
6. Share the code with another device
7. Join and start the game

## Troubleshooting

### MySQL Connection Error
```bash
# Start MySQL
brew services start mysql

# Create database
mysql -u root -e "CREATE DATABASE party_games;"
```

### Redis Connection Error
```bash
# Start Redis
brew services start redis

# Test connection
redis-cli ping
```

### Laravel Errors
```bash
# Clear cache
php artisan cache:clear
php artisan config:clear

# Check logs
tail -f storage/logs/laravel.log
```

## Production Deployment

See `backend/README.md` for production deployment instructions.
