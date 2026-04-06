import React, { useState } from 'react';
import { 
  BarChart3, 
  FileText, 
  Calendar, 
  Clock, 
  AlertTriangle, 
  MapPin, 
  UserSquare2, 
  Plus, 
  ChevronRight,
  ShieldCheck,
  Info,
  History,
  FileSearch,
  Download,
  Settings2,
  Trash2,
  Eye
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MOCK_REPORTS } from '../constants';
import { ViolationsReportView } from './ViolationsReportView';
import WeeklyDrivingScoreReportView from './WeeklyDrivingScoreReportView';

export function ReportsPage() {
  const [currentView, setCurrentView] = useState<'hub' | 'violations' | 'weekly-scores'>('hub');
  const reports = MOCK_REPORTS;

  if (currentView === 'violations') {
    return <ViolationsReportView onBack={() => setCurrentView('hub')} />;
  }

  if (currentView === 'weekly-scores') {
    return <WeeklyDrivingScoreReportView onBack={() => setCurrentView('hub')} />;
  }

  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-500">
      {/* Page Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-slate-900 whitespace-nowrap leading-none">Fleet Reports Hub</h2>
            <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-full uppercase tracking-tight border border-blue-100 whitespace-nowrap w-fit">
              3 Report Types
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button className="w-10 h-10 flex items-center justify-center bg-blue-600 sm:bg-brand-600 text-white sm:text-white rounded-full sm:rounded-xl hover:bg-blue-700 sm:hover:bg-brand-700 transition-all sm:shadow-lg sm:shadow-brand-500/20" title="Generate Summary Report">
              <FileText size={18} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center bg-slate-100 sm:bg-white border-none sm:border sm:border-slate-200 text-slate-700 rounded-full sm:rounded-xl hover:bg-slate-200 transition-all sm:shadow-sm" title="Schedule Report">
              <Calendar size={18} className="text-slate-400" />
            </button>
          </div>
        </div>
        <p className="text-sm text-slate-500">Generate and manage comprehensive fleet analytics reports</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 relative overflow-hidden group">
          <div className="absolute top-3 right-3 px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[9px] font-bold rounded-full uppercase tracking-tight border border-emerald-100">
            Active
          </div>
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
            <FileSearch size={24} />
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-display font-bold text-slate-900">3</span>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-tight">types</span>
            </div>
            <p className="text-xs text-slate-500 font-medium">Available templates</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 relative overflow-hidden group opacity-75">
          <div className="absolute top-3 right-3 px-2 py-0.5 bg-slate-100 text-slate-500 text-[9px] font-bold rounded-full uppercase tracking-tight border border-slate-200">
            Coming Soon
          </div>
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
            <Clock size={24} />
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-display font-bold text-slate-400">—</span>
            </div>
            <p className="text-xs text-slate-500 font-medium">Pending reports</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 relative overflow-hidden group">
          <div className="absolute top-3 right-3 px-2 py-0.5 bg-blue-50 text-blue-600 text-[9px] font-bold rounded-full uppercase tracking-tight border border-blue-100">
            Monthly
          </div>
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
            <ShieldCheck size={24} />
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-display font-bold text-slate-900">0</span>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-tight">reports</span>
            </div>
            <p className="text-xs text-slate-500 font-medium">Generated this month</p>
          </div>
        </div>
      </div>

      {/* Report Categories */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 px-1">
          <Settings2 size={18} className="text-brand-600" />
          <h3 className="font-display font-bold text-slate-900 uppercase tracking-wider text-xs">Report Categories</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {/* Violations Report */}
          <div 
            onClick={() => setCurrentView('violations')}
            className="bg-white rounded-2xl border border-slate-100 p-6 flex items-center gap-5 group hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 shadow-sm cursor-pointer"
          >
            <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <AlertTriangle size={28} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-base font-display font-bold text-slate-900 mb-0.5">Violations Report</h4>
              <p className="text-xs text-slate-500 mb-2">Speeding and safety events.</p>
              <button className="text-[10px] font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 uppercase tracking-widest">
                VIEW REPORT
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Positions Tracking */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 flex items-center gap-5 group hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 shadow-sm">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <MapPin size={28} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-base font-display font-bold text-slate-900 mb-0.5">Positions Tracking</h4>
              <p className="text-xs text-slate-500 mb-2">Route and movement history.</p>
              <button className="text-[10px] font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 uppercase tracking-widest">
                VIEW HISTORY
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Weekly Driver Reports */}
          <div 
            onClick={() => setCurrentView('weekly-scores')}
            className="bg-white rounded-2xl border border-slate-100 p-6 flex items-center gap-5 group hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 shadow-sm cursor-pointer"
          >
            <div className="w-16 h-16 bg-cyan-50 text-cyan-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <UserSquare2 size={28} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-base font-display font-bold text-slate-900 mb-0.5">Weekly Driving Score</h4>
              <p className="text-xs text-slate-500 mb-2">Performance and behavior analysis.</p>
              <button className="text-[10px] font-bold text-cyan-600 hover:text-cyan-700 flex items-center gap-1 uppercase tracking-widest">
                VIEW SCORES
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reports Section */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-4 lg:p-6 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-50 text-slate-600 rounded-lg">
              <History size={20} />
            </div>
            <h3 className="font-display font-bold text-slate-900">Recent Reports</h3>
          </div>
          <button className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1">
            View All History
            <ChevronRight size={14} />
          </button>
        </div>

        {reports.length === 0 ? (
          <div className="p-12 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
              <FileSearch size={32} />
            </div>
            <div className="max-w-xs">
              <p className="text-sm font-bold text-slate-900 mb-1">No saved reports yet</p>
              <p className="text-xs text-slate-500">Generate a report and click "Save Report" to save it here for quick access.</p>
            </div>
          </div>
        ) : (
          <>
            {/* Desktop View: Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Report Name</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Saved</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {reports.map((report) => (
                    <tr key={report.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                            report.type === 'Violations' ? "bg-amber-50 text-amber-600" :
                            report.type === 'Positions' ? "bg-emerald-50 text-emerald-600" :
                            report.type === 'Driver' ? "bg-cyan-50 text-cyan-600" : "bg-blue-50 text-blue-600"
                          )}>
                            {report.type === 'Violations' && <AlertTriangle size={16} />}
                            {report.type === 'Positions' && <MapPin size={16} />}
                            {report.type === 'Driver' && <UserSquare2 size={16} />}
                            {report.type === 'Summary' && <FileText size={16} />}
                          </div>
                          <span className="text-sm font-bold text-slate-900">{report.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tight border",
                          report.type === 'Violations' ? "bg-amber-50 text-amber-700 border-amber-100" :
                          report.type === 'Positions' ? "bg-emerald-50 text-emerald-700 border-emerald-100" :
                          report.type === 'Driver' ? "bg-cyan-50 text-cyan-700 border-cyan-100" : "bg-blue-50 text-blue-700 border-blue-100"
                        )}>
                          {report.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs text-slate-500 font-medium">
                        {report.savedAt}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-all" title="View Report">
                            <Eye size={16} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Download PDF">
                            <Download size={16} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all" title="Delete Report">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile View: Cards */}
            <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
              {reports.map((report) => (
                <div key={report.id} className="bg-slate-50/50 rounded-xl p-4 border border-slate-100 flex flex-col gap-3 group hover:bg-white hover:shadow-sm transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                        report.type === 'Violations' ? "bg-amber-100 text-amber-600" :
                        report.type === 'Positions' ? "bg-emerald-100 text-emerald-600" :
                        report.type === 'Driver' ? "bg-cyan-100 text-cyan-600" : "bg-blue-100 text-blue-600"
                      )}>
                        {report.type === 'Violations' && <AlertTriangle size={20} />}
                        {report.type === 'Positions' && <MapPin size={20} />}
                        {report.type === 'Driver' && <UserSquare2 size={20} />}
                        {report.type === 'Summary' && <FileText size={20} />}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 line-clamp-1">{report.name}</h4>
                        <p className="text-[10px] text-slate-500 font-medium">{report.savedAt}</p>
                      </div>
                    </div>
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-tight border",
                      report.type === 'Violations' ? "bg-amber-50 text-amber-700 border-amber-100" :
                      report.type === 'Positions' ? "bg-emerald-50 text-emerald-700 border-emerald-100" :
                      report.type === 'Driver' ? "bg-cyan-50 text-cyan-700 border-cyan-100" : "bg-blue-50 text-blue-700 border-blue-100"
                    )}>
                      {report.type}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                    <button className="p-2 text-slate-400 hover:text-brand-600 transition-all" title="View Report">
                      <Eye size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-blue-600 transition-all" title="Download PDF">
                      <Download size={16} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-rose-600 transition-all" title="Delete Report">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Footer / Compliance */}
      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <ShieldCheck size={14} className="text-emerald-500" />
          ISO 39001 Road Traffic Safety
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <ShieldCheck size={14} className="text-emerald-500" />
          ISO 31000 Risk Management
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <ShieldCheck size={14} className="text-emerald-500" />
          GDPR Compliant
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-auto">
          <Clock size={14} />
          Last updated: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </div>
      </div>
    </div>
  );
}
