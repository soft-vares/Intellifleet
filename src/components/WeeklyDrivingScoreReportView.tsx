import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Download, 
  Filter, 
  Calendar, 
  Car, 
  UserRound, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  Info,
  Clock,
  ArrowRight,
  ShieldCheck,
  Search,
  Save,
  RotateCcw,
  X,
  FileText,
  LayoutGrid,
  List,
  ChevronRight
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  PieChart as RechartsPieChart,
  Pie,
  Cell
} from 'recharts';
import { cn } from '../lib/utils';

const SCORE_TRENDS = [
  { name: 'Week 01', score: 92 },
  { name: 'Week 02', score: 95 },
  { name: 'Week 03', score: 98 },
  { name: 'Week 04', score: 88 },
  { name: 'Week 05', score: 96 },
];

const GRADE_DATA = [
  { name: 'Grade A', value: 65, color: '#22c55e' },
  { name: 'Grade B', value: 20, color: '#3b82f6' },
  { name: 'Grade C', value: 10, color: '#f59e0b' },
  { name: 'Grade D', value: 5, color: '#ef4444' },
];

const WEEKLY_DETAILS = [
  { id: 1, week: 'Week 14, 2026', period: 'Apr 1 - Apr 4', vehicle: 'Device 624', type: 'Truck', driver: 'Unknown Driver', score: 100.0, grade: 'A', performance: 'Excellent', distance: '0.0 km', violations: 0 },
  { id: 2, week: 'Week 14, 2026', period: 'Apr 1 - Apr 4', vehicle: 'Device 636', type: 'Truck', driver: 'Unknown Driver', score: 100.0, grade: 'A', performance: 'Excellent', distance: '0.0 km', violations: 0 },
  { id: 3, week: 'Week 14, 2026', period: 'Apr 1 - Apr 4', vehicle: 'Device 637', type: 'Truck', driver: 'Unknown Driver', score: 100.0, grade: 'A', performance: 'Excellent', distance: '0.0 km', violations: 0 },
  { id: 4, week: 'Week 14, 2026', period: 'Apr 1 - Apr 4', vehicle: 'Device 638', type: 'Truck', driver: 'Unknown Driver', score: 100.0, grade: 'A', performance: 'Excellent', distance: '0.0 km', violations: 0 },
  { id: 5, week: 'Week 14, 2026', period: 'Apr 1 - Apr 4', vehicle: 'Device 639', type: 'Truck', driver: 'Unknown Driver', score: 100.0, grade: 'A', performance: 'Excellent', distance: '0.0 km', violations: 0 },
  { id: 6, week: 'Week 14, 2026', period: 'Apr 1 - Apr 4', vehicle: 'Device 641', type: 'Truck', driver: 'Unknown Driver', score: 100.0, grade: 'A', performance: 'Excellent', distance: '0.0 km', violations: 0 },
  { id: 7, week: 'Week 14, 2026', period: 'Apr 1 - Apr 4', vehicle: 'Device 642', type: 'Truck', driver: 'Unknown Driver', score: 100.0, grade: 'A', performance: 'Excellent', distance: '0.0 km', violations: 0 },
  { id: 8, week: 'Week 14, 2026', period: 'Apr 1 - Apr 4', vehicle: 'Device 643', type: 'Truck', driver: 'Unknown Driver', score: 100.0, grade: 'A', performance: 'Excellent', distance: '0.0 km', violations: 0 },
];

interface WeeklyDrivingScoreReportViewProps {
  onBack: () => void;
}

export default function WeeklyDrivingScoreReportView({ onBack }: WeeklyDrivingScoreReportViewProps) {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20 lg:pb-10">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6 lg:space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <button 
                onClick={onBack}
                className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 shadow-sm rounded-xl text-slate-600 hover:bg-slate-50 transition-all active:scale-95 shrink-0"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="min-w-0">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-slate-900 leading-tight">
                  Weekly Driving<br />Score Report
                </h2>
                <div className="mt-2">
                  <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-full uppercase tracking-wider border border-blue-100 whitespace-nowrap w-fit">
                    ISO 39001
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95" title="Save Report">
                <FileText size={20} />
              </button>
              <button className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-slate-100 text-slate-500 rounded-full hover:bg-slate-200 transition-all active:scale-95" title="Schedule">
                <Calendar size={20} />
              </button>
            </div>
          </div>

          <p className="text-sm lg:text-base text-slate-500 font-medium leading-relaxed w-full">
            Generate and manage comprehensive driver performance analysis based on ISO 39001 road safety standards
          </p>
        </div>
        {/* Desktop Filter Bar */}
        <div className="hidden lg:block bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 flex items-center gap-2">
            <Filter size={16} className="text-brand-600" />
            <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Filter & Generate Report</h2>
          </div>
          <div className="p-6 pt-0 flex items-end gap-4">
            <div className="flex-1 space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Calendar size={12} /> Start Date
              </label>
              <input type="date" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all" defaultValue="2026-04-01" />
            </div>
            <div className="flex-1 space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Calendar size={12} /> End Date
              </label>
              <input type="date" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all" defaultValue="2026-04-04" />
            </div>
            <div className="flex-1 space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Car size={12} /> Vehicle
              </label>
              <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all">
                <option>All Vehicles</option>
              </select>
            </div>
            <div className="flex-1 space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <UserRound size={12} /> Driver
              </label>
              <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all">
                <option>All Drivers</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-6 py-2.5 bg-brand-600 text-white text-sm font-bold rounded-xl hover:bg-brand-700 transition-all shadow-sm shadow-brand-200 flex items-center gap-2 whitespace-nowrap">
                <Search size={18} />
                Generate
              </button>
              <button className="p-2.5 bg-slate-100 text-slate-500 rounded-xl hover:bg-slate-200 transition-all" title="Refresh">
                <RotateCcw size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Weeks Analyzed</p>
              <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                <Calendar size={16} />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900">20 <span className="text-xs font-medium text-slate-400">weeks</span></h3>
              <p className="text-[10px] text-slate-500 font-bold mt-1">APR 1 - APR 4</p>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Average Score</p>
              <div className="w-8 h-8 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
                <TrendingUp size={16} />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900">100.0 <span className="text-xs font-medium text-slate-400">/100</span></h3>
              <p className="text-[10px] text-emerald-600 font-bold mt-1 flex items-center gap-1">
                <CheckCircle2 size={10} /> STABLE TREND
              </p>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Vehicles Tracked</p>
              <div className="w-8 h-8 bg-sky-50 text-sky-600 rounded-lg flex items-center justify-center">
                <Car size={16} />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900">20 <span className="text-xs font-medium text-slate-400">units</span></h3>
              <p className="text-[10px] text-slate-500 font-bold mt-1">ACTIVE FLEET</p>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Violations</p>
              <div className="w-8 h-8 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center">
                <AlertCircle size={16} />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900">0 <span className="text-xs font-medium text-slate-400">events</span></h3>
              <p className="text-[10px] text-slate-500 font-bold mt-1 uppercase">All Violation Types</p>
            </div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Critical Events</p>
              <div className="w-8 h-8 bg-rose-50 text-rose-600 rounded-lg flex items-center justify-center">
                <AlertCircle size={16} />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900">0 <span className="text-xs font-medium text-slate-400">events</span></h3>
              <p className="text-[10px] text-rose-600 font-bold mt-1 uppercase">Score &lt; 70</p>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp size={16} className="text-brand-600" />
                <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Weekly Score Trends</h2>
              </div>
            </div>
            <div className="p-6 h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={SCORE_TRENDS}>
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
                    domain={[0, 100]}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    align="center"
                    wrapperStyle={{ paddingTop: '20px', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    name="Average Score"
                    stroke="#22c55e" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#22c55e', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 6, strokeWidth: 0 }}
                  />
                  {/* Target Line */}
                  <Line 
                    type="monotone" 
                    dataKey={() => 85} 
                    name="Target (85)"
                    stroke="#ef4444" 
                    strokeWidth={2} 
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <LayoutGrid size={16} className="text-brand-600" />
              <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Grade Distribution</h2>
            </div>
            <div className="p-6 h-[350px] flex flex-col items-center justify-center">
              <ResponsiveContainer width="100%" height={250}>
                <RechartsPieChart>
                  <Pie
                    data={GRADE_DATA}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {GRADE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RechartsPieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-4 w-full mt-4">
                {GRADE_DATA.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">{item.name}</span>
                    <span className="text-xs font-black text-slate-900 ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Score Details */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <List size={16} className="text-brand-600" />
              <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Weekly Score Details</h2>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3 py-1.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg hover:bg-slate-200 transition-all uppercase tracking-wider">
                <FileText size={14} />
                Preview Report
              </button>
              <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-3 py-1.5 bg-brand-600 text-white text-[10px] font-bold rounded-lg hover:bg-brand-700 transition-all shadow-sm shadow-brand-200 uppercase tracking-wider">
                <Download size={14} />
                Export Report
              </button>
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden xl:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Week Period</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Vehicle</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Score</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">Grade</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Performance</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {WEEKLY_DETAILS.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-900">{item.week}</span>
                        <span className="text-[10px] text-slate-500 font-medium">{item.period}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-sky-50 text-sky-600 rounded-lg flex items-center justify-center shrink-0">
                          <Car size={16} />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-900">{item.vehicle}</span>
                          <span className="text-[10px] text-slate-500 font-medium">{item.type} • {item.driver}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <span className="text-base font-black text-emerald-600">{item.score.toFixed(1)}</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase">/ 100</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 text-sm font-black border border-emerald-100">
                        {item.grade}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full border border-emerald-100 uppercase tracking-tight">
                        <CheckCircle2 size={12} />
                        {item.performance}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-bold text-slate-500">Distance: <span className="text-slate-900">{item.distance}</span></span>
                        <span className="text-[10px] font-bold text-slate-500">Violations: <span className="text-slate-900">{item.violations}</span></span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="xl:hidden grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
            {WEEKLY_DETAILS.map((item) => (
              <div key={item.id} className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sky-50 text-sky-600 rounded-xl flex items-center justify-center">
                      <Car size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{item.vehicle}</h4>
                      <p className="text-[10px] text-slate-500 font-medium">{item.type} • {item.driver}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 text-sm font-black border border-emerald-100">
                    {item.grade}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200/50">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Score</p>
                    <div className="flex items-center gap-1">
                      <span className="text-lg font-black text-emerald-600">{item.score.toFixed(1)}</span>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">/ 100</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Performance</p>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-full border border-emerald-100 uppercase tracking-tight">
                      {item.performance}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Distance</p>
                    <p className="text-xs font-bold text-slate-700">{item.distance}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Violations</p>
                    <p className="text-xs font-bold text-slate-700">{item.violations}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <p className="text-xs text-slate-500 font-medium">Showing 1-8 of 20 weekly records</p>
            <div className="flex items-center gap-1">
              <button className="p-2 text-slate-400 hover:text-brand-600 transition-colors"><ChevronLeft size={18} /></button>
              <button className="w-8 h-8 rounded-lg bg-brand-600 text-white text-xs font-bold">1</button>
              <button className="w-8 h-8 rounded-lg hover:bg-slate-200 text-slate-600 text-xs font-bold transition-colors">2</button>
              <button className="p-2 text-slate-400 hover:text-brand-600 transition-colors"><ChevronRight size={18} /></button>
            </div>
          </div>
        </div>

        {/* About This Report */}
        <div className="bg-blue-50/50 rounded-2xl border border-blue-100 p-6 space-y-6">
          <div className="flex items-center gap-2 text-blue-700">
            <Info size={18} />
            <h3 className="text-sm font-bold uppercase tracking-wider">About This Report</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wider">Data Source</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-xs text-blue-700 font-medium">
                  <CheckCircle2 size={14} className="text-blue-500" />
                  Weekly aggregation: Monday to Sunday
                </li>
                <li className="flex items-center gap-2 text-xs text-blue-700 font-medium">
                  <CheckCircle2 size={14} className="text-blue-500" />
                  GPS telemetry data (5-second intervals)
                </li>
                <li className="flex items-center gap-2 text-xs text-blue-700 font-medium">
                  <CheckCircle2 size={14} className="text-blue-500" />
                  OBD-II diagnostic data integration
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wider">Scoring Methodology (ISO 39001)</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-xs text-blue-700 font-medium">
                  <CheckCircle2 size={14} className="text-blue-500" />
                  Speed compliance: 40% weight
                </li>
                <li className="flex items-center gap-2 text-xs text-blue-700 font-medium">
                  <CheckCircle2 size={14} className="text-blue-500" />
                  Harsh events (braking/acceleration): 25% weight
                </li>
                <li className="flex items-center gap-2 text-xs text-blue-700 font-medium">
                  <CheckCircle2 size={14} className="text-blue-500" />
                  Idling & fuel efficiency: 20% weight
                </li>
                <li className="flex items-center gap-2 text-xs text-blue-700 font-medium">
                  <CheckCircle2 size={14} className="text-blue-500" />
                  Safety violations: 15% weight
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-6 border-t border-slate-200">
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest">ISO 39001 Road Traffic Safety</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest">ISO 31000 Risk Management</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest">FMCSA Compliance</span>
          </div>
          <div className="ml-auto text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            Last updated: Apr 4, 2026 11:14
          </div>
        </div>
      </div>

      {/* Mobile Floating Filter Button */}
      <button 
        onClick={() => setShowFilters(true)}
        className="lg:hidden fixed bottom-28 right-6 w-14 h-14 bg-brand-600 text-white rounded-full shadow-lg shadow-brand-200 flex items-center justify-center z-50 animate-bounce-slow"
      >
        <Filter size={24} />
      </button>

      {/* Mobile Filter Overlay */}
      {showFilters && (
        <div className="lg:hidden fixed inset-0 z-[60] bg-white animate-in fade-in zoom-in-95 duration-300 overflow-y-auto">
          <div className="p-6 space-y-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600">
                  <Filter size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Filter Report</h2>
                  <p className="text-xs text-slate-500 font-medium">Customize your report view</p>
                </div>
              </div>
              <button 
                onClick={() => setShowFilters(false)}
                className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar size={12} /> Start Date
                </label>
                <input type="date" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all" defaultValue="2026-04-01" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar size={12} /> End Date
                </label>
                <input type="date" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all" defaultValue="2026-04-04" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Car size={12} /> Vehicle
                </label>
                <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all">
                  <option>All Vehicles</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <UserRound size={12} /> Driver
                </label>
                <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all">
                  <option>All Drivers</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-6 border-t border-slate-100">
              <button 
                onClick={() => setShowFilters(false)}
                className="flex-1 py-4 bg-brand-600 text-white text-sm font-bold rounded-xl hover:bg-brand-700 transition-all shadow-lg shadow-brand-200 flex items-center justify-center gap-2"
              >
                <Search size={18} />
                Generate
              </button>
              <button 
                onClick={() => setShowFilters(false)}
                className="p-4 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-all flex items-center justify-center"
                title="Refresh"
              >
                <RotateCcw size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
