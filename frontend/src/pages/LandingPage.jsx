import React from 'react';
import { ArrowRight, CloudLightning, Activity, Globe, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const LandingPage = () => {
  return (
    <div className="relative min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-6 lg:p-10 overflow-hidden">
      
      {/* Background ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-forecast-primary/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-forecast-secondary/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none"></div>

      <div className="max-w-4xl w-full mx-auto text-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-forecast-primary/30 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-forecast-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-forecast-primary"></span>
          </span>
          <span className="text-sm font-medium text-forecast-primary">ForecastIQ Core Engine v2.0 Live</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight"
        >
          Predict the Future of <br className="hidden md:block" />
          <span className="text-gradient">Climate Dynamics.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Harness the power of TensorFlow LSTM models to forecast weather patterns, analyze climate anomalies, and anticipate storm risks with unprecedented accuracy.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 group">
            Launch Platform
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="w-full sm:w-auto px-8 py-4 glass-button rounded-full">
            View Documentation
          </button>
        </motion.div>
      </div>

      {/* Feature grid */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full mx-auto mt-24 relative z-10"
      >
        <div className="glass-card p-6 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-500/20 to-cyan-500/20 border border-cyan-500/30 flex items-center justify-center mb-4 text-cyan-400">
            <Activity className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">LSTM Predictions</h3>
          <p className="text-sm text-gray-400">Advanced neural networks trained on decades of climate data for hyper-local forecasting.</p>
        </div>
        
        <div className="glass-card p-6 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-500/20 to-pink-500/20 border border-purple-500/30 flex items-center justify-center mb-4 text-purple-400">
            <Globe className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Interactive Mapping</h3>
          <p className="text-sm text-gray-400">Visualize storm trajectories and temperature heatmaps in real-time across the globe.</p>
        </div>

        <div className="glass-card p-6 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center mb-4 text-emerald-400">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Disaster Alerts</h3>
          <p className="text-sm text-gray-400">Early warning systems for flood risks, heatwaves, and severe storm formations.</p>
        </div>
      </motion.div>
    </div>
  );
};

export default LandingPage;
