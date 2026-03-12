#!/bin/bash
# ================================================
# Start both backend and frontend simultaneously
# ================================================

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║   Starting Shrey Resume App...            ║"
echo "╚══════════════════════════════════════════╝"
echo ""
echo "  Backend  → http://localhost:8000"
echo "  Frontend → http://localhost:3000"
echo "  API Docs → http://localhost:8000/docs"
echo ""
echo "  Press Ctrl+C to stop both servers"
echo ""

# Start backend in background
(cd backend && source venv/bin/activate && uvicorn main:app --reload --port 8000) &
BACKEND_PID=$!

# Start frontend in background
(cd frontend && npm run dev) &
FRONTEND_PID=$!

# Handle Ctrl+C
trap "echo ''; echo 'Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" INT

wait $BACKEND_PID $FRONTEND_PID
