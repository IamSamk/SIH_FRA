import React from 'react';
import { 
  LayoutDashboard, 
  Map, 
  FileText, 
  ScanLine, 
  Brain, 
  MessageCircle, 
  Bell, 
  Gift,
  Settings as SettingsIcon
} from 'lucide-react';

type ActiveView = 'dashboard' | 'webgis' | 'claims' | 'digitization' | 'ai-analytics' | 'chatbot' | 'notifications' | 'schemes' | 'settings';

interface SidebarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  isOpen: boolean;
}

const menuItems = [
  { id: 'dashboard' as ActiveView, label: 'Dashboard', icon: LayoutDashboard },
  { id: 'webgis' as ActiveView, label: 'WebGIS Platform', icon: Map },
  { id: 'claims' as ActiveView, label: 'Claims Management', icon: FileText },
  { id: 'digitization' as ActiveView, label: 'Document OCR', icon: ScanLine },
  { id: 'ai-analytics' as ActiveView, label: 'AI Analytics', icon: Brain },
  { id: 'chatbot' as ActiveView, label: 'Support Chatbot', icon: MessageCircle },
  { id: 'notifications' as ActiveView, label: 'Notifications', icon: Bell },
  { id: 'schemes' as ActiveView, label: 'Scheme Recommendations', icon: Gift },
  { id: 'settings' as ActiveView, label: 'Settings', icon: SettingsIcon },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, isOpen }) => {
  return (
    <div className={`fixed left-0 top-16 bottom-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-r border-slate-700/50 transition-all duration-500 z-40 shadow-2xl ${
      isOpen ? 'w-64' : 'w-16'
    }`}>
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 to-blue-900/20"></div>
      <nav className="relative p-4 space-y-3">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl transition-all duration-300 transform hover-scale group ${
                isActive
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg shadow-green-500/25 animate-bounce-in'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white hover:shadow-lg hover:shadow-white/10'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Icon className={`h-6 w-6 transition-all duration-300 ${
                isActive 
                  ? 'text-white animate-pulse-slow' 
                  : 'text-slate-400 group-hover:text-white group-hover:animate-float'
              }`} />
              {isOpen && (
                <span className={`text-sm font-semibold transition-all duration-300 ${
                  isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                }`}>
                  {item.label}
                </span>
              )}
              {isActive && (
                <div className="absolute right-0 w-1 h-8 bg-gradient-to-b from-yellow-400 to-orange-500 rounded-l-full"></div>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
};