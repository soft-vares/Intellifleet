import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Edit2, 
  Users, 
  Pause, 
  Map as MapIcon, 
  AlertTriangle, 
  Activity, 
  Info, 
  Bell, 
  Truck, 
  History,
  Maximize2,
  Download,
  Check,
  X,
  ChevronRight,
  Clock,
  Calendar,
  Layers,
  Target,
  ArrowRight,
  Plus,
  ShieldCheck,
  Settings,
  BarChart3
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';

interface Geofence {
  id: string;
  name: string;
  type: 'circle' | 'polygon';
  status: 'active' | 'inactive';
  details: string;
  vehicleCount: number;
  rule: string;
  violations: number;
}

interface GeofenceDetailViewProps {
  zone: Geofence;
  onBack: () => void;
}

const ACTIVITY_DATA = [
  { name: 'Jan 25', entries: 18, exits: 15 },
  { name: 'Jan 26', entries: 22, exits: 20 },
  { name: 'Jan 27', entries: 15, exits: 14 },
  { name: 'Jan 28', entries: 28, exits: 25 },
  { name: 'Jan 29', entries: 20, exits: 18 },
  { name: 'Jan 30', entries: 24, exits: 22 },
  { name: 'Jan 31', entries: 23, exits: 21 },
];

const RECENT_VIOLATIONS = [
  { id: 1, type: 'Exit', vehicle: 'KCX 615B', speed: '1.0 km/h', dateTime: 'Jan 27, 2026 7:49 PM', status: 'Pending' },
  { id: 2, type: 'Entry', vehicle: 'KDR 355P', speed: '15.2 km/h', dateTime: 'Jan 26, 2026 2:15 PM', status: 'Ack' },
  { id: 3, type: 'Exit', vehicle: 'KBZ 789A', speed: '32.5 km/h', dateTime: 'Jan 25, 2026 9:30 AM', status: 'Ack' },
  { id: 4, type: 'Entry', vehicle: 'KDA 456C', speed: '8.7 km/h', dateTime: 'Jan 24, 2026 4:45 PM', status: 'Ack' },
];

export function GeofenceDetailView({ zone, onBack }: GeofenceDetailViewProps) {
  const [activeTab, setActiveTab] = useState<'stats' | 'overview' | 'violations' | 'activity' | 'settings'>('overview');

  const tabs = [
    { id: 'stats', label: 'Stats', icon: BarChart3 },
    { id: 'overview', label: 'Overview', icon: Info },
    { id: 'violations', label: 'Violations', icon: AlertTriangle },
    { id: 'activity', label: 'Activity', icon: Activity },
  ] as const;

  const stats = [
    { label: 'Total Vehicles', value: 38, trend: '+4.2%', sub: 'Fleet Vehicle Count', icon: Truck, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Vehicles', value: 17, trend: '+2.1%', sub: 'Currently Operational', icon: Truck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Inactive Vehicles', value: 20, trend: '-1.5%', sub: 'Currently Parked', icon: Truck, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Suspended', value: 1, trend: '+0.0%', sub: 'Requires Attention', icon: Truck, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden">
      {/* Header */}
      <header className="shrink-0 pt-4 md:pt-6 px-2 md:px-6 pb-2 md:pb-6">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 md:gap-6 flex-1 min-w-0">
              <button 
                onClick={onBack}
                className="p-1 md:p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-600 shrink-0"
              >
                <ArrowLeft size={18} md:size={20} strokeWidth={2.5} />
              </button>
              
              <div className="flex items-center gap-2 md:gap-4 min-w-0">
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100 shadow-sm shrink-0">
                  <MapIcon size={20} md:size={28} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-base md:text-2xl font-bold text-slate-900 tracking-tight truncate">TestPolygonZone 2</h1>
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full text-[8px] md:text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-emerald-100 shrink-0">
                      <div className="w-1 h-1 rounded-full bg-emerald-500" />
                      Active
                    </span>
                  </div>
                  <p className="text-[9px] md:text-sm text-slate-500 font-medium truncate mt-1 md:mt-0.5">
                    Polygon Zone • Isuzu - nqr
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
              <button className="flex items-center justify-center w-8 h-8 md:w-auto md:px-6 md:py-2.5 bg-blue-600 text-white rounded-full text-xs md:text-sm font-bold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg active:scale-95">
                <Download size={16} md:size={18} />
                <span className="hidden md:inline ml-2">Export</span>
              </button>
              <button className="flex items-center justify-center w-8 h-8 md:w-auto md:px-6 md:py-2.5 bg-emerald-500 text-white rounded-full text-xs md:text-sm font-bold hover:bg-emerald-600 transition-all shadow-md hover:shadow-lg active:scale-95">
                <Edit2 size={16} md:size={18} />
                <span className="hidden md:inline ml-2">Edit</span>
              </button>
            </div>
          </div>

          {/* Tabs Section - Exact match to vehicle reference */}
          <div className="mt-4 md:mt-8 bg-slate-100/60 p-1 rounded-2xl border border-slate-200/50 flex items-center gap-1 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex-1 min-w-[80px] md:min-w-[120px] flex flex-col items-center justify-center gap-1 py-2.5 md:py-3.5 rounded-xl transition-all duration-200 relative",
                  activeTab === tab.id 
                    ? "bg-white text-blue-600 shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-slate-200/40" 
                    : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/40"
                )}
              >
                <tab.icon size={18} md:size={20} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
                <span className="text-[10px] md:text-[11px] font-bold tracking-wide capitalize md:uppercase">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-2 md:p-6 no-scrollbar">
        <div className="max-w-[1600px] mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'stats' && (
              <motion.div
                key="stats"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4 md:space-y-6"
              >
                {/* Stats Row - 2x2 on mobile with 8px gap */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
                  {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between relative overflow-hidden group">
                      <div className="flex justify-between items-start mb-3 md:mb-4">
                        <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                        <div className={cn("p-2 md:p-2.5 rounded-xl transition-colors", stat.bg, stat.color)}>
                          <stat.icon size={16} md:size={20} />
                        </div>
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 md:gap-3">
                          <span className="text-2xl md:text-4xl font-bold text-slate-900 tracking-tight">{stat.value}</span>
                          <span className={cn(
                            "px-1.5 md:px-2 py-0.5 rounded-full text-[8px] md:text-[10px] font-bold flex items-center gap-0.5 md:gap-1",
                            stat.trend.startsWith('+') ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                          )}>
                            {stat.trend.startsWith('+') ? <ArrowRight size={8} md:size={10} className="-rotate-45" /> : <ArrowRight size={8} md:size={10} className="rotate-45" />}
                            {stat.trend}
                          </span>
                        </div>
                        <p className="text-[9px] md:text-xs font-medium text-slate-400 truncate">{stat.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                    <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-6">
                      <BarChart3 size={18} className="text-blue-600" />
                      Detailed Statistics
                    </h2>
                    <div className="h-[400px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ACTIVITY_DATA}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} />
                          <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                          <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }} />
                          <Bar dataKey="entries" name="Entries" fill="#4ade80" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="exits" name="Exits" fill="#fb7185" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                    <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-6">
                      <Target size={18} className="text-blue-600" />
                      Zone Compliance
                    </h2>
                    <div className="flex flex-col items-center justify-center h-[350px] space-y-4">
                      <div className="relative w-48 h-48 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100" />
                          <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={552.92} strokeDashoffset={552.92 * (1 - 0.92)} className="text-emerald-500" />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-4xl font-bold text-slate-900">92%</span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Score</span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 text-center px-4">
                        This zone has a high compliance rate. Most vehicles follow entry and exit rules.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
              >
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Map Card */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                      <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                        <MapIcon size={18} className="text-blue-600" />
                        Zone Location & Live Vehicles
                      </h2>
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-400 border border-slate-200">
                          <Maximize2 size={16} />
                        </button>
                        <button className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-400 border border-slate-200">
                          <Download size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="h-[500px] relative bg-slate-50">
                      {/* Simulated Map */}
                      <div className="absolute inset-0 bg-[#f8f9fa] flex items-center justify-center">
                        <div className="relative w-full h-full p-8">
                          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <polygon 
                              points="30,20 70,30 80,70 40,80" 
                              className="fill-rose-500/10 stroke-rose-500 stroke-[0.5]"
                            />
                          </svg>
                          {/* Legend */}
                          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur p-3 rounded-lg border border-slate-200 shadow-sm flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-rose-500" />
                              <span className="text-[10px] font-bold text-slate-600 uppercase">Zone Boundary</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full bg-blue-500" />
                              <span className="text-[10px] font-bold text-slate-600 uppercase">Vehicle Inside</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Zone Details */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                      <Info size={18} className="text-blue-600" />
                      <h2 className="text-sm font-bold text-slate-900">Zone Details</h2>
                    </div>
                    <div className="p-5 grid grid-cols-2 gap-y-6 gap-x-4">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Zone Name</p>
                        <p className="text-sm font-bold text-slate-900">TestPolygonZone 2</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Zone Type</p>
                        <div className="flex items-center gap-1 text-sm font-bold text-slate-900">
                          <Plus size={14} /> Polygon
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Trigger Action</p>
                        <div className="flex items-center gap-1 text-sm font-bold text-blue-600">
                          <History size={14} /> Entry & Exit
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Zone Color</p>
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                          <div className="w-3 h-3 rounded bg-[#ef4444]" /> #ef4444
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Area</p>
                        <p className="text-sm font-bold text-slate-900">2.4 km²</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Perimeter</p>
                        <p className="text-sm font-bold text-slate-900">6.2 km</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Assigned Vehicles */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Truck size={18} className="text-blue-600" />
                        <h2 className="text-sm font-bold text-slate-900">Assigned Vehicles</h2>
                        <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">0</span>
                      </div>
                      <button className="px-2 py-1 bg-white border border-slate-200 text-slate-600 rounded-lg text-[10px] font-bold hover:bg-slate-50">
                        + Add
                      </button>
                    </div>
                    <div className="p-5">
                      <button className="w-full py-2 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500 hover:bg-slate-50">
                        Manage Assignments
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'violations' && (
              <motion.div
                key="violations"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* Violations Table */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <AlertTriangle size={18} className="text-rose-600" />
                      Recent Violations (Last 30 Days)
                    </h2>
                    <div className="flex items-center gap-2 w-full md:w-auto">
                      <button className="flex-1 md:flex-none px-3 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-50">
                        Export CSV
                      </button>
                      <button className="flex-1 md:flex-none px-3 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700">
                        Filter
                      </button>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-slate-50/50">
                          <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Type</th>
                          <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Vehicle</th>
                          <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Speed</th>
                          <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date/Time</th>
                          <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {RECENT_VIOLATIONS.map((v) => (
                          <tr key={v.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                {v.type === 'Exit' ? <ArrowRight size={14} className="text-rose-500" /> : <ArrowRight size={14} className="text-emerald-500 rotate-180" />}
                                <span className={cn("text-xs font-bold", v.type === 'Exit' ? "text-rose-500" : "text-emerald-500")}>{v.type}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm font-bold text-slate-900">{v.vehicle}</td>
                            <td className="px-6 py-4 text-sm text-slate-500">{v.speed}</td>
                            <td className="px-6 py-4 text-sm text-slate-500">{v.dateTime}</td>
                            <td className="px-6 py-4">
                              <span className={cn(
                                "flex items-center gap-1 text-[10px] font-bold uppercase",
                                v.status === 'Pending' ? "text-amber-500" : "text-emerald-500"
                              )}>
                                {v.status === 'Pending' ? <Clock size={12} /> : <Check size={12} />}
                                {v.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button className="text-blue-600 hover:text-blue-700 text-xs font-bold">Details</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'activity' && (
              <motion.div
                key="activity"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
              >
                <div className="lg:col-span-2 space-y-6">
                  {/* Activity Chart */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                    <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-8">
                      <Activity size={18} className="text-blue-600" />
                      Zone Activity (Last 7 Days)
                    </h2>
                    <div className="h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={ACTIVITY_DATA}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} />
                          <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                          <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }} />
                          <Bar dataKey="entries" name="Entries" fill="#4ade80" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="exits" name="Exits" fill="#fb7185" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Activity Log */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                      <History size={18} className="text-blue-600" />
                      <h2 className="text-sm font-bold text-slate-900">Activity Log</h2>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                              <Truck size={14} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">Vehicle KCX 615B entered zone</p>
                              <p className="text-[10px] text-slate-500 font-medium">2 hours ago • Speed: 12 km/h</p>
                            </div>
                          </div>
                          <ChevronRight size={16} className="text-slate-300" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Recent Activity Summary */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                      <Clock size={18} className="text-blue-600" />
                      <h2 className="text-sm font-bold text-slate-900">Activity Summary</h2>
                    </div>
                    <div className="p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500 font-medium">Peak Hour</span>
                        <span className="text-xs font-bold text-slate-900">09:00 AM - 10:00 AM</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500 font-medium">Avg. Stay Duration</span>
                        <span className="text-xs font-bold text-slate-900">45 Minutes</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500 font-medium">Most Active Vehicle</span>
                        <span className="text-xs font-bold text-slate-900">KCX 615B</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
              >
                <div className="lg:col-span-2 space-y-6">
                  {/* Alert Settings */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Bell size={18} className="text-blue-600" />
                        <h2 className="text-sm font-bold text-slate-900">Alert Configuration</h2>
                      </div>
                    </div>
                    <div className="p-6 space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                          { label: 'General Alerts', sub: 'System notifications', active: true, icon: Bell },
                          { label: 'Email Alerts', sub: 'Send to admin@fleet.com', active: false, icon: Download },
                          { label: 'SMS Alerts', sub: 'Send to +254 712 345 678', active: false, icon: Truck },
                          { label: 'Push Notifications', sub: 'Mobile app alerts', active: true, icon: Target },
                        ].map((alert, i) => (
                          <div key={i} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-white rounded-lg text-blue-600 shadow-sm">
                                <alert.icon size={18} />
                              </div>
                              <div>
                                <p className="text-sm font-bold text-slate-900">{alert.label}</p>
                                <p className="text-[10px] text-slate-500 font-medium">{alert.sub}</p>
                              </div>
                            </div>
                            <button className={cn(
                              "w-10 h-5 rounded-full relative transition-colors",
                              alert.active ? "bg-emerald-500" : "bg-slate-200"
                            )}>
                              <div className={cn(
                                "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                                alert.active ? "right-1" : "left-1"
                              )} />
                            </button>
                          </div>
                        ))}
                      </div>
                      
                      <div className="pt-6 border-t border-slate-100">
                        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">Notification Rules</h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-rose-600">
                                <AlertTriangle size={14} />
                              </div>
                              <span className="text-sm font-medium text-slate-700">Alert on unauthorized exit</span>
                            </div>
                            <button className="text-blue-600 text-xs font-bold">Edit</button>
                          </div>
                          <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                                <Check size={14} />
                              </div>
                              <span className="text-sm font-medium text-slate-700">Alert on scheduled entry</span>
                            </div>
                            <button className="text-blue-600 text-xs font-bold">Edit</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Zone Settings */}
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                      <Settings size={18} className="text-blue-600" />
                      <h2 className="text-sm font-bold text-slate-900">Zone Settings</h2>
                    </div>
                    <div className="p-5 space-y-4">
                      <button className="w-full py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-colors">
                        Save Changes
                      </button>
                      <button className="w-full py-2 border border-slate-200 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors">
                        Reset to Defaults
                      </button>
                      <div className="pt-4 border-t border-slate-100">
                        <button className="w-full py-2 text-rose-600 rounded-lg text-xs font-bold hover:bg-rose-50 transition-colors">
                          Delete Zone
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Info - Moved inside scrollable content */}
          <footer className="mt-12 pt-8 border-t border-slate-200 pb-8">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-500" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">ISO 31000 Risk Management</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-500" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">ISO 39001 Road Traffic Safety</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-500" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">GDPR Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-slate-400" />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Last updated: 2026-03-30 09:57:22</span>
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
