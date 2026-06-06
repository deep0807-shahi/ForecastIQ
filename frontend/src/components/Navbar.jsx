import React, { useState } from 'react';
import { Search, Bell, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="h-20 w-full glass-card border-x-0 border-t-0 rounded-none flex items-center justify-between px-6 lg:px-10 relative z-20">
      
      {/* Mobile Menu Toggle */}
      <button 
        className="md:hidden text-gray-300 hover:text-white"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Search Bar */}
      <div className="flex-1 max-w-xl hidden md:flex items-center">
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search global cities, regions, or coordinates..." 
            className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-6 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-forecast-primary/50 focus:bg-white/10 transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4 md:gap-6 ml-auto">
        <button className="relative p-2 text-gray-300 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-forecast-accent rounded-full shadow-[0_0_8px_rgba(255,64,129,0.8)]"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 border-2 border-white/20 p-0.5">
            <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=transparent" alt="User" className="w-full h-full rounded-full bg-white/10" />
          </div>
          <div className="hidden md:block text-sm">
            <p className="font-semibold text-gray-200">Admin User</p>
            <p className="text-xs text-gray-400">Pro Plan</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
