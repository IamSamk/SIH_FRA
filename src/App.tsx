import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { WebGIS } from './components/WebGIS';
import { ClaimsManagement } from './components/ClaimsManagement';
import { DocumentDigitization } from './components/DocumentDigitization';
import { AIAnalytics } from './components/AIAnalytics';
import { Chatbot } from './components/Chatbot';
import { Notifications } from './components/Notifications';
import { SchemeRecommendations } from './components/SchemeRecommendations';
import { Settings } from './components/Settings';

type ActiveView = 'dashboard' | 'webgis' | 'claims' | 'digitization' | 'ai-analytics' | 'chatbot' | 'notifications' | 'schemes' | 'settings';

function App() {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'webgis':
        return <WebGIS />;
      case 'claims':
        return <ClaimsManagement />;
      case 'digitization':
        return <DocumentDigitization />;
      case 'ai-analytics':
        return <AIAnalytics />;
      case 'chatbot':
        return <Chatbot />;
      case 'notifications':
        return <Notifications />;
      case 'schemes':
        return <SchemeRecommendations />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-85"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(15, 118, 110, 0.35), rgba(37, 99, 235, 0.25)), url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2400&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'saturate(1.1)'
        }}
      />
      <div className="background-blur-layer" />
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/2 w-[30rem] h-[30rem] bg-gradient-to-br from-green-200/35 to-blue-200/35 rounded-full animate-float"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-[26rem] h-[26rem] bg-gradient-to-tr from-yellow-200/25 to-orange-200/25 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/4 left-1/5 w-64 h-64 bg-gradient-to-bl from-purple-200/25 to-pink-200/25 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/3 right-1/5 w-72 h-72 bg-gradient-to-br from-blue-200/25 to-cyan-200/25 rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>
      </div>
      
      <Header 
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <div className="flex relative z-10">
        <Sidebar 
          activeView={activeView}
          setActiveView={setActiveView}
          isOpen={sidebarOpen}
        />
        <main className={`flex-1 transition-all duration-500 ${sidebarOpen ? 'ml-64' : 'ml-16'}`}>
          <div className="pt-16 min-h-screen">
            <div className="animate-fade-in-up">
              {renderActiveView()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;