import React from 'react';
import { User, Settings, Bell, Shield, Save } from 'lucide-react';

const ProfilePage = () => {
  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">User Settings</h1>
        <p className="text-gray-400">Manage your account and AI prediction preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-4">
          <div className="glass-card p-6 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 border-4 border-white/10 p-1 mb-4 shadow-glow-secondary">
              <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=transparent" alt="User" className="w-full h-full rounded-full bg-white/10" />
            </div>
            <h2 className="text-xl font-bold text-white">Admin User</h2>
            <p className="text-sm text-forecast-primary mb-4">Pro Plan Member</p>
            <button className="glass-button w-full text-sm">Edit Avatar</button>
          </div>
          
          <div className="glass-card overflow-hidden">
             <button className="w-full flex items-center gap-3 p-4 text-left hover:bg-white/5 border-l-2 border-forecast-primary bg-white/5 transition-colors">
               <User className="w-5 h-5 text-forecast-primary" />
               <span className="font-medium">Account Details</span>
             </button>
             <button className="w-full flex items-center gap-3 p-4 text-left hover:bg-white/5 border-l-2 border-transparent transition-colors text-gray-400">
               <Bell className="w-5 h-5" />
               <span className="font-medium">Notifications</span>
             </button>
             <button className="w-full flex items-center gap-3 p-4 text-left hover:bg-white/5 border-l-2 border-transparent transition-colors text-gray-400">
               <Settings className="w-5 h-5" />
               <span className="font-medium">AI Preferences</span>
             </button>
             <button className="w-full flex items-center gap-3 p-4 text-left hover:bg-white/5 border-l-2 border-transparent transition-colors text-gray-400">
               <Shield className="w-5 h-5" />
               <span className="font-medium">Security</span>
             </button>
          </div>
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Personal Information</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">First Name</label>
                  <input type="text" defaultValue="Admin" className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-forecast-primary/50" />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Last Name</label>
                  <input type="text" defaultValue="User" className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-forecast-primary/50" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Email Address</label>
                <input type="email" defaultValue="admin@forecastiq.ai" className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-4 text-white focus:outline-none focus:border-forecast-primary/50" />
              </div>
            </div>
            
            <div className="mt-8 flex justify-end">
               <button className="glass-button flex items-center gap-2 bg-forecast-primary text-black hover:bg-forecast-primary/90 hover:text-black">
                  <Save className="w-4 h-4" />
                  Save Changes
               </button>
            </div>
          </div>
          
          <div className="glass-card p-6 border-rose-500/30">
            <h3 className="text-lg font-semibold text-rose-400 mb-2">Danger Zone</h3>
            <p className="text-sm text-gray-400 mb-4">Permanently delete your account and all associated data.</p>
            <button className="px-4 py-2 border border-rose-500/50 text-rose-400 rounded-lg hover:bg-rose-500/10 transition-colors text-sm font-medium">
               Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
