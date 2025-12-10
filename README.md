# 📦 Shipment Cost Analyzer

**AI-Powered Freight Audit & Anomaly Detection Platform**

Live Demo: [Your Vercel URL]  
Portfolio Project showcasing data analysis, anomaly detection, and interactive visualizations.

Live Demo: [Frontend URL](https://shipment-analyzer.vercel.app)  
API: [Backend URL](https://shipment-analyzer-backend.onrender.com)
---

##  **Features**

### Core Functionality
-  **CSV Upload**: Drag-and-drop or browse to upload shipping data
-  **Anomaly Detection**: 
  - Overcharge detection (30%+ above zone average)
  - Duplicate tracking number identification
  - Late delivery pattern analysis (>5 day SLA)
-  **Visual Analytics**:
  - Spending breakdown by carrier
  - Cost distribution by shipping zone
  - Time-series cost trends
-  **Savings Calculator**: Quantifies potential cost recovery

### Technical Highlights
-  Real-time data processing
-  Interactive Recharts visualizations
-  Modern glassmorphism UI design
-  Fully responsive design

---

##  **Tech Stack**

### Frontend
- **React 18** (Vite)
- **Recharts** - Data visualization
- **Lucide React** - Icon system
- **Tailwind CSS** - Styling

### Backend
- **Node.js** + **Express**
- **Multer** - File upload handling
- **CSV Parser** - Data processing
- **CORS** - Cross-origin support

---

##  **Quick Start**

### Prerequisites
```bash
node -v  # v18+ required
npm -v   # v9+ required
```

### Installation

**1. Clone Repository**
```bash
git clone https://github.com/yourusername/shipment-analyzer.git
cd shipment-analyzer
```

**2. Setup Backend**
```bash
cd backend
npm install
npm start
# Server runs on http://localhost:5000
```

**3. Setup Frontend** (New Terminal)
```bash
cd frontend
npm install
npm run dev
# App runs on http://localhost:5173
```

**4. Open Browser**
```
http://localhost:5173
```

---

##  **Sample Data**

The app includes a built-in sample CSV generator. Click **"Download Sample CSV Template"** in the UI.

### CSV Format
```csv
Tracking Number,Carrier,Weight (lbs),Zone,Cost ($),Delivery Time (days),Date
TRK1001,UPS,12.5,3,45.20,2,2024-11-15
TRK1002,FedEx,8.3,5,67.80,4,2024-11-16
```

### Required Columns
- `Tracking Number`: Unique shipment ID
- `Carrier`: Shipping provider (UPS, FedEx, USPS, DHL)
- `Weight (lbs)`: Package weight
- `Zone`: Delivery zone (1-8)
- `Cost ($)`: Shipping cost
- `Delivery Time (days)`: Days to deliver
- `Date`: Shipment date (YYYY-MM-DD)

---

##  **Deployment**

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy dist/ folder to Vercel
```

### Backend (Render)
1. Push to GitHub
2. Connect Render to your repo
3. Set build command: `cd backend && npm install`
4. Set start command: `node server.js`

### Environment Variables
```env
# Backend
PORT=5000
NODE_ENV=production

# Frontend
VITE_API_URL=https://your-backend.onrender.com
```

---

##  **Anomaly Detection Logic**

### 1. Overcharge Detection
```javascript
// Flag if cost > 30% above zone average
if (shipment.cost > zoneAverage * 1.30) {
  // Overcharge detected
}
```

### 2. Duplicate Detection
```javascript
// Check for repeated tracking numbers
if (trackingMap[shipment.trackingNumber]) {
  // Duplicate found
}
```

### 3. Late Delivery Detection
```javascript
// Flag deliveries exceeding 5-day SLA
if (shipment.deliveryTime > 5) {
  // Late delivery
}
```

---

##  **UI Screenshots**

### Upload Screen
![Upload Interface](screenshots/upload.png)

### Analytics Dashboard
![Dashboard](screenshots/dashboard.png)

### Anomaly Report
![Anomalies](screenshots/anomalies.png)

---

## 🧪 **Testing**

### Manual Testing
1. Generate sample CSV
2. Upload to app
3. Verify analytics display
4. Check anomaly detection

### Expected Results
- 50 sample shipments processed
- 5-10 anomalies detected
- Charts render correctly
- Savings calculated

---

## 📝 **Future Enhancements**

- [ ] Machine learning cost prediction
- [ ] Multi-file comparison
- [ ] Historical trend analysis
- [ ] Export analysis reports (PDF)
- [ ] Email alert system
- [ ] Database integration (PostgreSQL)
- [ ] User authentication
- [ ] API rate optimization

---

## 💼 **Business Impact**

This tool mirrors the core functionality of freight audit services like Audintel:
- **Cost Recovery**: Identifies overcharges and duplicate billings
- **Carrier Analysis**: Compares spending across providers
- **Compliance Monitoring**: Flags SLA violations
- **Data-Driven Decisions**: Visual insights for logistics optimization

---

##  **Contributing**

Contributions welcome! Please:
1. Fork the repo
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## **License**

MIT License - see [LICENSE](LICENSE) file

---

##  **Author**

**Your Name**
- Portfolio: [yourportfolio.com]
- LinkedIn: [linkedin.com/in/yourprofile]
- Email: your.email@example.com

---

##  **Acknowledgments**

- Recharts team for visualization library
- Lucide for icon system
- Audintel for industry inspiration

---

##  **Support**

Issues? Questions?  
- Open an issue on GitHub
- Email: support@yourproject.com

---

** If this project helped you, give it a star!**
