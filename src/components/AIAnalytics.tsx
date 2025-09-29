import React, { useState } from 'react';
import { 
  Satellite, 
  TrendingUp, 
  AlertTriangle, 
  Shield, 
  Eye,
  Download,
  MapPin,
  Calendar,
  BarChart3,
  Activity,
  Zap,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface Alert {
  id: string;
  type: 'fraud' | 'boundary' | 'land-use' | 'environmental';
  severity: 'high' | 'medium' | 'low';
  location: string;
  coordinates: string;
  description: string;
  confidence: number;
  detectedAt: string;
  status: 'new' | 'investigating' | 'resolved';
}

export const AIAnalytics: React.FC = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d');
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

  const alerts: Alert[] = [
    {
      id: 'AI-001',
      type: 'fraud',
      severity: 'high',
      location: 'Bastar, Chhattisgarh',
      coordinates: '19.0760, 82.1391',
      description: 'Potential fraudulent claim detected. Boundary overlaps with existing verified claim by 23%.',
      confidence: 94,
      detectedAt: '2024-01-15 14:30',
      status: 'new'
    },
    {
      id: 'AI-002',
      type: 'boundary',
      severity: 'medium',
      location: 'Kanker, Chhattisgarh',
      coordinates: '20.2711, 81.4906',
      description: 'Boundary discrepancy detected between satellite imagery and submitted documents.',
      confidence: 87,
      detectedAt: '2024-01-15 12:15',
      status: 'investigating'
    },
    {
      id: 'AI-003',
      type: 'land-use',
      severity: 'low',
      location: 'Dantewada, Chhattisgarh',
      coordinates: '18.9026, 81.3586',
      description: 'Land use change detected in claimed area over past 2 years.',
      confidence: 76,
      detectedAt: '2024-01-15 10:45',
      status: 'resolved'
    },
    {
      id: 'AI-004',
      type: 'environmental',
      severity: 'high',
      location: 'Kondagaon, Chhattisgarh',
      coordinates: '19.5901, 81.6625',
      description: 'Deforestation activity detected in protected forest area adjacent to claim.',
      confidence: 91,
      detectedAt: '2024-01-14 16:20',
      status: 'new'
    }
  ];

  const stats = {
    totalScans: 1247,
    fraudDetected: 23,
    boundaryIssues: 45,
    avgConfidence: 89,
    processedToday: 156
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'fraud': return <Shield className="h-4 w-4" />;
      case 'boundary': return <MapPin className="h-4 w-4" />;
      case 'land-use': return <TrendingUp className="h-4 w-4" />;
      case 'environmental': return <AlertTriangle className="h-4 w-4" />;
      default: return <Eye className="h-4 w-4" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'investigating': return <Activity className="h-4 w-4 text-yellow-600 animate-pulse" />;
      default: return <XCircle className="h-4 w-4 text-red-600" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Analytics Dashboard</h1>
          <p className="text-gray-600">Satellite imagery analysis and fraud detection system</p>
        </div>
        
        <div className="flex space-x-3">
          <select
            value={selectedTimeRange}
            onChange={(e) => setSelectedTimeRange(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="1d">Last 24 hours</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* AI Analytics Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <Satellite className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-2xl font-bold text-gray-900">{stats.totalScans.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Images Analyzed</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <Shield className="h-8 w-8 text-red-600" />
            <div className="ml-3">
              <p className="text-2xl font-bold text-gray-900">{stats.fraudDetected}</p>
              <p className="text-sm text-gray-600">Fraud Detected</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <MapPin className="h-8 w-8 text-yellow-600" />
            <div className="ml-3">
              <p className="text-2xl font-bold text-gray-900">{stats.boundaryIssues}</p>
              <p className="text-sm text-gray-600">Boundary Issues</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <BarChart3 className="h-8 w-8 text-green-600" />
            <div className="ml-3">
              <p className="text-2xl font-bold text-gray-900">{stats.avgConfidence}%</p>
              <p className="text-sm text-gray-600">Avg Confidence</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <Zap className="h-8 w-8 text-purple-600" />
            <div className="ml-3">
              <p className="text-2xl font-bold text-gray-900">{stats.processedToday}</p>
              <p className="text-sm text-gray-600">Processed Today</p>
            </div>
          </div>
        </div>
      </div>

      {/* Alert System */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Alerts List */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">AI Detection Alerts</h3>
              <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {alerts.filter(a => a.status === 'new').length} New
              </span>
            </div>
          </div>
          
          <div className="divide-y divide-gray-200">
            {alerts.map((alert) => (
              <div 
                key={alert.id} 
                className="p-6 hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => setSelectedAlert(alert)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-full ${getSeverityColor(alert.severity)}`}>
                      {getTypeIcon(alert.type)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium text-gray-900 capitalize">
                          {alert.type.replace('-', ' ')} Alert
                        </h4>
                        <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(alert.severity)}`}>
                          {alert.severity}
                        </span>
                      </div>
                      
                      <p className="text-sm text-gray-700 mb-2">{alert.description}</p>
                      
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3" />
                          <span>{alert.location}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{alert.detectedAt}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <BarChart3 className="h-3 w-3" />
                          <span>{alert.confidence}% confidence</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(alert.status)}
                    <span className="text-xs text-gray-500 capitalize">{alert.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Processing Status */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Processing Status</h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Fraud Detection Model</span>
                  <span className="text-green-600">Active</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '94%' }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">94% accuracy</p>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Boundary Analysis</span>
                  <span className="text-green-600">Active</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '89%' }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">89% accuracy</p>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Land Use Classification</span>
                  <span className="text-yellow-600">Processing</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '67%' }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">67% complete</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Satellite Data Feed</h3>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-900">Sentinel-2 (EU)</span>
                <span className="text-green-600 ml-auto">Connected</span>
              </div>
              
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-900">Landsat-8 (NASA)</span>
                <span className="text-green-600 ml-auto">Connected</span>
              </div>
              
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-900">ISRO CARTOSAT</span>
                <span className="text-yellow-600 ml-auto">Syncing</span>
              </div>
            </div>
            
            <div className="mt-4 pt-3 border-t border-gray-200">
              <p className="text-xs text-gray-500">Last updated: 2 minutes ago</p>
              <p className="text-xs text-gray-500">Next scan: In 4 hours</p>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  Alert Details - {selectedAlert.id}
                </h3>
                <button
                  onClick={() => setSelectedAlert(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Alert Information</h4>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-500">Type:</span>
                      <span className="ml-2 capitalize">{selectedAlert.type.replace('-', ' ')}</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Severity:</span>
                      <span className={`ml-2 px-2 py-1 text-xs rounded-full ${getSeverityColor(selectedAlert.severity)}`}>
                        {selectedAlert.severity}
                      </span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Confidence:</span>
                      <span className="ml-2 font-medium">{selectedAlert.confidence}%</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Detected:</span>
                      <span className="ml-2">{selectedAlert.detectedAt}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Location Details</h4>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-500">Location:</span>
                      <span className="ml-2">{selectedAlert.location}</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Coordinates:</span>
                      <span className="ml-2 font-mono">{selectedAlert.coordinates}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Description</h4>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">
                  {selectedAlert.description}
                </p>
              </div>
              
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Satellite Analysis</h4>
                <div className="text-sm text-blue-800">
                  <p>• Analysis performed using multi-spectral satellite imagery</p>
                  <p>• Cross-referenced with government land records database</p>
                  <p>• Machine learning model confidence: {selectedAlert.confidence}%</p>
                  <p>• Recommended action: Manual verification by field officer</p>
                </div>
              </div>
              
              <div className="flex space-x-3 pt-4 border-t border-gray-200">
                <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                  Mark Resolved
                </button>
                <button className="px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition-colors">
                  Assign Investigator
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
                  View on Map
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors">
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};