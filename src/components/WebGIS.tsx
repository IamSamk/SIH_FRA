import React, { useState, useEffect, useRef } from 'react';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Download, 
  Filter,
  MapPin,
  Satellite,
  TreePine,
  Home
} from 'lucide-react';

export const WebGIS: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [selectedLayer, setSelectedLayer] = useState('satellite');
  const [showFilters, setShowFilters] = useState(false);

  const layers = [
    { id: 'satellite', name: 'Satellite Imagery', icon: Satellite, accentClass: 'text-blue-600' },
    { id: 'claims', name: 'FRA Claims', icon: Home, accentClass: 'text-green-600' },
    { id: 'forest', name: 'Forest Boundaries', icon: TreePine, accentClass: 'text-emerald-600' },
    { id: 'villages', name: 'Village Boundaries', icon: MapPin, accentClass: 'text-purple-600' },
  ];

  const claims = [
    { id: 1, claimant: 'Ramesh Kumar', village: 'Dhankuta', status: 'Approved', area: '2.3 hectares' },
    { id: 2, claimant: 'Sunita Devi', village: 'Baghpat', status: 'Under Review', area: '1.8 hectares' },
    { id: 3, claimant: 'Govind Singh', village: 'Karnali', status: 'Flagged', area: '3.1 hectares' },
  ];

  useEffect(() => {
    // Mock map initialization
    if (mapRef.current) {
      // In real implementation, initialize Leaflet or Mapbox GL JS here
    }
  }, []);

  return (
    <div className="h-full flex animate-fade-in-up">
      {/* Map Container */}
      <div className="flex-1 relative">
        {/* Enhanced Mock Map Display */}
        <div 
          ref={mapRef}
          className="w-full h-screen bg-gradient-to-br from-emerald-100 via-sky-50 to-green-200 relative overflow-hidden animate-gradient"
          style={{ height: 'calc(100vh - 4rem)' }}
        >
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-green-300/20 rounded-full animate-float"></div>
            <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-blue-300/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-1/4 left-1/3 w-20 h-20 bg-emerald-300/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
          </div>

          {/* Enhanced Map Content */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <div className="glass p-10 rounded-3xl shadow-2xl text-center max-w-lg animate-bounce-in">
              <div className="relative">
                <MapPin className="h-20 w-20 text-blue-600 mx-auto mb-6 animate-float" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-green-400 to-blue-500 rounded-full animate-pulse-slow"></div>
              </div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                🗺️ Interactive WebGIS Platform
              </h3>
              <p className="text-slate-700 mb-6 text-lg font-medium">
                Visualizing FRA claims, forest boundaries, and satellite imagery across India
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm text-slate-600">
                <div className="flex items-center space-x-2 bg-white/50 p-3 rounded-xl">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse-slow"></div>
                  <p>Real-time claim tracking</p>
                </div>
                <div className="flex items-center space-x-2 bg-white/50 p-3 rounded-xl">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse-slow" style={{ animationDelay: '0.5s' }}></div>
                  <p>Satellite image overlay</p>
                </div>
                <div className="flex items-center space-x-2 bg-white/50 p-3 rounded-xl">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
                  <p>Boundary dispute tools</p>
                </div>
                <div className="flex items-center space-x-2 bg-white/50 p-3 rounded-xl">
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
                  <p>Government integration</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Map Controls */}
          <div className="absolute top-6 right-6 glass rounded-2xl shadow-2xl p-3 space-y-3 animate-slide-in-right">
            <button className="p-3 hover:bg-white/20 rounded-xl transition-all duration-300 hover-scale group">
              <ZoomIn className="h-6 w-6 text-slate-700 group-hover:text-blue-600 transition-colors" />
            </button>
            <button className="p-3 hover:bg-white/20 rounded-xl transition-all duration-300 hover-scale group">
              <ZoomOut className="h-6 w-6 text-slate-700 group-hover:text-blue-600 transition-colors" />
            </button>
            <button className="p-3 hover:bg-white/20 rounded-xl transition-all duration-300 hover-scale group">
              <RotateCcw className="h-6 w-6 text-slate-700 group-hover:text-green-600 transition-colors" />
            </button>
            <button className="p-3 hover:bg-white/20 rounded-xl transition-all duration-300 hover-scale group">
              <Download className="h-6 w-6 text-slate-700 group-hover:text-purple-600 transition-colors" />
            </button>
          </div>

          {/* Layer Selector */}
          <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 w-64">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">Map Layers</h4>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <Filter className="h-4 w-4 text-gray-600" />
              </button>
            </div>
            
            <div className="space-y-2">
              {layers.map((layer) => {
                const Icon = layer.icon;
                return (
                  <label key={layer.id} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedLayer === layer.id}
                      onChange={() => setSelectedLayer(layer.id)}
                      className="rounded border-gray-300 text-blue-600"
                    />
                    <Icon className={`h-4 w-4 ${layer.accentClass}`} />
                    <span className="text-sm text-gray-900">{layer.name}</span>
                  </label>
                );
              })}
            </div>

            {showFilters && (
              <div className="mt-4 pt-3 border-t border-gray-200">
                <h5 className="text-sm font-medium text-gray-900 mb-2">Filters</h5>
                <div className="space-y-2">
                  <select className="w-full text-xs border border-gray-300 rounded px-2 py-1">
                    <option>All States</option>
                    <option>Chhattisgarh</option>
                    <option>Jharkhand</option>
                    <option>Odisha</option>
                  </select>
                  <select className="w-full text-xs border border-gray-300 rounded px-2 py-1">
                    <option>All Status</option>
                    <option>Approved</option>
                    <option>Pending</option>
                    <option>Rejected</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sidebar Panel */}
      <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Claim Details</h3>
          
          <div className="space-y-3">
            {claims.map((claim) => (
              <div key={claim.id} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{claim.claimant}</h4>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    claim.status === 'Approved' ? 'bg-green-100 text-green-800' :
                    claim.status === 'Under Review' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {claim.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600">Village: {claim.village}</p>
                <p className="text-sm text-gray-600">Area: {claim.area}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Map Statistics</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-blue-700">Total Claims:</span>
                <span className="font-medium text-blue-900">12,458</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700">Verified:</span>
                <span className="font-medium text-blue-900">8,342</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700">Area Covered:</span>
                <span className="font-medium text-blue-900">45,231 Ha</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};