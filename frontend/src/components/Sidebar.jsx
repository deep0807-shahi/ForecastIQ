import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, LineChart, Map, User, Home, CloudLightning } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: LineChart, label: 'Analytics', path: '/analytics' },
    { icon: Map, label: 'Live Map', path: '/map' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="w-20 lg:w-64 h-full glass-card border-l-0 border-y-0 rounded-none flex flex-col items-center lg:items-start py-8 px-4 relative z-10 hidden md:flex">
      <div className="flex items-center gap-3 mb-12 w-full lg:px-4 justify-center lg:justify-start">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-forecast-primary to-forecast-secondary flex items-center justify-center shadow-glow-primary">
          <CloudLightning className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-wider hidden lg:block text-gradient">
          ForecastIQ
        </span>
      </div>

      <div className="flex flex-col gap-4 w-full">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 w-full justify-center lg:justify-start
              ${isActive 
                ? 'bg-white/10 text-forecast-primary shadow-[inset_0_0_20px_rgba(0,229,255,0.1)] border border-white/5' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <item.icon className="w-6 h-6" />
            <span className="font-medium hidden lg:block">{item.label}</span>
          </NavLink>
        ))}
      </div>
      
      <div className="mt-auto w-full lg:px-4">
         <div className="glass-card p-4 rounded-xl hidden lg:block border border-white/5 bg-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-forecast-primary/20 blur-2xl rounded-full"></div>
            <h4 className="text-sm font-semibold mb-1 relative z-10 text-white">AI Engine Active</h4>
            <p className="text-xs text-gray-400 relative z-10">Models up to date.</p>
         </div>
      </div>
    </div>
  );
};

export default Sidebar;
