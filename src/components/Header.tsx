import React from 'react';
import { Menu, Bell, User, Search } from 'lucide-react';

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-gradient-forest shadow-lg border-b border-green-800/20 z-50">
      <div className="flex items-center justify-between px-6 h-16">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-white/20 transition-all duration-300 hover-scale"
          >
            <Menu className="h-5 w-5 text-white" />
          </button>
          <div className="flex items-center space-x-3 animate-fade-in-up">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg animate-bounce-in">
              <span className="text-white font-bold text-sm">🌲</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">Forest Rights Act Monitoring</h1>
              <p className="text-xs text-green-100 font-medium">Government of India • Digital Initiative</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="relative animate-slide-in-right">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-green-300" />
            <input
              type="text"
              placeholder="Search claims, documents..."
              className="pl-10 pr-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-green-200 focus:ring-2 focus:ring-yellow-400 focus:border-transparent w-72 transition-all duration-300 hover-glow"
            />
          </div>
          
          <button className="relative p-3 rounded-xl hover:bg-white/20 transition-all duration-300 hover-scale group">
            <Bell className="h-5 w-5 text-white group-hover:text-yellow-300 transition-colors" />
            <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center animate-pulse-slow font-bold shadow-lg">3</span>
          </button>
          
          <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl p-2 hover:bg-white/20 transition-all duration-300 hover-scale">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg animate-float">
              <User className="h-5 w-5 text-white" />
            </div>
            <div className="text-sm">
              <p className="font-bold text-white">Admin User</p>
              <p className="text-green-200 text-xs">State Forest Dept.</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};