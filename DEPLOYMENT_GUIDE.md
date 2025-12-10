# 🚀 Deployment Guide - Shipment Cost Analyzer

## 📋 Prerequisites

- GitHub account
- Vercel account (free tier) - https://vercel.com
- Render account (free tier) - https://render.com
- Git installed locally
- Node.js v18+ installed

---

## 🔧 STEP 1: Setup Local Development

### 1.1 Open VS Code in project folder
```bash
cd shipment-analyzer
code .
```

### 1.2 Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 1.3 Install Backend Dependencies
```bash
cd ../backend
npm install
```

### 1.4 Test Locally

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
You should see: `🚀 Server running on http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
You should see: `Local: http://localhost:5173`

**Open browser:** http://localhost:5173

✅ **If both work, proceed to deployment!**

---

## 📤 STEP 2: Push to GitHub

### 2.1 Initialize Git (if not already)
```bash
# In root folder (shipment-analyzer/)
git init
git add .
git commit -m "Initial commit - Shipment Cost Analyzer"
```

### 2.2 Create GitHub Repository
1. Go to https://github.com/new
2. Name: `shipment-cost-analyzer`
3. Keep it **Public** (for free Vercel/Render)
4. Don't add README (we already have one)
5. Click **Create repository**

### 2.3 Push Code
```bash
git remote add origin https://github.com/YOUR_USERNAME/shipment-cost-analyzer.git
git branch -M main
git push -u origin main
```

✅ **Your code is now on GitHub!**

---

## 🌐 STEP 3: Deploy Backend to Render

### 3.1 Create Render Account
1. Go to https://render.com
2. Sign up with GitHub
3. Authorize Render to access your repositories

### 3.2 Create New Web Service
1. Click **"New +"** → **"Web Service"**
2. Connect your `shipment-cost-analyzer` repository
3. Fill in details:
   - **Name:** `shipment-analyzer-api`
   - **Region:** Choose closest to you
   - **Branch:** `main`
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Instance Type:** `Free`

4. Click **"Create Web Service"**

### 3.3 Wait for Deployment
- Render will build and deploy (takes 2-3 minutes)
- You'll get a URL like: `https://shipment-analyzer-api.onrender.com`

### 3.4 Test Backend
Open: `https://your-backend-url.onrender.com/api/health`

Should return:
```json
{"status":"ok","timestamp":"2024-XX-XX..."}
```

✅ **Backend is live!**

---

## 🎨 STEP 4: Deploy Frontend to Vercel

### 4.1 Create Vercel Account
1. Go to https://vercel.com
2. Sign up with GitHub
3. Import your `shipment-cost-analyzer` repository

### 4.2 Configure Project
1. Click **"Add New"** → **"Project"**
2. Select `shipment-cost-analyzer`
3. Configure:
   - **Framework Preset:** Vite
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

### 4.3 Add Environment Variable
**IMPORTANT:** Tell frontend where backend is!

1. Go to **Settings** → **Environment Variables**
2. Add:
   - **Key:** `VITE_API_URL`
   - **Value:** `https://your-backend-url.onrender.com`
   - **Environment:** All (Production, Preview, Development)

### 4.4 Deploy
1. Click **"Deploy"**
2. Wait 1-2 minutes
3. You'll get a URL like: `https://shipment-analyzer.vercel.app`

✅ **Frontend is live!**

---

## 🔗 STEP 5: Update Frontend to Use Backend (Optional)

**If you want to use the backend API instead of browser-only processing:**

### 5.1 Update App.jsx
Replace the `processFile` function with:

```javascript
const processFile = async (file) => {
  setAnalyzing(true);
  
  const formData = new FormData();
  formData.append('file', file);
  
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/upload`, {
      method: 'POST',
      body: formData
    });
    
    const data = await response.json();
    
    if (data.success) {
      setResults(data.results);
    } else {
      alert('Failed to analyze file');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Failed to connect to server');
  }
  
  setAnalyzing(false);
};
```

### 5.2 Redeploy
```bash
git add .
git commit -m "Connect to backend API"
git push
```

Vercel will auto-redeploy in 1 minute!

---

## ✅ FINAL VERIFICATION

### Test Complete Flow:

1. **Open your Vercel URL**
2. **Download sample CSV** (button in UI)
3. **Upload that CSV**
4. **Verify:**
   - ✅ Charts display
   - ✅ Anomalies detected
   - ✅ Savings calculated
   - ✅ No errors in console (F12)

---

## 🎯 Your Live URLs

**Frontend (Vercel):**  
`https://your-app.vercel.app`

**Backend (Render):**  
`https://your-api.onrender.com`

**GitHub:**  
`https://github.com/YOUR_USERNAME/shipment-cost-analyzer`

---

## 🐛 Troubleshooting

### Frontend won't deploy
- Check `frontend/package.json` exists
- Verify `npm run build` works locally
- Check Vercel logs

### Backend won't deploy
- Check `backend/package.json` exists
- Verify `npm start` works locally
- Check Render logs

### CORS errors
Add to `backend/server.js`:
```javascript
app.use(cors({
  origin: ['https://your-vercel-url.vercel.app'],
  credentials: true
}));
```

### Backend is slow (Render free tier)
- Free tier spins down after inactivity
- First request takes 30+ seconds to wake up
- Consider upgrading to paid tier for production

---

## 📝 Next Steps

1. ✅ Update README.md with your live URLs
2. ✅ Add screenshots to repo
3. ✅ Share on LinkedIn
4. ✅ Add to resume/portfolio
5. ✅ Prepare 2-minute demo for Audintel

---

## 🎬 2-Minute Demo Script

**Opening (15 sec):**
> "I built a freight audit platform that mirrors Audintel's core services. It analyzes shipping data to find cost-saving opportunities."

**Upload Demo (30 sec):**
> "Users upload CSV files with shipping data. The system processes it in real-time..."

**Analytics (45 sec):**
> "It detects three types of anomalies: overcharges using statistical analysis, duplicate tracking numbers, and late deliveries. Here you can see $247 in potential savings."

**Charts (30 sec):**
> "Visual analytics break down spending by carrier and zone, helping identify optimization opportunities. The time-series shows cost trends."

**Tech Stack (15 sec):**
> "Built with React, Node.js, and Recharts. Deployed on Vercel and Render. Fully responsive and production-ready."

**Closing (5 sec):**
> "This demonstrates my understanding of logistics analytics and ability to build tools that drive business value."

---

## 🏆 Success!

Your full-stack app is now live and ready for your Audintel portfolio!

**Questions?** Open an issue on GitHub or email me.

**Good luck with Audintel! 🚀**