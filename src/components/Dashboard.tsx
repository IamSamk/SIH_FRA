import React from 'react';
import { 
  Users, 
  FileCheck, 
  MapPin, 
  AlertTriangle, 
  TrendingUp, 
  Calendar,
  CheckCircle,
  Clock,
  ScanLine
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Total Claims', value: '12,458', change: '+5.2%', icon: FileCheck, color: 'blue' },
    { label: 'Verified Claims', value: '8,342', change: '+12.1%', icon: CheckCircle, color: 'green' },
    { label: 'Pending Review', value: '2,116', change: '-3.4%', icon: Clock, color: 'yellow' },
    { label: 'Flagged Cases', value: '892', change: '+8.7%', icon: AlertTriangle, color: 'red' },
  ];

  const recentActivity = [
    { id: 1, action: 'New claim submitted', location: 'Chhattisgarh', time: '2 hours ago', type: 'info' },
    { id: 2, action: 'AI flagged suspicious boundary', location: 'Jharkhand', time: '4 hours ago', type: 'warning' },
    { id: 3, action: 'Document verification completed', location: 'Odisha', time: '6 hours ago', type: 'success' },
    { id: 4, action: 'Scheme recommendation sent', location: 'Maharashtra', time: '8 hours ago', type: 'info' },
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="text-center animate-fade-in-up">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
          🌲 FRA Monitoring Dashboard
        </h1>
        <p className="text-lg text-slate-600 font-medium">Overview of Forest Rights Act implementation across all states</p>
        <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-blue-500 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'from-blue-500 to-blue-600 shadow-blue-500/25',
            green: 'from-green-500 to-green-600 shadow-green-500/25',
            yellow: 'from-yellow-500 to-yellow-600 shadow-yellow-500/25',
            red: 'from-red-500 to-red-600 shadow-red-500/25',
          };
          
          return (
            <div 
              key={index} 
              className="relative bg-white p-8 rounded-2xl shadow-xl border-0 hover-scale hover-glow transition-all duration-500 animate-bounce-in overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[stat.color as keyof typeof colorClasses].split(' ')[0]} ${colorClasses[stat.color as keyof typeof colorClasses].split(' ')[1]} opacity-5`}></div>
              <div className="relative flex items-center justify-between z-10">
                <div>
                  <p className="text-sm font-medium text-slate-600 mb-2">{stat.label}</p>
                  <p className="text-4xl font-bold text-slate-800 mb-1">{stat.value}</p>
                  <div className="flex items-center space-x-2">
                    <p className={`text-sm font-semibold px-2 py-1 rounded-full ${
                      stat.change.startsWith('+') 
                        ? 'text-green-700 bg-green-100' 
                        : 'text-red-700 bg-red-100'
                    }`}>
                      {stat.change} from last month
                    </p>
                  </div>
                </div>
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${colorClasses[stat.color as keyof typeof colorClasses]} text-white shadow-lg animate-float`}>
                  <Icon className="h-8 w-8" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Claims Processing Chart */}
        <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-white/20 hover-scale transition-all duration-500 animate-slide-in-left">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">📈 Claims Processing Trend</h3>
              <p className="text-slate-600 mt-1">Monthly analytics and forecasting</p>
            </div>
            <select className="text-sm bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0 rounded-xl px-4 py-2 shadow-lg hover-scale transition-all duration-300">
              <option>Last 6 months</option>
              <option>Last year</option>
              <option>All time</option>
            </select>
          </div>
          
          {/* Enhanced Mock Chart */}
          <div className="h-80 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl flex items-center justify-center relative overflow-hidden shadow-inner">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-200/20 to-purple-200/20 animate-gradient"></div>
            <div className="text-center z-10">
              <TrendingUp className="h-16 w-16 text-blue-500 mx-auto mb-4 animate-float" />
              <p className="text-xl font-bold text-slate-700 mb-2">Interactive Claims Processing Chart</p>
              <p className="text-slate-500">Shows monthly trends and AI-powered forecasts</p>
              <div className="flex justify-center space-x-4 mt-4">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse-slow"></div>
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse-slow" style={{ animationDelay: '0.5s' }}></div>
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-white/20 hover-scale transition-all duration-500 animate-slide-in-right">
          <div className="flex items-center mb-6">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse-slow mr-3"></div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">🔄 Recent Activity</h3>
          </div>
          <div className="space-y-6">
            {recentActivity.map((activity, index) => (
              <div 
                key={activity.id} 
                className="flex items-start space-x-4 p-4 rounded-xl hover:bg-slate-50/80 transition-all duration-300 hover-scale animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-4 h-4 rounded-full mt-1 shadow-lg animate-pulse-slow ${
                  activity.type === 'success' ? 'bg-gradient-to-r from-green-400 to-green-600' :
                  activity.type === 'warning' ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                  'bg-gradient-to-r from-blue-400 to-purple-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800">{activity.action}</p>
                  <p className="text-xs text-slate-500 mt-1 flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    {activity.location} • {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover-scale transition-all duration-300 shadow-lg hover:shadow-blue-500/25">
            View all activity →
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-white/20 animate-fade-in-up">
        <div className="flex items-center mb-6">
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">⚡ Quick Actions</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <button className="group p-6 text-center border-2 border-dashed border-slate-300 rounded-2xl hover:border-blue-500 hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 transition-all duration-300 hover-scale">
            <ScanLine className="h-8 w-8 text-slate-600 group-hover:text-blue-600 mx-auto mb-3 transition-colors animate-float" />
            <span className="text-sm font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">Upload Documents</span>
          </button>
          
          <button className="group p-6 text-center border-2 border-dashed border-slate-300 rounded-2xl hover:border-green-500 hover:bg-gradient-to-br hover:from-green-50 hover:to-blue-50 transition-all duration-300 hover-scale">
            <MapPin className="h-8 w-8 text-slate-600 group-hover:text-green-600 mx-auto mb-3 transition-colors animate-float" style={{ animationDelay: '0.5s' }} />
            <span className="text-sm font-semibold text-slate-800 group-hover:text-green-700 transition-colors">View Map</span>
          </button>
          
          <button className="group p-6 text-center border-2 border-dashed border-slate-300 rounded-2xl hover:border-purple-500 hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 transition-all duration-300 hover-scale">
            <Users className="h-8 w-8 text-slate-600 group-hover:text-purple-600 mx-auto mb-3 transition-colors animate-float" style={{ animationDelay: '1s' }} />
            <span className="text-sm font-semibold text-slate-800 group-hover:text-purple-700 transition-colors">Manage Users</span>
          </button>
          
          <button className="group p-6 text-center border-2 border-dashed border-slate-300 rounded-2xl hover:border-orange-500 hover:bg-gradient-to-br hover:from-orange-50 hover:to-yellow-50 transition-all duration-300 hover-scale">
            <Calendar className="h-8 w-8 text-slate-600 group-hover:text-orange-600 mx-auto mb-3 transition-colors animate-float" style={{ animationDelay: '1.5s' }} />
            <span className="text-sm font-semibold text-slate-800 group-hover:text-orange-700 transition-colors">Generate Report</span>
          </button>
        </div>
      </div>
    </div>
  );
};