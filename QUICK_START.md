# 🚀 Quick Start Guide for PARAGON

## ✅ Your website is now running!

**Backend API:** http://localhost:8000  
**Frontend Website:** http://localhost:3000  
**API Documentation:** http://localhost:8000/docs

---

## 📌 Important: Use Virtual Environment Python

Since you have packages installed in `.venv`, always use the virtual environment's Python:

### Method 1: Activate venv (Recommended)
```bash
# Activate the virtual environment
source .venv/bin/activate

# You'll see (.venv) in your prompt
# Now you can use python3 and pip normally
```

### Method 2: Use Full Path to venv Python
```bash
# Use this if activation doesn't persist
/mnt/c/Users/karim/bicho-impact/.venv/bin/python3 backend/main.py
```

---

## 🎯 Running the Application

### Start Backend Server:
```bash
# From project root, with venv activated:
cd backend
python3 main.py
```

### Start Frontend Server:
```bash
# In a new terminal, from project root:
cd frontend
python3 -m http.server 3000
```

---

## 🛠️ Useful Commands

### Check if servers are running:
```bash
# Test backend API
curl http://localhost:8000/

# Test frontend
curl http://localhost:3000/
```

### View all products:
```bash
curl http://localhost:8000/api/products
```

### View all categories:
```bash
curl http://localhost:8000/api/categories
```

### Stop servers:
Press `Ctrl+C` in each terminal window

---

## 🔧 If You Need to Reinstall Packages

```bash
# Activate venv first
source .venv/bin/activate

# Then install
pip install -r requirements.txt
```

---

## 📝 Key Issue Solved

**Problem:** Running `uvicorn` command was using system uvicorn, not venv's uvicorn  
**Solution:** Use `python3 main.py` or `python3 -m uvicorn main:app` instead

---

## 🎉 Open Your Website

**Go to:** http://localhost:3000

Enjoy your PARAGON ecommerce website! 🕯️✨

