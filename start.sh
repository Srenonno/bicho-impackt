#!/bin/bash

echo "🌟 Starting PARAGON Ecommerce Website 🌟"
echo ""

# Check if database exists, if not, seed it
if [ ! -f "paragon.db" ]; then
    echo "📦 Initializing database..."
    cd backend
    python seed_data.py
    cd ..
    echo "✅ Database created and seeded!"
    echo ""
fi

echo "🚀 Starting FastAPI backend server..."
cd backend
python main.py &
BACKEND_PID=$!
cd ..

echo "✅ Backend running on http://localhost:8000"
echo "📚 API Docs available at http://localhost:8000/docs"
echo ""
echo "🌐 Starting frontend server..."
cd frontend
python -m http.server 3000 &
FRONTEND_PID=$!
cd ..

echo "✅ Frontend running on http://localhost:3000"
echo ""
echo "🎉 PARAGON is ready! Open http://localhost:3000 in your browser"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for user interrupt
trap "echo ''; echo '⏹️  Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID; exit 0" INT
wait

