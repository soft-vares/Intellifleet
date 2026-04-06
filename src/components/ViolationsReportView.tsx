import React, { useState } from 'react';
import { 
  AlertTriangle, 
  ArrowLeft, 
  Download, 
  Filter, 
  Calendar, 
  Car, 
  ShieldAlert, 
  Smartphone, 
  UserRound, 
  Navigation2, 
  Eye, 
  CheckCircle2,
  RefreshCcw,
  Save,
  Zap,
  ChevronRight,
  Info,
  Clock,
  MapPin,
  TrendingUp,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { cn } from '../lib/utils';

interface ViolationsReportViewProps {
  onBack: () => void;
}

const TREND_DATA = [
  { name: 'Apr 3', harsh: 12, seatbelt: 8, speeding: 15, phone: 5, collision: 2, fatigue: 3, lane: 10 },
  { name: 'Apr 4', harsh: 15, seatbelt: 10, speeding: 12, phone: 7, collision: 1, fatigue: 4, lane: 8 },
  { name: 'Apr 5', harsh: 10, seatbelt: 12, speeding: 18, phone: 4, collision: 3, fatigue: 2, lane: 12 },
  { name: 'Apr 6', harsh: 18, seatbelt: 15, speeding: 20, phone: 8, collision: 0, fatigue: 5, lane: 15 },
  { name: 'Apr 7', harsh: 14, seatbelt: 11, speeding: 16, phone: 6, collision: 1, fatigue: 3, lane: 11 },
];

const TYPE_DATA = [
  { name: 'Harsh Driving', value: 45, color: '#f97316' },
  { name: 'Seatbelt', value: 32, color: '#ea580c' },
  { name: 'Speeding', value: 58, color: '#ef4444' },
  { name: 'Phone Use', value: 24, color: '#dc2626' },
  { name: 'Forward Collision', value: 12, color: '#22c55e' },
  { name: 'Fatigue', value: 18, color: '#6366f1' },
  { name: 'Lane Departure', value: 35, color: '#eab308' },
];

const VIOLATIONS_MOCK = [
  { id: 1, vehicle: 'VH-2042', date: '2026-04-04 10:24', location: 'Sheikh Zayed Rd, Dubai', type: 'Speeding', speed: '124 km/h', severity: 'High', driver: 'Ahmed Khan' },
  { id: 2, vehicle: 'VH-1185', date: '2026-04-04 09:15', location: 'Al Khail Rd, Dubai', type: 'Phone Use', speed: '85 km/h', severity: 'Critical', driver: 'John Doe' },
  { id: 3, vehicle: 'VH-3091', date: '2026-04-04 08:42', location: 'Hessa St, Dubai', type: 'Harsh Braking', speed: '42 km/h', severity: 'Medium', driver: 'Sarah Smith' },
  { id: 4, vehicle: 'VH-2042', date: '2026-04-04 07:30', location: 'D63 - Al Qudra Rd', type: 'Lane Departure', speed: '105 km/h', severity: 'Low', driver: 'Ahmed Khan' },
  { id: 5, vehicle: 'VH-5521', date: '2026-04-04 06:12', location: 'E311 - Sheikh Mohammed Bin Zayed Rd', type: 'Seatbelt', speed: '92 km/h', severity: 'High', driver: 'Mike Ross' },
];

export function ViolationsReportView({ onBack }: ViolationsReportViewProps) {
  const [startDate, setStartDate] = useState('2026-04-03');
  const [endDate, setEndDate] = useState('2026-04-04');
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20 lg:pb-0">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={onBack}
            className="p-2 bg-slate-100 sm:bg-white border-none sm:border sm:border-slate-200 sm:shadow-sm rounded-full sm:rounded-xl text-slate-600 hover:bg-slate-200 transition-colors shrink-0"
          >
            <ArrowLeft size={24} className="text-slate-600" />
          </button>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg sm:text-2xl font-display font-bold text-slate-900 leading-tight">Violations & Safety Events</h2>
              <span className="hidden sm:flex px-2 py-0.5 bg-rose-50 text-rose-600 text-[10px] font-bold rounded-full uppercase tracking-tight border border-rose-100 items-center gap-1">
                <ShieldAlert size={10} />
                Safety Critical
              </span>
            </div>
            <p className="text-[10px] sm:text-sm text-slate-500 font-medium">ISO 39001 Compliant Monitoring</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="w-10 h-10 sm:w-auto sm:px-4 sm:py-2 bg-blue-600 sm:bg-rose-600 text-white sm:text-white rounded-full sm:rounded-xl hover:bg-blue-700 sm:hover:bg-rose-700 transition-all sm:shadow-lg sm:shadow-rose-600/20 flex items-center justify-center gap-2">
            <Download size={18} />
            <span className="hidden sm:inline text-sm font-bold">Export Report</span>
          </button>
          <button 
            onClick={onBack}
            className="hidden sm:flex px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all shadow-sm items-center justify-center gap-2"
          >
            <ArrowLeft size={18} className="text-slate-400" />
            Back to Reports
          </button>
        </div>
      </div>

      {/* Filter Section - Desktop */}
      <div className="hidden lg:block bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-50 flex items-center gap-2">
          <Filter size={18} className="text-brand-600" />
          <h3 className="font-display font-bold text-slate-900 text-sm">Filter & Generate Report</h3>
        </div>
        <div className="p-4 lg:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar size={12} />
              Start Date
            </label>
            <input 
              type="date" 
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar size={12} />
              End Date
            </label>
            <input 
              type="date" 
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Car size={12} />
              Vehicle
            </label>
            <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all">
              <option>All Vehicles</option>
              <option>Vehicle A</option>
              <option>Vehicle B</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle size={12} />
              Violation Type
            </label>
            <div className="flex gap-2">
              <select className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all">
                <option>All Types</option>
                <option>Speeding</option>
                <option>Harsh Braking</option>
              </select>
              <div className="flex gap-1">
                <button className="px-4 py-2.5 bg-brand-600 text-white rounded-xl hover:bg-brand-700 transition-all shadow-lg shadow-brand-600/20 flex items-center gap-2">
                  <Zap size={16} />
                  <span className="hidden xl:inline text-xs font-bold">Generate</span>
                </button>
                <button className="px-4 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 flex items-center gap-2">
                  <Save size={16} />
                  <span className="hidden xl:inline text-xs font-bold">Save</span>
                </button>
                <button className="p-2.5 bg-white border border-slate-200 text-slate-400 rounded-xl hover:bg-slate-50 transition-all">
                  <RefreshCcw size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Filter Button - Mobile */}
      <div className="lg:hidden fixed bottom-24 right-6 z-50">
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className="w-14 h-14 bg-brand-600 text-white rounded-full shadow-2xl shadow-brand-600/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
        >
          {showFilters ? <ArrowLeft size={24} /> : <Filter size={24} />}
        </button>
      </div>

      {/* Mobile Filter Overlay */}
      {showFilters && (
        <div className="lg:hidden fixed inset-0 z-[60] bg-white animate-in fade-in zoom-in-95 duration-300 overflow-y-auto">
          <div className="p-6 space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-50 text-brand-600 rounded-xl">
                  <Filter size={20} />
                </div>
                <h3 className="text-xl font-display font-bold text-slate-900">Filter Reports</h3>
              </div>
              <button 
                onClick={() => setShowFilters(false)} 
                className="w-10 h-10 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors"
              >
                <ArrowLeft size={20} className="rotate-270" />
              </button>
            </div>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <Calendar size={14} />
                    Start Date
                  </label>
                  <input type="date" value={startDate} className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-base font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <Calendar size={14} />
                    End Date
                  </label>
                  <input type="date" value={endDate} className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-base font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <Car size={14} />
                  Vehicle
                </label>
                <select className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-base font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all appearance-none">
                  <option>All Vehicles</option>
                  <option>VH-2042</option>
                  <option>VH-1185</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                  <AlertTriangle size={14} />
                  Violation Type
                </label>
                <select className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-base font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all appearance-none">
                  <option>All Types</option>
                  <option>Speeding</option>
                  <option>Harsh Braking</option>
                  <option>Phone Use</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-6">
              <button className="w-full py-4 bg-brand-600 text-white font-bold rounded-2xl shadow-xl shadow-brand-600/20 active:scale-[0.98] transition-all">
                Generate Report
              </button>
              <button onClick={() => setShowFilters(false)} className="w-full py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl active:scale-[0.98] transition-all">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 lg:gap-6">
        {/* Total Violations */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 px-1.5 py-0.5 bg-blue-50 text-blue-600 text-[8px] sm:text-[9px] font-bold rounded-full uppercase tracking-tight border border-blue-100">
            ISO
          </div>
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
              <Info size={20} className="sm:w-6 sm:h-6" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5 sm:mb-1">Total Violations</p>
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-display font-bold text-slate-900">224</span>
                <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-tight">events</span>
              </div>
              <p className="text-[8px] sm:text-[9px] text-slate-500 font-bold uppercase tracking-tight mt-1 sm:mt-2">All Types</p>
            </div>
          </div>
        </div>

        {/* Phone Use */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 px-1.5 py-0.5 bg-rose-50 text-rose-600 text-[8px] sm:text-[9px] font-bold rounded-full uppercase tracking-tight border border-rose-100">
            Critical
          </div>
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center shrink-0">
              <Smartphone size={20} className="sm:w-6 sm:h-6" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5 sm:mb-1">Phone Use</p>
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-display font-bold text-slate-900">24</span>
                <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-tight">events</span>
              </div>
              <p className="text-[8px] sm:text-[9px] text-slate-500 font-bold uppercase tracking-tight mt-1 sm:mt-2">Detected</p>
            </div>
          </div>
        </div>

        {/* Seatbelt Warning */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 px-1.5 py-0.5 bg-orange-50 text-orange-600 text-[8px] sm:text-[9px] font-bold rounded-full uppercase tracking-tight border border-orange-100">
            Safety
          </div>
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
              <ShieldAlert size={20} className="sm:w-6 sm:h-6" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5 sm:mb-1">Seatbelt</p>
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-display font-bold text-slate-900">32</span>
                <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-tight">events</span>
              </div>
              <p className="text-[8px] sm:text-[9px] text-slate-500 font-bold uppercase tracking-tight mt-1 sm:mt-2">Unbuckled</p>
            </div>
          </div>
        </div>

        {/* Lane Departure */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 px-1.5 py-0.5 bg-amber-50 text-amber-600 text-[8px] sm:text-[9px] font-bold rounded-full uppercase tracking-tight border border-amber-100">
            Warning
          </div>
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
              <Navigation2 size={20} className="sm:w-6 sm:h-6" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5 sm:mb-1">Lane Departure</p>
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-display font-bold text-slate-900">35</span>
                <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-tight">events</span>
              </div>
              <p className="text-[8px] sm:text-[9px] text-slate-500 font-bold uppercase tracking-tight mt-1 sm:mt-2">Deviation</p>
            </div>
          </div>
        </div>

        {/* Distraction */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 px-1.5 py-0.5 bg-purple-50 text-purple-600 text-[8px] sm:text-[9px] font-bold rounded-full uppercase tracking-tight border border-purple-100">
            Warning
          </div>
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
              <UserRound size={20} className="sm:w-6 sm:h-6" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5 sm:mb-1">Distraction</p>
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-display font-bold text-slate-900">18</span>
                <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-tight">events</span>
              </div>
              <p className="text-[8px] sm:text-[9px] text-slate-500 font-bold uppercase tracking-tight mt-1 sm:mt-2">Inattention</p>
            </div>
          </div>
        </div>

        {/* Vehicles Affected */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-2 right-2 sm:top-3 sm:right-3 px-1.5 py-0.5 bg-emerald-50 text-emerald-600 text-[8px] sm:text-[9px] font-bold rounded-full uppercase tracking-tight border border-emerald-100">
            Fleet
          </div>
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
              <Car size={20} className="sm:w-6 sm:h-6" />
            </div>
            <div>
              <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5 sm:mb-1">Vehicles Affected</p>
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-display font-bold text-slate-900">42</span>
                <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-tight">units</span>
              </div>
              <p className="text-[8px] sm:text-[9px] text-slate-500 font-bold uppercase tracking-tight mt-1 sm:mt-2">Unique Units</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Violations Trend */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-brand-600" />
              <h3 className="font-display font-bold text-slate-900 text-sm">Violations Trend</h3>
            </div>
          </div>
          <div className="p-6 h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={TREND_DATA} margin={{ bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }}
                  dx={-10}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #f1f5f9', 
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Legend 
                  iconType="circle" 
                  verticalAlign="bottom"
                  align="center"
                  wrapperStyle={{ 
                    fontSize: '10px', 
                    fontWeight: 600, 
                    paddingTop: '40px',
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    gap: '12px'
                  }} 
                  formatter={(value) => <span className="text-slate-600">{value}</span>}
                />
                <Line type="monotone" dataKey="harsh" stroke="#f97316" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Harsh Driving" />
                <Line type="monotone" dataKey="seatbelt" stroke="#ea580c" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Seatbelt" />
                <Line type="monotone" dataKey="speeding" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Speeding" />
                <Line type="monotone" dataKey="phone" stroke="#dc2626" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Phone Use" />
                <Line type="monotone" dataKey="collision" stroke="#22c55e" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Forward Collision" />
                <Line type="monotone" dataKey="fatigue" stroke="#6366f1" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Fatigue" />
                <Line type="monotone" dataKey="lane" stroke="#eab308" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Lane Departure" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Violations by Type */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PieChartIcon size={18} className="text-brand-600" />
              <h3 className="font-display font-bold text-slate-900 text-sm">Violations by Type</h3>
            </div>
          </div>
          <div className="p-6 h-[300px] flex flex-col items-center justify-center">
            {/* If data is 0, show empty state or placeholder */}
            <div className="relative w-full h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={TYPE_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {TYPE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-display font-bold text-slate-900">224</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Violations Detail Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 lg:p-6 border-b border-slate-50 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-50 text-slate-600 rounded-lg shrink-0">
              <AlertTriangle size={20} />
            </div>
            <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base">Violations Detail</h3>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 sm:w-auto sm:px-3 sm:py-1.5 bg-transparent sm:bg-white border-none sm:border sm:border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
              <Eye size={14} />
              <span className="hidden sm:inline">Preview</span>
            </button>
            <button className="w-9 h-9 sm:w-auto sm:px-3 sm:py-1.5 bg-transparent sm:bg-rose-600 text-rose-600 sm:text-white rounded-xl hover:bg-slate-50 sm:hover:bg-rose-700 transition-all sm:shadow-sm flex items-center justify-center gap-2">
              <Download size={14} />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>

        <div className="p-0 sm:p-4 lg:p-6">
          {/* Desktop View: Table */}
          <div className="hidden xl:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Vehicle & Driver</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Violation Type</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Severity</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date & Time</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Speed</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {VIOLATIONS_MOCK.map((violation) => (
                  <tr key={violation.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-900">{violation.vehicle}</span>
                        <span className="text-[10px] text-slate-500 font-medium">{violation.driver}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-slate-700">{violation.type}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-tight",
                        violation.severity === 'Critical' ? "bg-rose-50 text-rose-600 border border-rose-100" :
                        violation.severity === 'High' ? "bg-orange-50 text-orange-600 border border-orange-100" :
                        "bg-blue-50 text-blue-600 border border-blue-100"
                      )}>
                        {violation.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                        <Clock size={12} className="text-slate-400" />
                        {violation.date}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                        <MapPin size={12} className="text-slate-400" />
                        <span className="truncate max-w-[150px]">{violation.location}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                        <Zap size={12} className="text-brand-500" />
                        {violation.speed}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 hover:bg-white hover:shadow-sm rounded-lg text-slate-400 hover:text-brand-600 transition-all">
                        <ChevronRight size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile/Tablet View: Cards */}
          <div className="xl:hidden grid grid-cols-1 md:grid-cols-2 gap-4 p-4 sm:p-0">
            {VIOLATIONS_MOCK.map((violation) => (
              <div key={violation.id} className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 hover:border-brand-200 hover:bg-white hover:shadow-md transition-all group">
                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm",
                      violation.severity === 'Critical' ? "bg-rose-100 text-rose-600" :
                      violation.severity === 'High' ? "bg-orange-100 text-orange-600" :
                      "bg-blue-100 text-blue-600"
                    )}>
                      <AlertTriangle size={24} />
                    </div>
                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900 truncate">{violation.type}</span>
                        <span className={cn(
                          "px-2 py-0.5 text-[10px] font-bold rounded-full uppercase tracking-tight shrink-0",
                          violation.severity === 'Critical' ? "bg-rose-50 text-rose-600 border border-rose-100" :
                          violation.severity === 'High' ? "bg-orange-50 text-orange-600 border border-orange-100" :
                          "bg-blue-50 text-blue-600 border border-blue-100"
                        )}>
                          {violation.severity}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                        <span className="flex items-center gap-1"><Car size={12} /> {violation.vehicle}</span>
                        <span className="flex items-center gap-1"><UserRound size={12} /> {violation.driver}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date & Time</p>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                        <Clock size={12} className="text-slate-400" />
                        {violation.date}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Speed</p>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                        <Zap size={12} className="text-brand-500" />
                        {violation.speed}
                      </div>
                    </div>
                    <div className="space-y-1 col-span-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Location</p>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                        <MapPin size={12} className="text-slate-400" />
                        <span className="truncate">{violation.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-slate-50 flex items-center justify-between">
          <p className="text-xs text-slate-500 font-medium">Showing <span className="font-bold text-slate-900">1-5</span> of <span className="font-bold text-slate-900">124</span> violations</p>
          <div className="flex items-center gap-1">
            <button disabled className="p-2 text-slate-300 cursor-not-allowed">
              <ChevronRight size={18} className="rotate-180" />
            </button>
            <button disabled className="p-2 text-slate-300 cursor-not-allowed">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
