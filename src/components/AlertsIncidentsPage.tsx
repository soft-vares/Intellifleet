import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Clock, 
  MapPin, 
  ShieldAlert, 
  Eye, 
  CheckCircle2, 
  Download, 
  RefreshCw, 
  Filter,
  Search,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  MoreVertical,
  Calendar,
  X,
  BarChart3,
  Layout,
  Copy,
  Check,
  RotateCcw
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface Alert {
  id: string;
  time: string;
  date: string;
  vehicle: string;
  type: string;
  location: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'NEW' | 'OPEN' | 'RESOLVED';
}

const MOCK_ALERTS: Alert[] = [
  {
    id: '#1',
    time: 'Just now',
    date: 'Apr 4, 2026 16:13',
    vehicle: 'Unknown',
    type: 'PEDESTRIAN COLLISION WARNING',
    location: 'Location unavailable',
    severity: 'CRITICAL',
    status: 'NEW'
  },
  {
    id: '#2',
    time: 'Just now',
    date: 'Apr 4, 2026 16:13',
    vehicle: 'Unknown',
    type: 'PEDESTRIAN COLLISION WARNING',
    location: 'Location unavailable',
    severity: 'CRITICAL',
    status: 'NEW'
  },
  {
    id: '#3',
    time: 'Just now',
    date: 'Apr 4, 2026 16:13',
    vehicle: 'Unknown',
    type: 'PEDESTRIAN COLLISION WARNING',
    location: 'Location unavailable',
    severity: 'CRITICAL',
    status: 'NEW'
  },
  {
    id: '#4',
    time: 'Just now',
    date: 'Apr 4, 2026 16:13',
    vehicle: 'Unknown',
    type: 'PEDESTRIAN COLLISION WARNING',
    location: 'Location unavailable',
    severity: 'CRITICAL',
    status: 'NEW'
  },
  {
    id: '#5',
    time: 'Just now',
    date: 'Apr 4, 2026 16:13',
    vehicle: 'Unknown',
    type: 'PEDESTRIAN COLLISION WARNING',
    location: 'Location unavailable',
    severity: 'CRITICAL',
    status: 'NEW'
  },
  {
    id: '#6',
    time: 'Just now',
    date: 'Apr 4, 2026 16:13',
    vehicle: 'Unknown',
    type: 'PEDESTRIAN COLLISION WARNING',
    location: 'Location unavailable',
    severity: 'CRITICAL',
    status: 'NEW'
  },
  {
    id: '#7',
    time: 'Just now',
    date: 'Apr 4, 2026 16:12',
    vehicle: 'Unknown',
    type: 'PEDESTRIAN COLLISION WARNING',
    location: 'Location unavailable',
    severity: 'CRITICAL',
    status: 'NEW'
  },
  {
    id: '#8',
    time: 'Just now',
    date: 'Apr 4, 2026 16:12',
    vehicle: 'Unknown',
    type: 'PEDESTRIAN COLLISION WARNING',
    location: 'Location unavailable',
    severity: 'CRITICAL',
    status: 'NEW'
  },
  {
    id: '#9',
    time: 'Just now',
    date: 'Apr 4, 2026 16:12',
    vehicle: 'Unknown',
    type: 'PEDESTRIAN COLLISION WARNING',
    location: 'Location unavailable',
    severity: 'CRITICAL',
    status: 'NEW'
  },
  {
    id: '#10',
    time: 'Just now',
    date: 'Apr 4, 2026 16:11',
    vehicle: 'Unknown',
    type: 'PEDESTRIAN COLLISION WARNING',
    location: 'Location unavailable',
    severity: 'CRITICAL',
    status: 'NEW'
  }
];

export function AlertsIncidentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All Severities');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [dateRange, setDateRange] = useState('Last 30 Days');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<'stats' | 'incidents'>('incidents');
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-20 lg:pb-0">
      {/* Header Section */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl lg:text-3xl font-display font-bold text-slate-900">Fleet Alerts & Incidents</h2>
          <p className="text-xs lg:text-sm text-slate-500 font-medium mt-1 hidden sm:block">
            Real-time monitoring and management of fleet safety incidents
          </p>
        </div>

        <div className="flex items-center gap-2 lg:gap-3">
          <button className="flex items-center justify-center w-10 h-10 sm:w-auto sm:h-auto sm:px-5 sm:py-2.5 bg-blue-600 sm:bg-white border-none sm:border sm:border-slate-200 text-white sm:text-slate-700 rounded-full sm:rounded-xl text-xs font-bold hover:bg-blue-700 sm:hover:bg-slate-50 transition-all sm:shadow-sm" title="Export">
            <Download size={18} className="sm:mr-2 sm:text-slate-400" />
            <span className="hidden sm:inline">Export</span>
          </button>
          <button className="flex items-center justify-center w-10 h-10 sm:w-auto sm:h-auto sm:px-5 sm:py-2.5 bg-slate-100 sm:bg-emerald-600 text-slate-600 sm:text-white rounded-full sm:rounded-xl text-xs font-bold hover:bg-slate-200 sm:hover:bg-emerald-700 transition-all sm:shadow-lg sm:shadow-emerald-500/20" title="Refresh">
            <RefreshCw size={18} className="sm:mr-2" />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button 
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center justify-center w-10 h-10 sm:w-auto sm:h-auto sm:px-5 sm:py-2.5 bg-emerald-600 sm:bg-blue-600 text-white sm:text-white rounded-full sm:rounded-xl text-xs font-bold hover:bg-emerald-700 sm:hover:bg-blue-700 transition-all sm:shadow-lg sm:shadow-blue-500/20" 
            title="Filter Incidents"
          >
            <Filter size={18} className="sm:mr-2" />
            <span className="hidden sm:inline">Filter Incidents</span>
          </button>
        </div>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="lg:hidden flex p-1 bg-slate-200/60 rounded-xl w-full">
        <button 
          onClick={() => setMobileTab('stats')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all",
            mobileTab === 'stats' ? "bg-white text-brand-700 shadow-sm" : "text-slate-500"
          )}
        >
          <BarChart3 size={18} />
          Stats
        </button>
        <button 
          onClick={() => setMobileTab('incidents')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all",
            mobileTab === 'incidents' ? "bg-white text-brand-700 shadow-sm" : "text-slate-500"
          )}
        >
          <Layout size={18} />
          Incidents
        </button>
      </div>

      {/* Stats Grid */}
      <div className={cn(
        "grid grid-cols-2 lg:grid-cols-4 gap-4",
        mobileTab === 'stats' ? "grid" : "hidden lg:grid"
      )}>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Critical & High</p>
              <h3 className="text-2xl font-display font-bold text-slate-900 mt-1">2971</h3>
              <p className="text-[10px] font-medium text-slate-400 mt-0.5 uppercase">Alerts</p>
            </div>
            <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl">
              <AlertCircle size={20} />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider">Immediate Attention</span>
            <span className="text-[10px] font-bold text-slate-300">ISO 31000</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Open / Unresolved</p>
              <h3 className="text-2xl font-display font-bold text-slate-900 mt-1">2971</h3>
              <p className="text-[10px] font-medium text-slate-400 mt-0.5 uppercase">Open</p>
            </div>
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
              <Clock size={20} />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">Pending Action</span>
            <span className="text-[10px] font-bold text-slate-300">ISO 45001</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Resolution Rate</p>
              <h3 className="text-2xl font-display font-bold text-slate-900 mt-1">0.0 %</h3>
              <p className="text-[10px] font-medium text-slate-400 mt-0.5 uppercase">Target: 95%</p>
            </div>
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
              <CheckCircle2 size={20} />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Below Target</span>
            <span className="text-[10px] font-bold text-slate-300">ISO 39001</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Weekly Trend</p>
              <h3 className="text-2xl font-display font-bold text-slate-900 mt-1">+74075%</h3>
              <p className="text-[10px] font-medium text-slate-400 mt-0.5 uppercase flex items-center gap-1">
                <TrendingUp size={12} className="text-rose-500" />
                Worsening
              </p>
            </div>
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <TrendingUp size={20} />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider">Critical Increase</span>
            <span className="text-[10px] font-bold text-slate-300">ISO 31000</span>
          </div>
        </div>
      </div>

      {/* Recent Incidents & Alerts Section */}
      <div className={cn(
        "space-y-6",
        mobileTab === 'incidents' ? "block" : "hidden lg:block"
      )}>
      {/* Filter Modal */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-[100]"
            />

            {/* Modal Container */}
            <div className="fixed inset-0 flex items-end sm:items-center justify-center z-[101] pointer-events-none p-0 sm:p-4">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="w-full max-w-lg bg-white rounded-t-[32px] sm:rounded-[24px] shadow-2xl pointer-events-auto flex flex-col max-h-[90vh] overflow-hidden"
              >
                {/* Mobile Handle */}
                <div className="sm:hidden flex justify-center py-3 shrink-0">
                  <div className="w-12 h-1.5 bg-slate-200 rounded-full" />
                </div>

                {/* Header */}
                <div className="px-6 py-4 flex items-center justify-between border-b border-slate-100 shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="text-brand-600">
                      <Filter size={20} className="stroke-[2.5px]" />
                    </div>
                    <h2 className="text-xl font-display font-bold text-slate-900 tracking-tight">Filter Incidents</h2>
                  </div>
                  <button 
                    onClick={() => setIsFilterOpen(false)}
                    className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Severity</label>
                    <select 
                      value={severityFilter}
                      onChange={(e) => setSeverityFilter(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3.5 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-brand-500/20 transition-all appearance-none"
                    >
                      <option>All Severities</option>
                      <option>Critical</option>
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Vehicle</label>
                    <div className="relative">
                      <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        type="text"
                        placeholder="Search vehicles..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-11 pr-4 py-3.5 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-brand-500/20 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Alert Type</label>
                    <select 
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3.5 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-brand-500/20 transition-all appearance-none"
                    >
                      <option>All Types</option>
                      <option>Collision Warning</option>
                      <option>Speeding</option>
                      <option>Geofence Breach</option>
                      <option>Hard Braking</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Date Range</label>
                    <div className="relative">
                      <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <select 
                        value={dateRange}
                        onChange={(e) => setDateRange(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-100 rounded-xl pl-11 pr-4 py-3.5 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-brand-500/20 transition-all appearance-none"
                      >
                        <option>Last 24 Hours</option>
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                        <option>Custom Range</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-100 bg-white shrink-0 flex gap-3">
                  <button 
                    onClick={() => {
                      setSeverityFilter('All Severities');
                      setSearchQuery('');
                      setTypeFilter('All Types');
                      setDateRange('Last 30 Days');
                      setIsFilterOpen(false);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 py-4 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all active:scale-95"
                  >
                    <RotateCcw size={18} className="text-slate-400" />
                    Clear
                  </button>
                  <button 
                    onClick={() => setIsFilterOpen(false)}
                    className="flex-[1.5] flex items-center justify-center gap-2 py-4 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                  >
                    <Search size={18} />
                    Apply Filters
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

        {/* Alerts Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-4 lg:p-6 border-b border-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Recent Incidents & Alerts</h3>
              <p className="text-[10px] font-medium text-slate-400 mt-1">Showing 1 to 10 of 3023 alerts</p>
            </div>
            <button className="flex items-center justify-center px-4 py-2 bg-slate-50 text-slate-600 rounded-lg text-[10px] font-bold hover:bg-slate-100 transition-all uppercase tracking-widest">
              <RefreshCw size={14} className="mr-2" />
              Refresh List
            </button>
          </div>

          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">#</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Time</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Vehicle</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Location</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Severity</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_ALERTS.map((alert) => (
                <tr 
                  key={alert.id} 
                  className="hover:bg-slate-50/50 transition-colors group cursor-pointer"
                  onClick={() => setSelectedAlert(alert)}
                >
                  <td className="px-6 py-4 text-xs font-bold text-slate-400">{alert.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-900">{alert.time}</span>
                      <span className="text-[10px] font-medium text-slate-400 mt-0.5">{alert.date}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                        <ShieldAlert size={14} />
                      </div>
                      <span className="text-xs font-bold text-slate-700">{alert.vehicle}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      <span className="text-xs font-bold text-slate-700">{alert.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <MapPin size={14} />
                      <span className="text-xs font-medium">{alert.location}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <span className={cn(
                        "px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider",
                        alert.severity === 'CRITICAL' ? "bg-rose-50 text-rose-600" :
                        alert.severity === 'HIGH' ? "bg-orange-50 text-orange-600" :
                        "bg-slate-50 text-slate-600"
                      )}>
                        {alert.severity}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <span className={cn(
                        "px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider",
                        alert.status === 'NEW' ? "bg-blue-50 text-blue-600" :
                        alert.status === 'OPEN' ? "bg-amber-50 text-amber-600" :
                        "bg-emerald-50 text-emerald-600"
                      )}>
                        {alert.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1.5 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-all" title="View Details">
                        <Eye size={16} />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all" title="Resolve Alert">
                        <CheckCircle2 size={16} />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

          {/* Mobile View (Cards) */}
          <div className="lg:hidden divide-y divide-slate-50">
            {MOCK_ALERTS.map((alert) => (
              <div 
                key={alert.id} 
                className="p-4 space-y-4 active:bg-slate-50 transition-colors cursor-pointer"
                onClick={() => setSelectedAlert(alert)}
              >
                <div className="flex justify-between items-start gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                      <ShieldAlert size={20} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 truncate">{alert.vehicle}</h4>
                      <p className="text-[10px] font-medium text-slate-400 truncate">{alert.time} • {alert.date}</p>
                    </div>
                  </div>
                  <span className={cn(
                    "px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider shrink-0",
                    alert.severity === 'CRITICAL' ? "bg-rose-50 text-rose-600" : "bg-slate-50 text-slate-600"
                  )}>
                    {alert.severity}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                    <span className="text-xs font-bold text-slate-700 leading-tight">{alert.type}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <MapPin size={14} className="shrink-0" />
                    <span className="text-xs font-medium truncate">{alert.location}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className={cn(
                    "px-2 py-1 rounded text-[9px] font-bold uppercase tracking-wider",
                    alert.status === 'NEW' ? "bg-blue-50 text-blue-600" : "bg-emerald-50 text-emerald-600"
                  )}>
                    {alert.status}
                  </span>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-slate-400 hover:text-brand-600 transition-all">
                      <Eye size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-emerald-600 transition-all">
                      <CheckCircle2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 lg:p-6 bg-slate-50/50 border-t border-slate-50 flex items-center justify-between">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Page 1 of 121</p>
            <div className="flex items-center gap-1">
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-brand-600 transition-all">
                <ChevronRight size={16} className="rotate-180" />
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-brand-600 text-white font-bold text-xs">1</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 transition-all">2</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 transition-all">3</button>
              <span className="px-1 text-slate-400">...</span>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 transition-all">121</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-brand-600 transition-all">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Floating Filter Button */}
      <div className="lg:hidden fixed bottom-24 right-6 z-50">
        <button 
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className={cn(
            "w-14 h-14 rounded-full shadow-2xl flex items-center justify-center active:scale-95 transition-all",
            isFilterOpen ? "bg-white text-slate-900 border border-slate-200" : "bg-brand-600 text-white"
          )}
        >
          {isFilterOpen ? <X size={24} /> : <Filter size={24} />}
        </button>
      </div>

      {/* Incident Details Modal */}
      <IncidentDetailsModal 
        alert={selectedAlert} 
        onClose={() => setSelectedAlert(null)} 
      />
    </div>
  );
}

function IncidentDetailsModal({ alert, onClose }: { alert: Alert | null, onClose: () => void }) {
  if (!alert) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600">
              <AlertTriangle size={20} />
            </div>
            <h3 className="text-xl font-display font-bold text-slate-900">Incident Details</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
          {/* Critical Alert Banner */}
          <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3">
            <AlertCircle size={20} className="text-rose-600 shrink-0 mt-0.5" />
            <p className="text-sm font-bold text-rose-900 leading-tight">
              Critical Alert: <span className="font-medium">{alert.type} violation detected.</span>
            </p>
          </div>

          {/* Incident Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className={cn(
                "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                alert.severity === 'CRITICAL' ? "bg-rose-100 text-rose-700" : "bg-slate-100 text-slate-700"
              )}>
                {alert.severity}
              </span>
              <span className="text-sm font-medium text-slate-500">
                Incident {alert.id} • {alert.time}
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Vehicle <span className="font-bold text-slate-900">{alert.vehicle}</span> triggered a {alert.type.toLowerCase()} alert on {alert.date} at 137 km/h.
            </p>
            
            <button className="w-full py-4 border-2 border-slate-200 rounded-2xl flex items-center justify-center gap-2 text-slate-600 font-bold hover:bg-slate-50 transition-all active:scale-[0.98]">
              <Check size={20} />
              Acknowledge
            </button>
          </div>

          {/* Vehicle Information */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-blue-600">
              <ShieldAlert size={20} />
              <h4 className="font-display font-bold text-slate-900">Vehicle Information</h4>
            </div>
            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div>
                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mb-1">Registration:</p>
                <p className="font-bold text-slate-900">{alert.vehicle}</p>
              </div>
              <div>
                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mb-1">Driver:</p>
                <p className="font-bold text-slate-900">Unassigned</p>
              </div>
              <div>
                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mb-1">Vendor:</p>
                <p className="font-bold text-slate-900">Unknown</p>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-600">
              <MapPin size={20} />
              <h4 className="font-display font-bold text-slate-900">Location: <span className="font-medium text-slate-500">{alert.location}</span></h4>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex-1 py-3 px-4 bg-blue-50 text-blue-600 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-blue-100 transition-all">
                <Layout size={18} />
                View on Map
              </button>
              <button className="flex-1 py-3 px-4 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-all">
                <Copy size={18} />
                -0.376430, 3.917540
              </button>
            </div>
          </div>

          {/* Incident Timeline */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-amber-600">
              <Clock size={20} />
              <h4 className="font-display font-bold text-slate-900">Incident Timeline</h4>
            </div>
            
            <div className="relative pl-8 space-y-8">
              <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-slate-100" />
              
              <div className="relative">
                <div className="absolute -left-8 w-6 h-6 rounded-full bg-rose-50 border-4 border-white shadow-sm flex items-center justify-center z-10">
                  <div className="w-2 h-2 rounded-full bg-rose-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Incident Detected</p>
                  <p className="text-[10px] font-medium text-slate-400 mt-0.5">{alert.date}</p>
                  <p className="text-xs text-slate-500 mt-1">{alert.type} violation detected at 137 km/h</p>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-8 w-6 h-6 rounded-full bg-slate-50 border-4 border-white shadow-sm flex items-center justify-center z-10">
                  <div className="w-2 h-2 rounded-full bg-slate-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Status: {alert.status}</p>
                  <p className="text-xs text-slate-500 mt-1">Current incident status</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
