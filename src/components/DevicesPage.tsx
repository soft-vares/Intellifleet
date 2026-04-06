import React, { useState } from 'react';
import { StatsGrid, StatItem } from './StatsGrid';
import { ComplianceBanner } from './ComplianceBanner';
import { MOCK_DEVICES } from '../constants';
import { 
  Cpu, 
  Plus, 
  Download, 
  RefreshCw, 
  MoreHorizontal, 
  Eye, 
  MapPin, 
  Edit2, 
  Trash2,
  FileText,
  Search,
  Printer,
  BarChart3,
  Signal,
  SignalLow,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Filter,
  ShieldCheck,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Device, DeviceStatus, ConnectionStatus } from '../types';

const DEVICE_STATS: StatItem[] = [
  { label: 'Total Devices', value: 1021, sub: 'Fleet Device Count', icon: Cpu, color: 'text-blue-600', bg: 'bg-blue-50', trend: 'ISO 39001' },
  { label: 'Active Devices', value: 44, sub: 'Currently Operational', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '100%' },
  { label: 'Inactive Devices', value: 977, sub: 'Currently Offline', icon: XCircle, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'NTSA' },
  { label: 'Maintenance', value: 0, sub: 'Requires Attention', icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50', trend: 'Service Required' },
];

export function DevicesPage() {
  const [mobileTab, setMobileTab] = useState<'stats' | 'registry'>('registry');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDevices = MOCK_DEVICES.filter(device => 
    device.deviceId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    device.vehicle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="hidden sm:flex items-center gap-2 text-brand-600 mb-1">
            <Cpu size={20} />
            <span className="text-xs font-bold uppercase tracking-wider">Device Management</span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-slate-900">Devices</h2>
        </div>

        <div className="flex items-center gap-1.5 lg:gap-3">
          <button className="w-10 h-10 lg:w-auto lg:px-4 lg:py-2.5 flex items-center justify-center bg-blue-600 lg:bg-blue-600 text-white lg:text-white rounded-full lg:rounded-xl text-xs font-bold hover:bg-blue-700 transition-all lg:shadow-lg lg:shadow-blue-500/20" title="Export PDF">
            <Download size={16} className="lg:mr-2" />
            <span className="hidden lg:inline">Export PDF</span>
          </button>
          <button className="w-10 h-10 lg:w-auto lg:px-4 lg:py-2.5 flex items-center justify-center bg-slate-100 lg:bg-white border-none lg:border lg:border-slate-200 text-slate-700 rounded-full lg:rounded-xl text-xs font-bold hover:bg-slate-200 lg:hover:bg-slate-50 transition-all lg:shadow-sm" title="Refresh">
            <RefreshCw size={16} className="text-slate-400 lg:mr-2" />
            <span className="hidden lg:inline">Refresh</span>
          </button>
          <button 
            className="w-10 h-10 lg:w-auto lg:px-4 lg:py-2.5 flex items-center justify-center bg-brand-600 lg:bg-brand-600 text-white lg:text-white rounded-full lg:rounded-xl text-xs font-bold hover:bg-brand-700 transition-all lg:shadow-lg lg:shadow-brand-500/20" title="Add Device"
          >
            <Plus size={16} className="lg:mr-2" />
            <span className="hidden lg:inline">Add Device</span>
          </button>
        </div>
      </div>

      {/* Compliance Banner */}
      <ComplianceBanner title="NTSA Compliant Device Management System" />

      {/* Mobile Tab Switcher */}
      <div className="sm:hidden flex p-1 bg-slate-200/60 rounded-xl w-full">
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
          onClick={() => setMobileTab('registry')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all",
            mobileTab === 'registry' ? "bg-white text-brand-700 shadow-sm" : "text-slate-500"
          )}
        >
          <FileText size={18} />
          Registry
        </button>
      </div>

      {/* Stats Grid */}
      <div className={cn(
        "sm:block",
        mobileTab === 'stats' ? "block" : "hidden"
      )}>
        <StatsGrid customItems={DEVICE_STATS} />
      </div>

      {/* Registry Table/List */}
      <div className={cn(
        "card-minimal overflow-hidden sm:block",
        mobileTab === 'registry' ? "block" : "hidden"
      )}>
        <div className="p-4 lg:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center justify-between w-full sm:w-auto">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-50 text-brand-600 rounded-lg">
                <Cpu size={20} />
              </div>
              <h3 className="font-display font-bold text-slate-900">Device Registry</h3>
              <span className="hidden sm:inline-block px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold rounded-full uppercase tracking-tight">
                NTSA TIMS Integrated
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search device ID..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-transparent focus:bg-white focus:border-brand-500/30 rounded-xl text-sm transition-all outline-none"
              />
            </div>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-all" title="Print Registry">
              <Printer size={18} />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-all">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">#</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Device Details</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Vehicle</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Connection</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDevices.map((device, idx) => (
                <tr key={device.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 text-sm text-slate-400 font-medium">{idx + 1}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 text-slate-600 rounded-lg flex items-center justify-center shrink-0">
                        <Cpu size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{device.deviceId}</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Signal size={10} className="text-slate-400" />
                          <span className="text-[10px] text-slate-500 font-medium tracking-tight">GT06N</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="px-2 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded uppercase tracking-tight">
                        NA
                      </div>
                      <span className="text-xs font-medium text-slate-600">{device.vehicle}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border uppercase tracking-tight",
                      device.status === 'Active' 
                        ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                        : "bg-amber-50 text-amber-700 border-amber-100"
                    )}>
                      <div className={cn("w-1.5 h-1.5 rounded-full", device.status === 'Active' ? "bg-emerald-500" : "bg-amber-500")} />
                      {device.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border uppercase tracking-tight",
                      device.connection === 'Online' 
                        ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                        : "bg-amber-50 text-amber-700 border-amber-100"
                    )}>
                      <SignalLow size={12} className={device.connection === 'Online' ? "text-emerald-500" : "text-amber-500"} />
                      {device.connection}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1 transition-opacity">
                      <button className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-all" title="View Details">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="View on Map">
                        <MapPin size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all" title="Edit Device">
                        <Edit2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile List View */}
        <div className="md:hidden divide-y divide-slate-100">
          {filteredDevices.map((device) => (
            <div key={device.id} className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-100 text-slate-600 rounded-lg flex items-center justify-center shrink-0">
                    <Cpu size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{device.deviceId}</p>
                    <p className="text-[10px] text-slate-500 font-medium">GT06N</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    className="p-2 text-slate-400 hover:text-brand-600 transition-all"
                    title="View Details"
                  >
                    <Eye size={16} />
                  </button>
                  <button 
                    className="p-2 text-slate-400 hover:text-amber-600 transition-all"
                    title="Edit Device"
                  >
                    <Edit2 size={16} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Vehicle</p>
                  <p className="text-xs font-medium text-slate-600">{device.vehicle}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</p>
                  <span className={cn(
                    "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-tight",
                    device.status === 'Active' ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-amber-50 text-amber-700 border-amber-100"
                  )}>
                    {device.status}
                  </span>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Connection</p>
                  <span className={cn(
                    "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-tight",
                    device.connection === 'Online' ? "bg-emerald-50 text-emerald-700 border-emerald-100" : "bg-amber-50 text-amber-700 border-amber-100"
                  )}>
                    {device.connection}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Footer */}
        <div className="p-4 lg:p-6 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium text-slate-500">
            Showing <span className="text-slate-900 font-bold">1</span> to <span className="text-slate-900 font-bold">{filteredDevices.length}</span> of <span className="text-slate-900 font-bold">1,021</span> entries
          </p>
          <div className="flex items-center gap-1">
            <button className="p-2 text-slate-400 hover:text-brand-600 disabled:opacity-50" disabled>
              <ChevronLeft size={18} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-brand-600 text-white text-xs font-bold shadow-lg shadow-brand-500/20">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white text-slate-600 text-xs font-bold transition-all">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white text-slate-600 text-xs font-bold transition-all">3</button>
            <button className="p-2 text-slate-400 hover:text-brand-600">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
