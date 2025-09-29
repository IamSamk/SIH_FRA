import React, { useState } from 'react';
import { 
  Gift, 
  MapPin, 
  IndianRupee, 
  CheckCircle, 
  Clock,
  ExternalLink,
  Search,
  Download,
  Send,
  Eye,
  Users,
  Target
} from 'lucide-react';

interface Beneficiary {
  id: string;
  name: string;
  village: string;
  district: string;
  state: string;
  aadhaar: string;
  mobile: string;
  claimStatus: 'approved' | 'pending' | 'rejected';
  eligibleSchemes: string[];
  enrolledSchemes: string[];
  totalBenefit: number;
}

interface Scheme {
  id: string;
  name: string;
  ministry: string;
  description: string;
  benefit: string;
  eligibilityCount: number;
  enrollmentRate: number;
  category: 'agriculture' | 'employment' | 'welfare' | 'infrastructure';
}

export const SchemeRecommendations: React.FC = () => {
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const schemes: Scheme[] = [
    {
      id: 'pmkisan',
      name: 'PM-KISAN',
      ministry: 'Ministry of Agriculture',
      description: 'Financial support of ₹6,000 per year to all landholding farmers',
      benefit: '₹6,000/year in 3 installments',
      eligibilityCount: 8342,
      enrollmentRate: 87,
      category: 'agriculture'
    },
    {
      id: 'mgnrega',
      name: 'MGNREGA',
      ministry: 'Ministry of Rural Development',
      description: '100 days guaranteed employment in rural areas',
      benefit: '₹200-250/day for 100 days',
      eligibilityCount: 7891,
      enrollmentRate: 72,
      category: 'employment'
    },
    {
      id: 'jaljeevan',
      name: 'Jal Jeevan Mission',
      ministry: 'Ministry of Jal Shakti',
      description: 'Functional tap water connection to every rural household',
      benefit: 'Free water connection & maintenance',
      eligibilityCount: 6523,
      enrollmentRate: 65,
      category: 'infrastructure'
    },
    {
      id: 'pmawas',
      name: 'PM Awas Yojana',
      ministry: 'Ministry of Housing & Urban Affairs',
      description: 'Financial assistance for construction of houses',
      benefit: '₹1.2-2.5 Lakh assistance',
      eligibilityCount: 4567,
      enrollmentRate: 58,
      category: 'welfare'
    }
  ];

  const beneficiaries: Beneficiary[] = [
    {
      id: '1',
      name: 'Ramesh Kumar',
      village: 'Dhankuta',
      district: 'Bastar',
      state: 'Chhattisgarh',
      aadhaar: '****-****-1234',
      mobile: '+91-9876543210',
      claimStatus: 'approved',
      eligibleSchemes: ['pmkisan', 'mgnrega', 'jaljeevan'],
      enrolledSchemes: ['pmkisan'],
      totalBenefit: 6000
    },
    {
      id: '2',
      name: 'Sunita Devi',
      village: 'Baghpat',
      district: 'Kanker',
      state: 'Chhattisgarh',
      aadhaar: '****-****-5678',
      mobile: '+91-8765432109',
      claimStatus: 'approved',
      eligibleSchemes: ['pmkisan', 'mgnrega', 'pmawas'],
      enrolledSchemes: [],
      totalBenefit: 0
    },
    {
      id: '3',
      name: 'Govind Singh',
      village: 'Karnali',
      district: 'Dantewada',
      state: 'Chhattisgarh',
      aadhaar: '****-****-9012',
      mobile: '+91-7654321098',
      claimStatus: 'pending',
      eligibleSchemes: ['mgnrega', 'jaljeevan'],
      enrolledSchemes: ['mgnrega'],
      totalBenefit: 20000
    }
  ];

  const filteredBeneficiaries = beneficiaries.filter(beneficiary => {
    const matchesSearch = beneficiary.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         beneficiary.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         beneficiary.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || beneficiary.claimStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'agriculture': return 'bg-green-100 text-green-800';
      case 'employment': return 'bg-blue-100 text-blue-800';
      case 'welfare': return 'bg-purple-100 text-purple-800';
      case 'infrastructure': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Scheme Recommendations</h1>
          <p className="text-gray-600">AI-powered scheme matching for FRA beneficiaries</p>
        </div>
        
        <div className="flex space-x-3">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
          
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Send className="h-4 w-4" />
            <span>Bulk Notify</span>
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-2xl font-bold text-gray-900">12,458</p>
              <p className="text-sm text-gray-600">Total Beneficiaries</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <Target className="h-8 w-8 text-green-600" />
            <div className="ml-3">
              <p className="text-2xl font-bold text-gray-900">8,342</p>
              <p className="text-sm text-gray-600">Eligible for Schemes</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <CheckCircle className="h-8 w-8 text-purple-600" />
            <div className="ml-3">
              <p className="text-2xl font-bold text-gray-900">5,234</p>
              <p className="text-sm text-gray-600">Successfully Enrolled</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <IndianRupee className="h-8 w-8 text-yellow-600" />
            <div className="ml-3">
              <p className="text-2xl font-bold text-gray-900">₹3.2Cr</p>
              <p className="text-sm text-gray-600">Total Benefits Disbursed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scheme Performance */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Scheme Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {schemes.map((scheme) => (
            <div key={scheme.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{scheme.name}</h4>
                <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(scheme.category)}`}>
                  {scheme.category}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 mb-3">{scheme.benefit}</p>
              
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Eligible:</span>
                    <span className="font-medium">{scheme.eligibilityCount.toLocaleString()}</span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Enrollment Rate:</span>
                    <span className="font-medium">{scheme.enrollmentRate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${scheme.enrollmentRate}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Beneficiary Management */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Beneficiaries List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Beneficiary List</h3>
            </div>
            
            <div className="flex space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search beneficiaries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="all">All Status</option>
                <option value="approved">Approved</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
          
          <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
            {filteredBeneficiaries.map((beneficiary) => (
              <div 
                key={beneficiary.id}
                className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => setSelectedBeneficiary(beneficiary)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{beneficiary.name}</h4>
                  <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(beneficiary.claimStatus)}`}>
                    {beneficiary.claimStatus}
                  </span>
                </div>
                
                <div className="text-sm text-gray-600 space-y-1">
                  <p className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>{beneficiary.village}, {beneficiary.district}</span>
                  </p>
                  <p className="flex items-center space-x-1">
                    <Gift className="h-3 w-3" />
                    <span>{beneficiary.eligibleSchemes.length} schemes eligible</span>
                  </p>
                  <p className="flex items-center space-x-1">
                    <IndianRupee className="h-3 w-3" />
                    <span>₹{beneficiary.totalBenefit.toLocaleString()} received</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Beneficiary Details */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              {selectedBeneficiary ? 'Beneficiary Details' : 'Select a Beneficiary'}
            </h3>
          </div>
          
          {selectedBeneficiary ? (
            <div className="p-6 space-y-6">
              {/* Basic Info */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Personal Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Name:</span>
                    <p className="font-medium">{selectedBeneficiary.name}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Mobile:</span>
                    <p className="font-medium">{selectedBeneficiary.mobile}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Village:</span>
                    <p className="font-medium">{selectedBeneficiary.village}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">District:</span>
                    <p className="font-medium">{selectedBeneficiary.district}</p>
                  </div>
                </div>
              </div>

              {/* Eligible Schemes */}
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Eligible Schemes</h4>
                <div className="space-y-3">
                  {selectedBeneficiary.eligibleSchemes.map((schemeId) => {
                    const scheme = schemes.find(s => s.id === schemeId);
                    const isEnrolled = selectedBeneficiary.enrolledSchemes.includes(schemeId);
                    
                    return (
                      <div key={schemeId} className={`p-3 border rounded-lg ${
                        isEnrolled ? 'border-green-200 bg-green-50' : 'border-gray-200'
                      }`}>
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium text-gray-900">{scheme?.name}</h5>
                          {isEnrolled ? (
                            <span className="flex items-center space-x-1 text-green-600">
                              <CheckCircle className="h-4 w-4" />
                              <span className="text-xs">Enrolled</span>
                            </span>
                          ) : (
                            <span className="flex items-center space-x-1 text-yellow-600">
                              <Clock className="h-4 w-4" />
                              <span className="text-xs">Eligible</span>
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{scheme?.benefit}</p>
                        {!isEnrolled && (
                          <button className="text-sm text-blue-600 hover:text-blue-800 flex items-center space-x-1">
                            <ExternalLink className="h-3 w-3" />
                            <span>Apply Now</span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-gray-200">
                <div className="flex space-x-3">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <Send className="h-4 w-4" />
                    <span>Send Recommendations</span>
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors flex items-center space-x-2">
                    <Eye className="h-4 w-4" />
                    <span>View Full Profile</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center text-gray-500">
              <Gift className="h-16 w-16 mx-auto mb-4 text-gray-300" />
              <p>Select a beneficiary to view scheme recommendations</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};