#!/bin/bash
# ================================================
# Shrey Resume App — One-Command Setup Script
# Run: chmod +x setup.sh && ./setup.sh
# ================================================

set -e

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║   Shrey Resume App — Setup Script        ║"
echo "╚══════════════════════════════════════════╝"
echo ""

# ── Check prerequisites ──────────────────────
echo "▶ Checking prerequisites..."

if ! command -v python3 &>/dev/null; then
  echo "❌ Python 3 not found. Install from https://python.org"
  exit 1
fi

if ! command -v node &>/dev/null; then
  echo "❌ Node.js not found. Install from https://nodejs.org"
  exit 1
fi

echo "✅ Python $(python3 --version)"
echo "✅ Node $(node --version)"

# ── Backend ──────────────────────────────────
echo ""
echo "▶ Setting up backend..."

cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt --quiet
echo "✅ Backend dependencies installed"
deactivate
cd ..

# ── Frontend ─────────────────────────────────
echo ""
echo "▶ Setting up frontend..."
cd frontend
npm install
echo "✅ Frontend dependencies installed"
cd ..

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║   ✅ Setup complete!                      ║"
echo "║                                           ║"
echo "║   Start the app:                          ║"
echo "║   ./start.sh                              ║"
echo "╚══════════════════════════════════════════╝"
echo ""
