#!/bin/bash

# Smart Campus Identity System - Setup Script

echo "=================================================="
echo "Smart Campus Identity System - Setup"
echo "=================================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js >= 18.x"
    exit 1
fi

echo "✓ Node.js version: $(node --version)"

# Check Docker
if ! command -v docker &> /dev/null; then
    echo "⚠️  Docker is not installed. Docker is optional but recommended."
else
    echo "✓ Docker version: $(docker --version)"
fi

echo ""
echo "Installing dependencies..."
echo ""

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend && npm install
if [ $? -ne 0 ]; then
    echo "❌ Backend dependency installation failed"
    exit 1
fi
cd ..

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend && npm install
if [ $? -ne 0 ]; then
    echo "❌ Frontend dependency installation failed"
    exit 1
fi
cd ..

# Install contract dependencies
echo "📦 Installing blockchain dependencies..."
cd contracts && npm install
if [ $? -ne 0 ]; then
    echo "❌ Blockchain dependency installation failed"
    exit 1
fi
cd ..

echo ""
echo "✓ All dependencies installed successfully!"
echo ""

# Generate wallet
echo "🔑 Generating issuer wallet..."
cd scripts
node generate-wallet.js

echo ""
echo "=================================================="
echo "Setup Complete!"
echo "=================================================="
echo ""
echo "Next steps:"
echo "1. Copy the ISSUER_PRIVATE_KEY and ISSUER_ADDRESS to backend/.env"
echo "2. Start services:"
echo "   - With Docker: docker-compose up"
echo "   - Without Docker:"
echo "     a. Start MongoDB"
echo "     b. npm run blockchain:node (in one terminal)"
echo "     c. npm run blockchain:deploy (after blockchain node starts)"
echo "     d. npm run backend:dev (in another terminal)"
echo "     e. npm run frontend:dev (in another terminal)"
echo "3. Seed sample data: npm run seed"
echo "4. Open http://localhost:3000"
echo ""
echo "For ESP32 setup, see: rfid-firmware/README.md"
echo "=================================================="
