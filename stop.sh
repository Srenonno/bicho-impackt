#!/bin/bash
# Stop all PARAGON servers

echo "🛑 Stopping PARAGON servers..."

# Stop backend
pkill -f "python3 main.py"
echo "✅ Backend stopped"

# Stop frontend
pkill -f "http.server 3000"
echo "✅ Frontend stopped"

echo ""
echo "✅ All servers stopped!"

