import React, { useState } from 'react';
import { Upload, AlertTriangle, DollarSign, TrendingUp, Package, Clock, MapPin } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export default function App() {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFile = (uploadedFile) => {
    if (uploadedFile && uploadedFile.type === 'text/csv') {
      setFile(uploadedFile);
      processFile(uploadedFile);
    } else {
      alert('Please upload a CSV file');
    }
  };

  const processFile = async (file) => {
    setAnalyzing(true);
    const text = await file.text();
    const lines = text.split('\n').filter(l => l.trim());
    const headers = lines[0].split(',').map(h => h.trim());
    
    const shipments = lines.slice(1).map((line, idx) => {
      const values = line.split(',').map(v => v.trim());
      return {
        id: idx + 1,
        trackingNumber: values[0] || `TRK${1000 + idx}`,
        carrier: values[1] || 'UPS',
        weight: parseFloat(values[2]) || Math.random() * 50 + 1,
        zone: parseInt(values[3]) || Math.floor(Math.random() * 8) + 1,
        cost: parseFloat(values[4]) || Math.random() * 100 + 10,
        deliveryTime: parseInt(values[5]) || Math.floor(Math.random() * 7) + 1,
        date: values[6] || new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      };
    });

    // Calculate analytics
    const totalCost = shipments.reduce((sum, s) => sum + s.cost, 0);
    const avgCost = totalCost / shipments.length;
    
    // Detect anomalies
    const anomalies = [];
    const trackingMap = {};
    
    shipments.forEach(s => {
      // Duplicate tracking numbers
      if (trackingMap[s.trackingNumber]) {
        anomalies.push({
          type: 'Duplicate Charge',
          shipment: s,
          description: `Duplicate tracking number: ${s.trackingNumber}`,
          impact: s.cost
        });
      }
      trackingMap[s.trackingNumber] = true;
      
      // Overcharges (>30% above average for same zone)
      const sameZone = shipments.filter(x => x.zone === s.zone);
      const zoneAvg = sameZone.reduce((sum, x) => sum + x.cost, 0) / sameZone.length;
      if (s.cost > zoneAvg * 1.3) {
        anomalies.push({
          type: 'Overcharge',
          shipment: s,
          description: `$${s.cost.toFixed(2)} is 30%+ above zone ${s.zone} average ($${zoneAvg.toFixed(2)})`,
          impact: s.cost - zoneAvg
        });
      }
      
      // Late deliveries (>5 days)
      if (s.deliveryTime > 5) {
        anomalies.push({
          type: 'Late Delivery',
          shipment: s,
          description: `${s.deliveryTime} days exceeds 5-day SLA`,
          impact: 0
        });
      }
    });

    // Carrier breakdown
    const carrierStats = {};
    shipments.forEach(s => {
      if (!carrierStats[s.carrier]) {
        carrierStats[s.carrier] = { total: 0, count: 0, cost: 0 };
      }
      carrierStats[s.carrier].count++;
      carrierStats[s.carrier].cost += s.cost;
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
      if (!zoneStats[s.zone]) {
        zoneStats[s.zone] = { cost: 0, count: 0 };
      }
      zoneStats[s.zone].count++;
      zoneStats[s.zone].cost += s.cost;
    });

    const zoneData = Object.entries(zoneStats).map(([zone, stats]) => ({
      zone: `Zone ${zone}`,
      cost: stats.cost,
      shipments: stats.count
    })).sort((a, b) => parseInt(a.zone.split(' ')[1]) - parseInt(b.zone.split(' ')[1]));

    // Time trend (group by date)
    const dateStats = {};
    shipments.forEach(s => {
      if (!dateStats[s.date]) {
        dateStats[s.date] = { cost: 0, count: 0 };
      }
      dateStats[s.date].cost += s.cost;
      dateStats[s.date].count++;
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

    setResults({
      totalShipments: shipments.length,
      totalCost,
      avgCost,
      anomalies,
      carrierData,
      zoneData,
      timeData,
      potentialSavings
    });

    setTimeout(() => setAnalyzing(false), 800);
  };

  const generateSampleCSV = () => {
    const carriers = ['UPS', 'FedEx', 'USPS', 'DHL'];
    const rows = [['Tracking Number', 'Carrier', 'Weight (lbs)', 'Zone', 'Cost ($)', 'Delivery Time (days)', 'Date']];
    
    for (let i = 0; i < 50; i++) {
      rows.push([
        `TRK${1000 + i}`,
        carriers[Math.floor(Math.random() * carriers.length)],
        (Math.random() * 50 + 1).toFixed(2),
        Math.floor(Math.random() * 8) + 1,
        (Math.random() * 100 + 10).toFixed(2),
        Math.floor(Math.random() * 7) + 1,
        new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      ]);
    }
    
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample_shipments.csv';
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2 flex items-center justify-center gap-3">
            <Package className="w-10 h-10" />
            Shipment Cost Analyzer
          </h1>
          <p className="text-blue-200">Freight Audit & Anomaly Detection Platform</p>
        </div>

        {!results ? (
          <div className="max-w-2xl mx-auto">
            <div
              className={`border-3 border-dashed rounded-xl p-12 text-center transition-all ${
                dragActive ? 'border-blue-400 bg-blue-900/20' : 'border-blue-600 bg-slate-800/50'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <Upload className="w-16 h-16 mx-auto mb-4 text-blue-400" />
              <h2 className="text-2xl font-semibold mb-2">Upload Shipping Data</h2>
              <p className="text-blue-200 mb-6">Drag and drop your CSV file or click to browse</p>
              
              <input
                type="file"
                accept=".csv"
                onChange={(e) => handleFile(e.target.files[0])}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg cursor-pointer transition-colors"
              >
                Select CSV File
              </label>

              <div className="mt-6 pt-6 border-t border-blue-700">
                <button
                  onClick={generateSampleCSV}
                  className="text-blue-300 hover:text-blue-200 underline text-sm"
                >
                  Download Sample CSV Template
                </button>
              </div>
            </div>

            {analyzing && (
              <div className="mt-8 text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
                <p className="mt-4 text-blue-200">Analyzing shipments...</p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-slate-800/70 backdrop-blur-sm p-6 rounded-xl border border-blue-700">
                <div className="flex items-center justify-between mb-2">
                  <Package className="w-8 h-8 text-blue-400" />
                </div>
                <div className="text-3xl font-bold">{results.totalShipments}</div>
                <div className="text-sm text-blue-200">Total Shipments</div>
              </div>

              <div className="bg-slate-800/70 backdrop-blur-sm p-6 rounded-xl border border-green-700">
                <div className="flex items-center justify-between mb-2">
                  <DollarSign className="w-8 h-8 text-green-400" />
                </div>
                <div className="text-3xl font-bold">${results.totalCost.toFixed(2)}</div>
                <div className="text-sm text-green-200">Total Cost</div>
              </div>

              <div className="bg-slate-800/70 backdrop-blur-sm p-6 rounded-xl border border-orange-700">
                <div className="flex items-center justify-between mb-2">
                  <AlertTriangle className="w-8 h-8 text-orange-400" />
                </div>
                <div className="text-3xl font-bold">{results.anomalies.length}</div>
                <div className="text-sm text-orange-200">Anomalies Found</div>
              </div>

              <div className="bg-slate-800/70 backdrop-blur-sm p-6 rounded-xl border border-purple-700">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="w-8 h-8 text-purple-400" />
                </div>
                <div className="text-3xl font-bold">${results.potentialSavings.toFixed(2)}</div>
                <div className="text-sm text-purple-200">Potential Savings</div>
              </div>
            </div>

            {/* Anomalies */}
            {results.anomalies.length > 0 && (
              <div className="bg-slate-800/70 backdrop-blur-sm p-6 rounded-xl border border-red-700">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6 text-red-400" />
                  Detected Anomalies
                </h2>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {results.anomalies.map((a, idx) => (
                    <div key={idx} className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              a.type === 'Overcharge' ? 'bg-red-900 text-red-200' :
                              a.type === 'Duplicate Charge' ? 'bg-orange-900 text-orange-200' :
                              'bg-yellow-900 text-yellow-200'
                            }`}>
                              {a.type}
                            </span>
                            <span className="text-sm text-blue-300">
                              {a.shipment.carrier} - Zone {a.shipment.zone}
                            </span>
                          </div>
                          <p className="text-sm text-gray-300">{a.description}</p>
                        </div>
                        {a.impact > 0 && (
                          <div className="text-right">
                            <div className="text-lg font-bold text-red-400">
                              +${a.impact.toFixed(2)}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Carrier Spending */}
              <div className="bg-slate-800/70 backdrop-blur-sm p-6 rounded-xl border border-blue-700">
                <h3 className="text-xl font-bold mb-4">Spending by Carrier</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={results.carrierData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                    />
                    <Bar dataKey="cost" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Zone Distribution */}
              <div className="bg-slate-800/70 backdrop-blur-sm p-6 rounded-xl border border-blue-700">
                <h3 className="text-xl font-bold mb-4">Cost by Zone</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={results.zoneData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.zone}: $${entry.cost.toFixed(0)}`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="cost"
                    >
                      {results.zoneData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Time Trend */}
              <div className="bg-slate-800/70 backdrop-blur-sm p-6 rounded-xl border border-blue-700 lg:col-span-2">
                <h3 className="text-xl font-bold mb-4">Cost Trend Over Time</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={results.timeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="date" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="cost" stroke="#10b981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={() => { setResults(null); setFile(null); }}
                className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg transition-colors font-semibold"
              >
                Analyze Another File
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}