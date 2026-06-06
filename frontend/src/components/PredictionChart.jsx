import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: '00:00', temp: 18, predict: 18.5 },
  { time: '04:00', temp: 16, predict: 16.2 },
  { time: '08:00', temp: 22, predict: 21.8 },
  { time: '12:00', temp: 28, predict: 29.1 },
  { time: '16:00', temp: 30, predict: 31.0 },
  { time: '20:00', temp: 24, predict: 25.5 },
  { time: '23:59', temp: 19, predict: 20.1 },
];

const PredictionChart = () => {
  return (
    <div className="glass-card p-6 h-[400px] flex flex-col">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-lg font-semibold text-white mb-1">AI Temperature Prediction</h2>
          <p className="text-sm text-gray-400">LSTM Model Confidence: <span className="text-forecast-primary">94.2%</span></p>
        </div>
        <div className="flex gap-4 text-xs font-medium">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-forecast-primary shadow-glow-primary"></div>
            <span className="text-gray-300">Actual</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-forecast-secondary shadow-glow-secondary"></div>
            <span className="text-gray-300">Predicted</span>
          </div>
        </div>
      </div>
      
      <div className="flex-1 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00E5FF" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorPredict" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#B388FF" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#B388FF" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.2)" tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} axisLine={false} tickLine={false} />
            <YAxis stroke="rgba(255,255,255,0.2)" tick={{fill: '#9CA3AF', fontSize: 12}} dx={-10} axisLine={false} tickLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(11, 15, 25, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}
              itemStyle={{ color: '#fff', fontSize: '14px' }}
            />
            <Area type="monotone" dataKey="temp" stroke="#00E5FF" strokeWidth={3} fillOpacity={1} fill="url(#colorTemp)" />
            <Area type="monotone" dataKey="predict" stroke="#B388FF" strokeWidth={3} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorPredict)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PredictionChart;
