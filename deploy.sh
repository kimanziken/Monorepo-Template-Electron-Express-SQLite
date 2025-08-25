#!/bin/bash

# Deployment Script
# This script sets up and deploys the backend for offline use

set -e  # Exit on any error

echo "🏪 Starting Backend Deployment..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    echo "   Visit: https://docs.docker.com/get-docker/"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    echo "   Visit: https://docs.docker.com/compose/install/"
    exit 1
fi

# Create necessary directories
echo "📁 Creating necessary directories..."
mkdir -p ./data
mkdir -p ./logs

# Set proper permissions
chmod 755 ./data
chmod 755 ./logs

echo "🔧 Setting up environment..."

# Create production environment file if it doesn't exist
if [ ! -f ".env.production" ]; then
    cat > .env.production << EOF
NODE_ENV=production
DB_FILE_NAME=/app/data/database.db
PORT=3000
EOF
    echo "✅ Created .env.production file"
fi

# Stop any existing containers
echo "🛑 Stopping existing containers..."
docker-compose down --remove-orphans || true

# Build and start the containers
echo "🔨 Building and starting containers..."
docker-compose up --build -d

# Wait for the service to be ready
echo "⏳ Waiting for backend to be ready..."
sleep 15

# Check if the service is healthy
echo "🔍 Checking service health..."
max_attempts=10
attempt=1

while [ $attempt -le $max_attempts ]; do
    if curl -f http://localhost:3000/health > /dev/null 2>&1; then
        echo "✅ Backend is healthy and ready!"
        break
    else
        echo "⏳ Attempt $attempt/$max_attempts: Backend not ready yet, waiting..."
        sleep 5
        ((attempt++))
    fi
done

if [ $attempt -gt $max_attempts ]; then
    echo "❌ Backend failed to start properly. Check logs with: docker-compose logs"
    exit 1
fi

# Initialize database (run migrations)
echo "🗄️  Initializing database..."
docker-compose exec -T backend sh -c "cd /app && pnpm --filter @repo/db db:push" || {
    echo "⚠️  Database initialization failed, but backend is running."
    echo "   You may need to run migrations manually."
}

# Show deployment summary
echo ""
echo "🎉 Backend deployed successfully!"
echo ""
echo "📋 Deployment Summary:"
echo "   • Backend URL: http://localhost:3000"
echo "   • Health Check: http://localhost:3000/health"
echo "   • Database Location: ./data/database.db"
echo "   • Logs Location: ./logs/"
echo ""
echo "🔧 Management Commands:"
echo "   • View logs: docker-compose logs -f"
echo "   • Stop backend: docker-compose down"
echo "   • Restart backend: docker-compose restart"
echo "   • Update backend: docker-compose pull && docker-compose up -d"
echo ""
echo "✅ Your Backend is now running offline!"

# Test the API
echo "🧪 Testing API endpoints..."
if curl -f http://localhost:3000/products > /dev/null 2>&1; then
    echo "✅ Products API is working!"
else
    echo "⚠️  Products API test failed - check logs if needed"
fi