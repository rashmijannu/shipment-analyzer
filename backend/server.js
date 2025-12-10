const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/csv') {
      cb(null, true);
    } else {
      cb(new Error('Only CSV files are allowed'));
    }
  }
});

// Parse CSV file
const parseCSV = (filePath) => {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', () => resolve(results))
      .on('error', (error) => reject(error));
  });
};

// Analyze shipments
const analyzeShipments = (shipments) => {
  const totalCost = shipments.reduce((sum, s) => sum + parseFloat(s['Cost ($)'] || 0), 0);
  const avgCost = totalCost / shipments.length;

  // Detect anomalies
  const anomalies = [];
  const trackingMap = {};

  shipments.forEach((s, idx) => {
    const trackingNumber = s['Tracking Number'];
    const carrier = s['Carrier'];
    const cost = parseFloat(s['Cost ($)'] || 0);
    const zone = parseInt(s['Zone'] || 0);
    const deliveryTime = parseInt(s['Delivery Time (days)'] || 0);

    // Duplicate tracking numbers
    if (trackingMap[trackingNumber]) {
      anomalies.push({
        type: 'Duplicate Charge',
        shipment: s,
        description: `Duplicate tracking number: ${trackingNumber}`,
        impact: cost
      });
    }
    trackingMap[trackingNumber] = true;

    // Overcharges
    const sameZone = shipments.filter(x => parseInt(x['Zone']) === zone);
    const zoneAvg = sameZone.reduce((sum, x) => sum + parseFloat(x['Cost ($)'] || 0), 0) / sameZone.length;
    if (cost > zoneAvg * 1.3) {
      anomalies.push({
        type: 'Overcharge',
        shipment: s,
        description: `$${cost.toFixed(2)} is 30%+ above zone ${zone} average ($${zoneAvg.toFixed(2)})`,
        impact: cost - zoneAvg
      });
    }

    // Late deliveries
    if (deliveryTime > 5) {
      anomalies.push({
        type: 'Late Delivery',
        shipment: s,
        description: `${deliveryTime} days exceeds 5-day SLA`,
        impact: 0
      });
    }
  });

  // Carrier breakdown
  const carrierStats = {};
  shipments.forEach(s => {
    const carrier = s['Carrier'];
    const cost = parseFloat(s['Cost ($)'] || 0);
    if (!carrierStats[carrier]) {
      carrierStats[carrier] = { count: 0, cost: 0 };
    }
    carrierStats[carrier].count++;
    carrierStats[carrier].cost += cost;
  });

  const carrierData = Object.entries(carrierStats).map(([name, stats]) => ({
    name,
    shipments: stats.count,
    cost: stats.cost,
    avgCost: stats.cost / stats.count
  }));

  // Zone breakdown
  const zoneStats = {};
  shipments.forEach(s => {
    const zone = s['Zone'];
    const cost = parseFloat(s['Cost ($)'] || 0);
    if (!zoneStats[zone]) {
      zoneStats[zone] = { count: 0, cost: 0 };
    }
    zoneStats[zone].count++;
    zoneStats[zone].cost += cost;
  });

  const zoneData = Object.entries(zoneStats).map(([zone, stats]) => ({
    zone: `Zone ${zone}`,
    cost: stats.cost,
    shipments: stats.count
  }));

  // Time trend
  const dateStats = {};
  shipments.forEach(s => {
    const date = s['Date'];
    const cost = parseFloat(s['Cost ($)'] || 0);
    if (!dateStats[date]) {
      dateStats[date] = { cost: 0, count: 0 };
    }
    dateStats[date].cost += cost;
    dateStats[date].count++;
  });

  const timeData = Object.entries(dateStats)
    .map(([date, stats]) => ({
      date,
      cost: stats.cost,
      shipments: stats.count
    }))
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const potentialSavings = anomalies
    .filter(a => a.type === 'Overcharge' || a.type === 'Duplicate Charge')
    .reduce((sum, a) => sum + a.impact, 0);

  return {
    totalShipments: shipments.length,
    totalCost,
    avgCost,
    anomalies,
    carrierData,
    zoneData,
    timeData,
    potentialSavings
  };
};

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Shipment Cost Analyzer API',
    version: '1.0.0',
    endpoints: {
      upload: 'POST /api/upload',
      health: 'GET /api/health'
    }
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const filePath = req.file.path;
    
    // Parse CSV
    const shipments = await parseCSV(filePath);
    
    // Analyze data
    const results = analyzeShipments(shipments);

    // Delete uploaded file
    fs.unlinkSync(filePath);

    res.json({
      success: true,
      results
    });
  } catch (error) {
    console.error('Error processing file:', error);
    res.status(500).json({ 
      error: 'Failed to process file',
      details: error.message 
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    return res.status(400).json({ error: error.message });
  }
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 API ready to analyze shipment data`);
});