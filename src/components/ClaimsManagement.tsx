import React, { useMemo, useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  CreditCard as Edit, 
  CheckCircle, 
  XCircle, 
  Clock, 
  MapPin, 
  FileText, 
  User,
  ShieldCheck,
  AlertOctagon
} from 'lucide-react';

interface Claim {
  id: string;
  claimant: string;
  village: string;
  district: string;
  state: string;
  area: string;
  status: string;
  submittedDate: string;
  verifiedDate: string | null;
  documents: string[];
  coordinates: string;
}

export const ClaimsManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);

  const claims = useMemo<Claim[]>(() => ([
    {
      id: 'FRA-2024-001',
      claimant: 'Ramesh Kumar',
      village: 'Dhankuta',
      district: 'Bastar',
      state: 'Chhattisgarh',
      area: '2.3',
      status: 'approved',
      submittedDate: '2024-01-15',
      verifiedDate: '2024-02-10',
      documents: ['Land Records', 'Identity Proof', 'Genealogy'],
      coordinates: '19.0760, 82.1391'
    },
    {
      id: 'FRA-2024-002',
      claimant: 'Sunita Devi',
      village: 'Baghpat',
      district: 'Kanker',
      state: 'Chhattisgarh',
      area: '1.8',
      status: 'pending',
      submittedDate: '2024-01-20',
      verifiedDate: null,
      documents: ['Land Records', 'Identity Proof'],
      coordinates: '20.2711, 81.4906'
    },
    {
      id: 'FRA-2024-003',
      claimant: 'Govind Singh',
      village: 'Karnali',
      district: 'Dantewada',
      state: 'Chhattisgarh',
      area: '3.1',
      status: 'flagged',
      submittedDate: '2024-01-18',
      verifiedDate: null,
      documents: ['Land Records', 'Identity Proof', 'Genealogy', 'Survey Report'],
      coordinates: '18.9026, 81.3586'
    },
    {
      id: 'FRA-2024-004',
      claimant: 'Lakshmi Prasad',
      village: 'Kondagaon',
      district: 'Kondagaon',
      state: 'Chhattisgarh',
      area: '2.7',
      status: 'rejected',
      submittedDate: '2024-01-12',
      verifiedDate: '2024-02-05',
      documents: ['Land Records', 'Identity Proof'],
      coordinates: '19.5901, 81.6625'
    }
  ]), []);

  const summaryCards = useMemo(() => ([
    {
      label: 'Claims in 2024',
      value: '4,712',
      change: '+14.6% vs LY',
      icon: ShieldCheck,
      gradient: 'from-emerald-400 via-green-500 to-teal-500'
    },
    {
      label: 'Average Processing Time',
      value: '21 days',
      change: '-5 days faster',
      icon: Clock,
      gradient: 'from-sky-400 via-blue-500 to-indigo-500'
    },
    {
      label: 'Flagged for Review',
      value: '128',
      change: '+8 new alerts',
      icon: AlertOctagon,
      gradient: 'from-amber-400 via-orange-500 to-rose-500'
    },
    {
      label: 'Approved Benefits Released',
      value: '₹12.4 Cr',
      change: '+₹1.9 Cr this month',
      icon: Download,
      gradient: 'from-fuchsia-400 via-purple-500 to-pink-500'
    }
  ]), []);

  const filteredClaims = useMemo(() => {
    return claims.filter((claim) => {
      const search = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !search ||
        claim.claimant.toLowerCase().includes(search) ||
        claim.id.toLowerCase().includes(search) ||
        claim.village.toLowerCase().includes(search) ||
        claim.district.toLowerCase().includes(search);
      const matchesStatus = statusFilter === 'all' || claim.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [claims, searchTerm, statusFilter]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-emerald-100/80 text-emerald-700 border border-emerald-300 shadow-sm';
      case 'pending':
        return 'bg-amber-100/80 text-amber-700 border border-amber-300 shadow-sm';
      case 'flagged':
        return 'bg-orange-100/80 text-orange-700 border border-orange-300 shadow-sm';
      case 'rejected':
        return 'bg-rose-100/80 text-rose-700 border border-rose-300 shadow-sm';
      default:
        return 'bg-slate-100 text-slate-700 border border-slate-200 shadow-sm';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
  case 'flagged': return <AlertOctagon className="h-4 w-4" />;
      case 'rejected': return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="relative z-10 p-8 space-y-8">
      <div className="absolute inset-0 -z-10 opacity-60" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=2000&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'blur(60px) saturate(1.2)'
      }} />

      {/* Header */}
      <div className="glass-card rounded-3xl p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="space-y-3">
          <span className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-emerald-600 bg-emerald-100/70 px-3 py-1 rounded-full w-fit animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-slow" />
            <span>Live monitoring</span>
          </span>
          <h1 className="text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
            Smart FRA claims monitoring with <span className="rainbow-text">real-time analytics</span>
          </h1>
          <p className="text-slate-600 max-w-2xl text-base lg:text-lg">
            Track, validate, and accelerate Forest Rights Act claims with AI-assisted insights, automated documentation audits, and deep geographical intelligence.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <div className="inline-flex items-center px-3 py-1 bg-white/60 rounded-full shadow-sm"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2" />Digital Verification</div>
            <div className="inline-flex items-center px-3 py-1 bg-white/60 rounded-full shadow-sm"><MapPin className="w-4 h-4 text-blue-500 mr-2" />Geo Referencing</div>
            <div className="inline-flex items-center px-3 py-1 bg-white/60 rounded-full shadow-sm"><Clock className="w-4 h-4 text-amber-500 mr-2" />SLA Tracking</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 min-w-[240px]">
          {summaryCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className="relative p-4 rounded-2xl overflow-hidden text-white shadow-lg animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-95`} />
                <div className="absolute inset-0 bg-white/15 mix-blend-overlay" />
                <div className="relative space-y-2">
                  <Icon className="w-6 h-6" />
                  <p className="text-xs uppercase tracking-wide font-semibold/relaxed text-white/90">{card.label}</p>
                  <p className="text-xl font-bold">{card.value}</p>
                  <p className="text-[11px] font-medium text-white/80">{card.change}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card rounded-3xl p-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <label className="text-xs uppercase tracking-wide text-slate-500 mb-2 block font-semibold">Search workspace</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Filter by claimant name, claim ID, village or district"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-3 w-full rounded-xl border border-white/60 bg-white/80 focus:ring-2 focus:ring-emerald-400 focus:border-transparent text-slate-700 shadow-inner"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 bg-white/70 px-3 py-2 rounded-xl shadow-inner">
              <Filter className="h-4 w-4 text-emerald-500" />
              Status
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-white/60 bg-white/90 px-4 py-2.5 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-emerald-400 shadow-sm"
            >
              <option value="all">All status</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="flagged">Flagged</option>
              <option value="rejected">Rejected</option>
            </select>
            <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-blue-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-emerald-400/30 transition-transform hover:-translate-y-0.5">
              <Download className="w-4 h-4" />
              Export view
            </button>
          </div>
        </div>
      </div>

      {/* Claims Table */}
      <div className="glass-card rounded-3xl overflow-hidden border border-white/50">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-slate-600">
            <thead>
              <tr className="bg-gradient-to-r from-emerald-400/20 via-sky-400/20 to-blue-500/20 text-slate-800 uppercase text-xs tracking-[0.2em]">
                <th className="px-6 py-4 text-left">Claim summary</th>
                <th className="px-6 py-4 text-left">Location</th>
                <th className="px-6 py-4 text-left">Area (Ha)</th>
                <th className="px-6 py-4 text-left">Status</th>
                <th className="px-6 py-4 text-left">Timeline</th>
                <th className="px-6 py-4 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClaims.map((claim, idx) => (
                <tr
                  key={claim.id}
                  className={`transition-colors duration-200 ${idx % 2 === 0 ? 'bg-white/85' : 'bg-white/70'} hover:bg-emerald-50/80`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-200 via-green-200 to-blue-200 flex items-center justify-center shadow-lg">
                          <User className="w-5 h-5 text-emerald-600" />
                        </div>
                        <span className="absolute -top-1 -right-1 text-[10px] px-1.5 py-0.5 bg-emerald-500 text-white rounded-full shadow-lg font-semibold">FRA</span>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{claim.claimant}</p>
                        <p className="text-xs text-slate-500 tracking-wide">{claim.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-semibold text-slate-800">{claim.village}</div>
                    <div className="text-xs text-slate-500">{claim.district}, {claim.state}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap font-semibold text-slate-800">{claim.area}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold capitalize ${getStatusColor(claim.status)}`}>
                      {getStatusIcon(claim.status)}
                      <span>{claim.status}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-500">
                    <div className="font-medium text-slate-700">Submitted {claim.submittedDate}</div>
                    {claim.verifiedDate ? (
                      <div className="mt-1 text-emerald-600 font-semibold">Verified {claim.verifiedDate}</div>
                    ) : (
                      <div className="mt-1 flex items-center gap-2 text-amber-600 font-semibold">
                        <Clock className="w-3 h-3" /> Awaiting verification
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedClaim(claim)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition"
                      >
                        <Eye className="w-4 h-4" />
                        Inspect
                      </button>
                      <button className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition">
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                      <button className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition">
                        <MapPin className="w-4 h-4" />
                        Map
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredClaims.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center text-slate-500 bg-white/80">
                    No claims match the current filters. Try adjusting your search or status filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Claim Detail Modal */}
      {selectedClaim && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm" onClick={() => setSelectedClaim(null)} />
          <div className="relative w-full max-w-5xl max-h-[92vh] overflow-hidden rounded-3xl shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-blue-500/20 to-amber-500/20" />
            <div className="relative glass-card h-full overflow-y-auto">
              <div className="flex items-center justify-between px-8 py-6 border-b border-white/40 bg-white/40 backdrop-blur-lg">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-emerald-600 font-semibold">Claim dossier</p>
                  <h3 className="text-2xl font-bold text-slate-900 mt-1">{selectedClaim.id}</h3>
                </div>
                <button
                  onClick={() => setSelectedClaim(null)}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/70 text-slate-600 hover:bg-white shadow-lg"
                >
                  <XCircle className="h-5 w-5" />
                </button>
              </div>

              <div className="px-8 py-6 space-y-8">
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                  <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="rounded-2xl bg-white/80 border border-white/60 shadow-inner p-5 space-y-3">
                      <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Claimant profile</h4>
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center text-white text-xl font-bold shadow-lg">
                          {selectedClaim.claimant.charAt(0)}
                        </div>
                        <div>
                          <p className="text-lg font-bold text-slate-900">{selectedClaim.claimant}</p>
                          <p className="text-xs uppercase tracking-widest text-slate-500">Village resident</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm text-slate-600">
                        <div>
                          <p className="text-xs font-semibold text-slate-400 uppercase">Village</p>
                          <p className="font-medium text-slate-700">{selectedClaim.village}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-400 uppercase">District</p>
                          <p className="font-medium text-slate-700">{selectedClaim.district}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-400 uppercase">State</p>
                          <p className="font-medium text-slate-700">{selectedClaim.state}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-400 uppercase">Coordinates</p>
                          <p className="font-medium text-slate-700">{selectedClaim.coordinates}</p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white/80 border border-white/60 shadow-inner p-5 space-y-4">
                      <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Claim intelligence</h4>
                      <div className="space-y-3 text-sm text-slate-600">
                        <div className="flex items-center justify-between">
                          <span>Claimed area</span>
                          <span className="font-semibold text-slate-800">{selectedClaim.area} Ha</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Status</span>
                          <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${getStatusColor(selectedClaim.status)}`}>
                            {getStatusIcon(selectedClaim.status)}
                            {selectedClaim.status}
                          </span>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-400 uppercase mb-1">Timeline</p>
                          <div className="space-y-2 text-xs">
                            <div className="flex items-center justify-between bg-white/70 px-3 py-2 rounded-lg">
                              <span className="font-semibold text-slate-600">Submitted</span>
                              <span>{selectedClaim.submittedDate}</span>
                            </div>
                            <div className="flex items-center justify-between bg-white/70 px-3 py-2 rounded-lg">
                              <span className="font-semibold text-slate-600">Verification</span>
                              <span>{selectedClaim.verifiedDate ?? 'Pending review'}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-3xl bg-gradient-to-br from-emerald-500 to-sky-500 text-white shadow-xl p-6 space-y-4">
                    <h4 className="text-sm font-semibold uppercase tracking-widest text-white/80">AI risk summary</h4>
                    <p className="text-4xl font-black">Low Risk</p>
                    <p className="text-sm text-white/80">Automated cross-verification indicates a high match with submitted documents and geo-boundaries.</p>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center justify-between bg-white/10 px-3 py-2 rounded-xl">
                        <span>Boundary confidence</span>
                        <span className="font-semibold">92%</span>
                      </div>
                      <div className="flex items-center justify-between bg-white/10 px-3 py-2 rounded-xl">
                        <span>Document completeness</span>
                        <span className="font-semibold">100%</span>
                      </div>
                      <div className="flex items-center justify-between bg-white/10 px-3 py-2 rounded-xl">
                        <span>Community validation</span>
                        <span className="font-semibold">18/20</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Submitted documents</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                    {selectedClaim.documents.map((doc: string, index: number) => (
                      <div key={index} className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/80 border border-white/60 shadow-sm">
                        <FileText className="w-4 h-4 text-emerald-500" />
                        <span className="text-sm font-medium text-slate-700">{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                  <button className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-500 text-white font-semibold shadow-lg hover:-translate-y-0.5 transition">
                    <CheckCircle className="w-4 h-4" />
                    Approve claim
                  </button>
                  <button className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-rose-500 text-white font-semibold shadow-lg hover:-translate-y-0.5 transition">
                    <XCircle className="w-4 h-4" />
                    Reject claim
                  </button>
                  <button className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 text-white font-semibold shadow-lg hover:-translate-y-0.5 transition">
                    <AlertOctagon className="w-4 h-4" />
                    Flag review
                  </button>
                  <button className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/80 text-slate-700 font-semibold border border-white/60 shadow-lg hover:-translate-y-0.5 transition">
                    <Download className="w-4 h-4" />
                    Request documents
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};