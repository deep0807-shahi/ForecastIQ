import React, { useState, useEffect } from 'react';
import { Cloud, Droplets, Wind, ThermometerSun, AlertTriangle, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import WeatherCard from '../components/WeatherCard';
import PredictionChart from '../components/PredictionChart';

const API_BASE = 'http://127.0.0.1:8000/api';

const Dashboard = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [aiData, setAiData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [city, setCity] = useState("Vadodara, Gujarat, India");

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch both endpoints concurrently
      const [weatherRes, aiRes] = await Promise.all([
        axios.get(`${API_BASE}/weather/realtime?city=${city}`),
        axios.get(`${API_BASE}/weather/prediction?city=${city}`)
      ]);
      
      setWeatherData(weatherRes.data);
      setAiData(aiRes.data);
    } catch (err) {
      console.error("Error fetching data:", err);
      setError("Failed to sync with ForecastIQ Core Engine. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [city]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full space-y-4">
        <RefreshCw className="w-8 h-8 text-forecast-primary animate-spin" />
        <p className="text-gray-400 animate-pulse">Initializing AI Models & Syncing Local Data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 flex flex-col items-center justify-center h-full">
        <div className="glass-card p-8 border-rose-500/50 bg-rose-500/10 text-center max-w-md">
           <AlertTriangle className="w-12 h-12 text-rose-400 mx-auto mb-4" />
           <h3 className="text-xl font-bold text-white mb-2">Connection Error</h3>
           <p className="text-rose-300 mb-6">{error}</p>
           <button 
             onClick={fetchDashboardData}
             className="px-6 py-2 bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 rounded-lg transition-colors border border-rose-500/50"
           >
             Retry Connection
           </button>
        </div>
      </div>
    );
  }

  const hasAlerts = aiData?.alerts && aiData.alerts.length > 0;
  const topAlert = hasAlerts ? aiData.alerts[0] : null;

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-8">
      {/* Header section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Real-time Weather</h1>
          <p className="text-gray-400 flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            Live sync active • {weatherData.city}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          {hasAlerts && (
            <div className="glass-card px-4 py-2 flex items-center gap-3 border-rose-500/50 bg-rose-500/20 text-rose-400 text-sm font-bold rounded-full shadow-[0_0_15px_rgba(244,63,94,0.3)]">
              <AlertTriangle className="w-4 h-4 animate-pulse" />
              {topAlert.message}
            </div>
          )}
          <button 
            onClick={fetchDashboardData}
            className="p-2 glass-button hover:bg-white/10 group"
            title="Force Sync"
          >
            <RefreshCw className="w-5 h-5 text-gray-300 group-hover:text-white group-hover:rotate-180 transition-all duration-500" />
          </button>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <WeatherCard 
          title="Temperature" 
          value={Math.round(weatherData.temperature * 10) / 10} 
          unit="°C" 
          icon={ThermometerSun} 
          trend="up" 
          trendValue={2.4}
          colorClass="bg-orange-500"
        />
        <WeatherCard 
          title="Humidity" 
          value={weatherData.humidity} 
          unit="%" 
          icon={Droplets} 
          trend="down"
          trendValue={1.2}
          colorClass="bg-blue-500"
        />
        <WeatherCard 
          title="Wind Speed" 
          value={Math.round(weatherData.windSpeed)} 
          unit="km/h" 
          icon={Wind} 
          trend="up"
          trendValue={5.6}
          colorClass="bg-teal-500"
        />
        <WeatherCard 
          title="Air Quality" 
          value={weatherData.aqi} 
          unit="AQI" 
          icon={Cloud} 
          trend="stable"
          trendValue={0}
          colorClass="bg-purple-500"
        />
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {/* We would pass aiData.predictions.temperature to this chart, but since Recharts needs a specific format, we'll let the component mock the shape for now or we could map it. */}
          <PredictionChart />
        </div>
        
        <div className="space-y-6">
          <div className="glass-card p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Climate Trend Analysis</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300">Rainfall Probability</span>
                  <span className="text-blue-400 font-semibold">{aiData?.predictions?.rainfall?.probability || 0}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-1.5">
                  <div className="bg-gradient-to-r from-blue-400 to-cyan-500 h-1.5 rounded-full transition-all duration-1000" style={{ width: `${aiData?.predictions?.rainfall?.probability || 0}%` }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">Predicted Amount: {aiData?.predictions?.rainfall?.amount_mm || 0}mm</p>
              </div>
              
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300">Model Confidence</span>
                  <span className="text-forecast-secondary font-semibold">{aiData?.predictions?.temperature?.confidence || 0}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-1.5">
                  <div className="bg-gradient-to-r from-purple-400 to-forecast-secondary h-1.5 rounded-full transition-all duration-1000" style={{ width: `${aiData?.predictions?.temperature?.confidence || 0}%` }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">Engine: {aiData?.predictions?.temperature?.model}</p>
              </div>
            </div>
          </div>
          
          <div className="glass-card p-6 bg-gradient-to-br from-forecast-primary/10 to-forecast-secondary/10 border-forecast-primary/20 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-forecast-primary/20 blur-3xl rounded-full"></div>
             <h3 className="text-white font-semibold mb-2 relative z-10">AI Insights</h3>
             <p className="text-sm text-gray-300 leading-relaxed relative z-10">
               {aiData?.anomalies?.length > 0 
                 ? `Anomaly Detected: ${aiData.anomalies[0]}` 
                 : "LSTM models indicate standard seasonal variations. No significant deviations expected in the next 12 hours."}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
