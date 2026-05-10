#!/bin/bash
# 🏍️ Split The Wait — One-command setup script

set -e
echo ""
echo "🏍️  Split The Wait — Setup"
echo "=============================="
echo ""

# Backend
echo "📦 Installing backend dependencies..."
cd backend
npm install
if [ ! -f .env ]; then
  cp .env.example .env
  echo "✅ Created backend/.env — please edit MONGO_URI and JWT_SECRET"
fi
cd ..

# Frontend
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
if [ ! -f .env ]; then
  cp .env.example .env
  echo "✅ Created frontend/.env"
fi
cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Edit backend/.env with your MONGO_URI and JWT_SECRET"
echo "  2. In terminal 1: cd backend && npm run dev"
echo "  3. In terminal 2: cd frontend && npm run dev"
echo "  4. Open http://localhost:5173"
echo ""
