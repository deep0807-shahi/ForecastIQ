import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Download, Share2 } from 'lucide-react';

const rainData = [
  { month: 'Jan', actual: 45, predicted: 42 },
  { month: 'Feb', actual: 52, predicted: 50 },
  { month: 'Mar', actual: 38, predicted: 40 },
  { month: 'Apr', actual: 65, predicted: 70 },
  { month: 'May', actual: 85, predicted: 80 },
  { month: 'Jun', actual: 110, predicted: 120 },
];

const AnalyticsPage = () => {
  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Forecast Analytics</h1>
          <p className="text-gray-400">Deep dive into LSTM climate predictions and historical trends.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="glass-button flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            Share Report
          </button>
          <button className="glass-button flex items-center gap-2 bg-forecast-primary/20 hover:bg-forecast-primary/30 border-forecast-primary/50 text-forecast-primary">
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 h-[400px]">
          <h2 className="text-lg font-semibold text-white mb-6">Rainfall Prediction vs Actual (mm)</h2>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rainData} margin={{ top: 20, right: 30, left: -20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="month" stroke="rgba(255,255,255,0.2)" tick={{fill: '#9CA3AF', fontSize: 12}} axisLine={false} tickLine={false} dy={10} />
              <YAxis stroke="rgba(255,255,255,0.2)" tick={{fill: '#9CA3AF', fontSize: 12}} axisLine={false} tickLine={false} dx={-10} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(11, 15, 25, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="actual" name="Actual Rainfall" fill="#00E5FF" radius={[4, 4, 0, 0]} barSize={20} />
              <Bar dataKey="predicted" name="AI Predicted" fill="#B388FF" radius={[4, 4, 0, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-6">
           <h2 className="text-lg font-semibold text-white mb-4">Model Performance Metrics</h2>
           <div className="space-y-6">
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                   <p className="text-sm text-gray-400 mb-1">Temperature RMSE</p>
                   <p className="text-2xl font-bold text-white">0.42<span className="text-sm text-gray-500 font-normal ml-1">°C</span></p>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                   <p className="text-sm text-gray-400 mb-1">Rainfall Accuracy</p>
                   <p className="text-2xl font-bold text-white">92.8<span className="text-sm text-gray-500 font-normal ml-1">%</span></p>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                   <p className="text-sm text-gray-400 mb-1">Prediction Horizon</p>
                   <p className="text-2xl font-bold text-white">14<span className="text-sm text-gray-500 font-normal ml-1">Days</span></p>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                   <p className="text-sm text-gray-400 mb-1">Training Epochs</p>
                   <p className="text-2xl font-bold text-white">500</p>
                </div>
             </div>
             
             <div className="p-4 border border-emerald-500/30 bg-emerald-500/10 rounded-xl">
               <h3 className="text-emerald-400 font-medium mb-1">Model Status: Optimal</h3>
               <p className="text-sm text-gray-300">LSTM weights successfully updated with latest GFS dataset. Confidence interval remains high for the next 72 hours.</p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
