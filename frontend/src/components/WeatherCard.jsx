import React from 'react';
import { Cloud, Droplets, Wind, ThermometerSun } from 'lucide-react';
import { motion } from 'framer-motion';

const WeatherCard = ({ title, value, unit, icon: Icon, trend, trendValue, colorClass }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-card p-6 relative overflow-hidden group cursor-pointer"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 opacity-20 blur-3xl rounded-full ${colorClass} group-hover:opacity-40 transition-opacity duration-500`}></div>
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <h3 className="text-gray-400 font-medium text-sm">{title}</h3>
        <div className={`p-2 rounded-lg bg-white/5 border border-white/10 ${colorClass.replace('bg-', 'text-')}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      
      <div className="relative z-10">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold text-white tracking-tight">{value}</span>
          <span className="text-lg text-gray-400 font-medium">{unit}</span>
        </div>
        
        {trend && (
          <div className="mt-3 flex items-center gap-1.5 text-xs font-medium">
            <span className={trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-rose-400' : 'text-gray-400'}>
              {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {Math.abs(trendValue)}%
            </span>
            <span className="text-gray-500">vs last hour</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default WeatherCard;
