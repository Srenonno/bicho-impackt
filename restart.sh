#!/bin/bash
# Restart PARAGON servers

echo "🔄 Restarting PARAGON servers..."
echo ""

# Stop any running servers
pkill -f "python3 main.py" 2>/dev/null
pkill -f "http.server 3000" 2>/dev/null
sleep 1

echo "🚀 Starting backend server..."
cd backend
/mnt/c/Users/karim/bicho-impact/.venv/bin/python3 main.py &
BACKEND_PID=$!
cd ..
echo "✅ Backend running (PID: $BACKEND_PID) on http://localhost:8000"
sleep 2

echo "🌐 Starting frontend server..."
cd frontend
python3 -m http.server 3000 &
FRONTEND_PID=$!
cd ..
echo "✅ Frontend running (PID: $FRONTEND_PID) on http://localhost:3000"

echo ""
echo "🎉 PARAGON is ready!"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:8000"
echo "   API Docs: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop (in this terminal) or run ./stop.sh"
echo ""

# Keep script running to catch Ctrl+C
trap "echo ''; echo '⏹️  Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" INT
wait

