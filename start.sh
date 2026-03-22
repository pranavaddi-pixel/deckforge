#!/bin/bash
# DeckForge v3 — Single startup script
# Run this once: chmod +x start.sh && ./start.sh

set -e

# Load nvm automatically — handles the "npm not found" issue
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Check node
if ! command -v node &>/dev/null; then
  echo "❌ Node.js not found. Run: curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash"
  echo "   Then: source ~/.zshrc && nvm install --lts"
  exit 1
fi

echo "✅ Node $(node -v)"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# Install executor deps if needed
if [ ! -d "$SCRIPT_DIR/executor/node_modules" ]; then
  echo "📦 Installing executor dependencies..."
  cd "$SCRIPT_DIR/executor" && npm install
fi

# Install frontend deps if needed
if [ ! -d "$SCRIPT_DIR/frontend/node_modules" ]; then
  echo "📦 Installing frontend dependencies..."
  cd "$SCRIPT_DIR/frontend" && npm install
fi

# Check API key is set
if grep -q "YOUR_KEY_HERE" "$SCRIPT_DIR/frontend/vite.config.js" 2>/dev/null; then
  echo ""
  echo "⚠️  Add your Anthropic API key to: frontend/vite.config.js"
  echo "   Replace: sk-ant-YOUR_KEY_HERE"
  echo "   Get key: https://console.anthropic.com"
  echo ""
fi

echo ""
echo "🚀 Starting DeckForge v3..."
echo "   Executor → http://localhost:3001"
echo "   Frontend → http://localhost:5173"
echo ""
echo "   Press Ctrl+C to stop everything"
echo ""

# Kill anything on our ports first
lsof -ti:3001 | xargs kill -9 2>/dev/null || true
lsof -ti:5173 | xargs kill -9 2>/dev/null || true
sleep 0.5

# Start executor in background
cd "$SCRIPT_DIR/executor" && node server.js &
EXECUTOR_PID=$!

# Wait for executor to be ready
sleep 1

# Start frontend (foreground — Ctrl+C stops everything)
cd "$SCRIPT_DIR/frontend" && npm run dev

# Cleanup on exit
kill $EXECUTOR_PID 2>/dev/null || true
