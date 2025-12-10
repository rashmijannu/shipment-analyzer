# ⚡ QUICK START - 5 Minutes to Running App

## 🎯 Goal: Get it running locally NOW

### Step 1: Copy Files (2 min)
```bash
# Create folders
mkdir -p shipment-analyzer/frontend/src
mkdir -p shipment-analyzer/backend

# Copy all the files I gave you into these folders
```

### Step 2: Install Dependencies (2 min)
```bash
# Terminal 1 - Backend
cd shipment-analyzer/backend
npm install

# Terminal 2 - Frontend
cd shipment-analyzer/frontend
npm install
```

### Step 3: Run Both (1 min)
```bash
# Terminal 1 - Backend (keep running)
cd backend
npm start

# Terminal 2 - Frontend (keep running)  
cd frontend
npm run dev
```

### Step 4: Test
1. Open: http://localhost:5173
2. Click "Download Sample CSV"
3. Upload that CSV back
4. See the magic! ✨

---

## 🚨 IF ERRORS:

### "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Port already in use"
```bash
# Kill processes
npx kill-port 5000 5173
```

### Frontend won't start
```bash
cd frontend
npm install vite @vitejs/plugin-react --save-dev
npm run dev
```

### Backend won't start
```bash
cd backend
npm install express cors multer csv-parser
npm start
```

---

## ✅ Success Checklist

- [ ] Backend shows: `🚀 Server running on http://localhost:5000`
- [ ] Frontend opens in browser at `http://localhost:5173`
- [ ] Can upload CSV without errors
- [ ] Charts display correctly
- [ ] Anomalies show up

---

## 🎯 Next: Deploy to GitHub

See `DEPLOYMENT_GUIDE.md` for full deployment instructions!

**Ready in 5 minutes? Let's go! 🚀**