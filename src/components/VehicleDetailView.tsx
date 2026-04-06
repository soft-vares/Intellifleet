import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Truck, 
  MapPin, 
  Activity, 
  History, 
  FileText, 
  Settings,
  AlertCircle,
  Clock,
  User,
  Shield,
  Fuel,
  Gauge,
  Search,
  Download,
  FileDown,
  Pencil,
  Video,
  BarChart3,
  Maximize2,
  Thermometer,
  Zap,
  MoreVertical,
  Wrench,
  Moon,
  Bell,
  CheckCircle2,
  Info,
  RefreshCw,
  Calendar,
  RotateCcw
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Vehicle } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface VehicleDetailViewProps {
  vehicle: Vehicle;
  onBack: () => void;
  onEdit: () => void;
}

type TabType = 'overview' | 'tracking' | 'routes' | 'alerts' | 'stream' | 'behaviour';

export function VehicleDetailView({ vehicle, onBack, onEdit }: VehicleDetailViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'tracking', label: 'Live Tracking', icon: MapPin },
    { id: 'routes', label: 'Routes History', icon: History },
    { id: 'alerts', label: 'Alerts & Incidents', icon: AlertCircle },
    { id: 'stream', label: 'Live Stream', icon: Video },
    { id: 'behaviour', label: 'Driver Behaviour', icon: BarChart3 },
  ];

  const currentTime = new Date().toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit',
    hour12: true 
  });

  return (
    <div className="space-y-6 pb-24 lg:pb-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Primary Header Row */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 shadow-sm border border-emerald-100">
            <Truck size={24} />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900 leading-none">{vehicle.plate}</h1>
              <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full w-fit border border-emerald-100">
                <div className={cn(
                  "w-1 h-1 rounded-full bg-current",
                  vehicle.status === 'offline' && "bg-slate-400"
                )} />
                <span className="text-[9px] font-bold uppercase tracking-widest">{vehicle.status}</span>
              </div>
            </div>
            <p className="text-sm sm:text-base text-slate-500 font-medium mt-1">{vehicle.model || 'Isuzu - nqr'}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button className="flex items-center justify-center w-9 h-9 sm:w-auto sm:px-5 sm:py-2 bg-transparent sm:bg-blue-600 text-blue-600 sm:text-white rounded-xl text-xs font-bold hover:bg-slate-50 sm:hover:bg-blue-700 transition-all sm:shadow-lg sm:shadow-blue-500/20" title="Export">
            <FileDown size={18} />
            <span className="hidden sm:inline ml-2">Export</span>
          </button>
          <button 
            onClick={onEdit}
            className="flex items-center justify-center w-9 h-9 sm:w-auto sm:px-5 sm:py-2 bg-transparent sm:bg-emerald-600 text-emerald-600 sm:text-white rounded-xl text-xs font-bold hover:bg-slate-50 sm:hover:bg-emerald-700 transition-all sm:shadow-lg sm:shadow-emerald-500/20"
            title="Edit"
          >
            <Pencil size={18} />
            <span className="hidden sm:inline ml-2">Edit</span>
          </button>
        </div>
      </div>

      {/* Secondary Header Row: Tabs */}
      <div className="py-2">
        <div className="flex w-full p-1 bg-slate-100/80 rounded-xl overflow-hidden border border-slate-200/50">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={cn(
                "flex-1 flex flex-col items-center justify-center gap-1 px-1 py-2 rounded-xl text-[10px] sm:text-xs font-bold transition-all whitespace-nowrap",
                activeTab === tab.id 
                  ? "bg-white text-brand-700 shadow-sm ring-1 ring-slate-200/50" 
                  : "text-slate-500 hover:text-slate-700 hover:bg-white/40"
              )}
            >
              <tab.icon size={18} className={activeTab === tab.id ? "text-brand-600" : "text-slate-400"} />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Header Row */}
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg sm:text-2xl font-display font-bold text-slate-900 truncate">Vehicle Overview</h2>
                <div className="flex items-center gap-1.5 shrink-0">
                  {[
                    { label: 'TRACK LIVE', icon: MapPin, color: 'text-emerald-600' },
                    { label: 'VIEW STREAM', icon: Video, color: 'text-blue-600' },
                    { label: 'TRIP REPORT', icon: FileText, color: 'text-brand-600' },
                    { label: 'MAINTENANCE', icon: Wrench, color: 'text-slate-600' },
                  ].map((action, i) => (
                    <button key={i} className="flex items-center justify-center w-9 h-9 sm:w-auto sm:h-auto sm:px-4 sm:py-2 bg-transparent sm:bg-white border-none sm:border sm:border-slate-200 rounded-xl text-slate-700 font-bold hover:bg-slate-50 transition-all sm:shadow-sm uppercase tracking-wider text-[10px] whitespace-nowrap" title={action.label}>
                      <action.icon size={16} className={action.color} />
                      <span className="hidden sm:inline ml-2">{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Top Section: Asset Health Score & Metrics - Combined into one card */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Health Score Section */}
                  <div className="lg:col-span-3 bg-amber-50 border border-amber-100 rounded-xl p-6 flex flex-row lg:flex-col items-center justify-center lg:text-center gap-6 lg:gap-4">
                    <div className="relative w-24 h-24 lg:w-32 lg:h-32 shrink-0">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                        <circle className="text-amber-100" strokeWidth="8" stroke="currentColor" fill="transparent" r="42" cx="50" cy="50" />
                        <circle className="text-amber-500" strokeWidth="8" strokeDasharray="263.8" strokeDashoffset="65.95" strokeLinecap="round" stroke="currentColor" fill="transparent" r="42" cx="50" cy="50" />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl lg:text-4xl font-display font-bold text-slate-900">75</span>
                        <span className="text-[8px] lg:text-[10px] font-bold text-slate-400 uppercase tracking-tighter">OUT OF 100</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-start lg:items-center">
                      <h4 className="text-lg lg:text-xl font-display font-bold text-slate-900">Asset Health Score</h4>
                      <p className="text-xs text-emerald-600 font-bold mt-1 uppercase tracking-wider">Good Condition</p>
                    </div>
                  </div>

                  {/* Metrics Grid Section */}
                  <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-3 gap-3">
                    {[
                      { label: 'Trip Distance', value: '0', unit: 'km', status: 'Normal', color: 'text-blue-600', bg: 'bg-blue-50', icon: Gauge },
                      { label: 'Current Speed', value: vehicle.speed, unit: 'km/h', status: vehicle.speed > 0 ? 'Moving' : 'Stopped', color: 'text-emerald-600', bg: 'bg-emerald-50', icon: Fuel },
                      { label: 'Alarms', value: '0', unit: 'alerts', status: 'None', color: 'text-purple-600', bg: 'bg-purple-50', icon: Zap },
                      { label: 'Engine Status', value: vehicle.speed > 0 ? 'ON' : 'OFF', unit: '', status: 'Normal', color: 'text-orange-600', bg: 'bg-orange-50', icon: Thermometer },
                      { label: 'Average Speed', value: '19', unit: 'km/h', status: 'Normal', color: 'text-slate-600', bg: 'bg-slate-50', icon: Clock },
                      { label: 'Safety Score', value: '92', unit: '/100', status: 'ISO 39001', color: 'text-blue-600', bg: 'bg-blue-50', icon: Shield },
                    ].map((metric, i) => (
                      <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between hover:bg-slate-100/50 transition-all group">
                        <div className="flex items-center justify-between mb-2">
                          <div className={cn("p-1.5 rounded-lg bg-white shadow-sm", metric.color)}>
                            <metric.icon size={12} />
                          </div>
                          <span className={cn("text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider", metric.bg, metric.color)}>
                            {metric.status}
                          </span>
                        </div>
                        <div>
                          <p className="text-2xl font-display font-bold text-slate-900 leading-none">
                            {metric.value}<span className="text-[10px] font-sans text-slate-400 ml-1">{metric.unit}</span>
                          </p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{metric.label}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Combined Info Card: 2x2 Layout */}
              <div className="card-minimal p-0 overflow-hidden divide-y divide-slate-100">
                {/* Row 1: Driver & Location */}
                <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
                  {/* Assigned Driver */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <User size={12} />
                        Assigned Driver
                      </h4>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-6">
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="w-16 h-16 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-brand-500/20">
                          {vehicle.driver ? vehicle.driver.split(' ').map(n => n[0]).join('').toUpperCase() : 'BA'}
                        </div>
                        <div>
                          <h5 className="text-lg font-bold text-slate-900">{vehicle.driver || 'BAKARI MWACHINDI'}</h5>
                          <p className="text-[11px] text-slate-500">ID: <span className="text-slate-900 font-bold">102</span></p>
                          <span className="inline-flex items-center gap-1 text-[9px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full mt-1">
                            <CheckCircle2 size={10} />
                            LICENSED
                          </span>
                        </div>
                      </div>
                      <div className="flex-1 grid grid-cols-2 gap-2">
                        {[
                          { label: 'SAFETY SCORE', value: '92', color: 'text-emerald-600' },
                          { label: 'AGE', value: '26', color: 'text-slate-900' },
                          { label: 'EVENTS TODAY', value: '0', color: 'text-slate-900' },
                          { label: 'DISTANCE TODAY', value: '0 km', color: 'text-slate-900' },
                        ].map((stat, i) => (
                          <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
                            <p className={cn("text-xl font-display font-bold", stat.color)}>{stat.value}</p>
                            <p className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Current Location */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <MapPin size={12} />
                        Current Location
                      </h4>
                      <button className="text-[10px] font-bold text-brand-600 hover:underline flex items-center gap-1">
                        <Maximize2 size={10} /> EXPAND
                      </button>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-1 space-y-4">
                        <p className="text-[10px] font-mono text-slate-400">-2.081690, 37.471150</p>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { label: 'STATUS', value: 'Offline' },
                            { label: 'DURATION', value: '10:59' },
                            { label: 'SPEED', value: '0 km/h' },
                            { label: 'HEADING', value: 'S 180°' },
                          ].map((item, i) => (
                            <div key={i} className="p-2 bg-slate-50 rounded-lg border border-slate-100">
                              <p className="text-[8px] font-bold text-slate-400 uppercase">{item.label}</p>
                              <p className="text-[11px] font-bold text-slate-900">{item.value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="w-full sm:w-40 h-32 bg-slate-100 rounded-xl relative overflow-hidden border border-slate-200 shrink-0">
                        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/200/150')] bg-cover bg-center opacity-60" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded shadow-sm border border-slate-200 text-[8px] font-bold mb-6 flex flex-col items-center">
                            <span>{vehicle.id}</span>
                            <span className="text-slate-400 uppercase">{vehicle.status || 'Offline'}</span>
                          </div>
                          <div className="w-6 h-6 bg-brand-600 rounded-full flex items-center justify-center text-white shadow-xl ring-2 ring-brand-500/20">
                            <MapPin size={12} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 2: Specifications & Compliance */}
                <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
                  {/* Vehicle Specifications */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <Info size={12} />
                        Vehicle Specifications
                      </h4>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'MAKE / MODEL', value: vehicle.model || 'Isuzu - nqr' },
                        { label: 'CATEGORY', value: 'Truck' },
                        { label: 'CHASSIS NO', value: 'KDP229Q' },
                        { label: 'STATUS', value: 'active' },
                        { label: 'DETAILS', value: 'N/A' },
                        { label: 'SPEED LIMIT', value: '80 km/h' },
                        { label: 'OWNER', value: 'Zenko Kenya' },
                        { label: 'DEVICE ID', value: 'N/A' },
                      ].map((spec, i) => (
                        <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                          <p className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">{spec.label}</p>
                          <p className="text-[11px] font-bold text-slate-900 truncate">{spec.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Compliance Status */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <Shield size={12} />
                        Compliance Status
                      </h4>
                    </div>
                    <div className="space-y-3">
                      {[
                        { label: 'NTSA Inspection', expiry: 'Expires: Mar 28, 2027', status: 'VALID', color: 'text-emerald-600', bg: 'bg-emerald-50', icon: CheckCircle2 },
                        { label: 'Insurance', expiry: 'Expires: Nov 28, 2026', status: 'VALID', color: 'text-emerald-600', bg: 'bg-emerald-50', icon: CheckCircle2 },
                        { label: 'Service Due', expiry: 'In 1,230 km', status: 'SOON', color: 'text-orange-600', bg: 'bg-orange-50', icon: AlertCircle },
                      ].map((item, i) => (
                        <div key={i} className={cn("p-4 rounded-xl border flex items-center justify-between", item.bg, "border-slate-100")}>
                          <div className="flex items-center gap-3">
                            <div className={cn("p-2 rounded-xl bg-white shadow-sm", item.color)}>
                              <item.icon size={16} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">{item.label}</p>
                              <p className="text-[10px] text-slate-500 font-medium">{item.expiry}</p>
                            </div>
                          </div>
                          <span className={cn("text-[9px] font-bold px-2 py-1 rounded-lg", item.bg, item.color, "ring-1 ring-current/20")}>
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {activeTab === 'tracking' && (
            <div className="space-y-6">
              {/* Stats Bar */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {[
                  { label: 'CURRENT SPEED', value: vehicle.speed, unit: 'KM/H', icon: Gauge, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { label: "TODAY'S DISTANCE", value: '0', unit: 'KM', icon: MapPin, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: 'DRIVING TIME', value: '3h 24m', unit: '', icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50' },
                  { label: 'ACTIVE ALERTS', value: '0', unit: '', icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white border border-slate-200 rounded-xl p-3 sm:p-4 flex items-center gap-3 sm:gap-4 shadow-sm">
                    <div className={cn("w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0", stat.bg, stat.color)}>
                      <stat.icon size={20} className="sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg sm:text-2xl font-display font-bold text-slate-900">{stat.value}</span>
                        <span className="text-[10px] font-bold text-slate-400">{stat.unit}</span>
                      </div>
                      <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Controls Header */}
              <div className="flex items-center justify-between bg-white px-4 py-3 border border-slate-200 rounded-xl shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Auto-refresh: 15s</span>
                </div>
                <button className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20">
                  <RefreshCw size={14} />
                  <span>Refresh Now</span>
                </button>
              </div>

              {/* Map Area */}
              <div className="relative h-[500px] sm:h-[600px] bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden shadow-inner">
                {/* Mock Map Background */}
                <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/tracking-map/1200/800')] bg-cover bg-center opacity-80" />
                
                {/* Live Indicator */}
                <div className="absolute top-4 left-4 z-10">
                  <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-200 shadow-lg flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Live Tracking Active</span>
                  </div>
                </div>

                {/* Vehicle Marker */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-brand-500/20 rounded-full animate-ping" />
                    <div className="relative w-12 h-12 bg-white rounded-full shadow-2xl border-2 border-brand-600 flex items-center justify-center text-brand-600">
                      <Truck size={24} />
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white shadow-sm" />
                    </div>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-xl whitespace-nowrap">
                      {vehicle.plate} • {vehicle.speed} km/h
                    </div>
                  </div>
                </div>

                {/* Map Controls Overlay */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-10">
                  {[
                    { icon: Shield, label: 'Layers' },
                    { icon: Maximize2, label: 'Fullscreen' },
                    { icon: MapPin, label: 'Center' },
                  ].map((ctrl, i) => (
                    <button key={i} className="w-10 h-10 bg-transparent sm:bg-white rounded-xl border-none sm:border sm:border-slate-200 sm:shadow-lg flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-all">
                      <ctrl.icon size={20} />
                    </button>
                  ))}
                  <div className="flex flex-col bg-transparent sm:bg-white rounded-xl border-none sm:border sm:border-slate-200 sm:shadow-lg overflow-hidden mt-2">
                    <button className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-50 border-none sm:border-b sm:border-slate-100">+</button>
                    <button className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-50">-</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'routes' && (
            <div className="space-y-6">
              {/* Filter Bar */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
                <div className="flex flex-col lg:flex-row items-end gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 w-full">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Calendar size={12} /> From Date & Time
                      </label>
                      <input 
                        type="datetime-local" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                        defaultValue="2026-04-04T05:45"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Calendar size={12} /> To Date & Time
                      </label>
                      <input 
                        type="datetime-local" 
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                        defaultValue="2026-04-04T11:45"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-3 w-full lg:w-auto">
                    <div className="flex-1 lg:flex-none px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Duration</p>
                      <p className="text-sm font-bold text-slate-900">6h 0m</p>
                    </div>
                    <button className="flex-1 lg:flex-none px-8 py-2.5 bg-transparent lg:bg-brand-600 text-brand-600 lg:text-white font-bold rounded-xl hover:bg-slate-50 lg:hover:bg-brand-700 transition-all lg:shadow-lg lg:shadow-brand-500/20">
                      Fetch Route
                    </button>
                  </div>
                </div>
              </div>

              {/* Map Area */}
              <div className="relative h-[500px] sm:h-[600px] bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden shadow-inner">
                <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/route-map/1200/800')] bg-cover bg-center opacity-80" />
                
                {/* Map Controls */}
                <div className="absolute top-4 left-4 flex bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden z-10">
                  <button className="px-4 py-2 text-xs font-bold bg-brand-600 text-white">Street</button>
                  <button className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50">Satellite</button>
                </div>

                <div className="absolute right-4 top-4 flex flex-col gap-2 z-10">
                  <button className="w-10 h-10 bg-white rounded-xl border border-slate-200 shadow-lg flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-all">
                    <Maximize2 size={20} />
                  </button>
                  <div className="flex flex-col bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden">
                    <button className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-50 border-b border-slate-100">+</button>
                    <button className="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-50">-</button>
                  </div>
                </div>

                {/* Playback Controls Overlay (Optional but nice) */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200 shadow-2xl p-4 z-10">
                  <div className="flex items-center gap-4">
                    <button className="w-10 h-10 bg-brand-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-brand-500/20">
                      <Activity size={20} />
                    </button>
                    <div className="flex-1 space-y-2">
                      <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full w-1/3 bg-brand-500 rounded-full" />
                      </div>
                      <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        <span>05:45 AM</span>
                        <span>08:15 AM</span>
                        <span>11:45 AM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'alerts' && (
            <div className="space-y-6">
              {/* Stats Bar */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {[
                  { label: 'CRITICAL ALERTS', value: '0', icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
                  { label: 'WARNING ALERTS', value: '0', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
                  { label: 'INFORMATIONAL', value: '0', icon: Info, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { label: "TODAY'S ALERTS", value: '0', icon: Bell, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white border border-slate-200 rounded-xl p-3 sm:p-4 flex items-center gap-3 sm:gap-4 shadow-sm">
                    <div className={cn("w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0", stat.bg, stat.color)}>
                      <stat.icon size={20} className="sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <span className="text-lg sm:text-2xl font-display font-bold text-slate-900">{stat.value}</span>
                      <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Filter Bar */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex-1 min-w-[200px]">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Severity</label>
                    <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none">
                      <option>All Severities</option>
                    </select>
                  </div>
                  <div className="flex-1 min-w-[200px]">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Type</label>
                    <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none">
                      <option>All Types</option>
                    </select>
                  </div>
                  <div className="flex-1 min-w-[200px]">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 block">Status</label>
                    <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none">
                      <option>All Statuses</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2 pt-5">
                    <button className="px-6 py-2 bg-transparent sm:bg-brand-600 text-brand-600 sm:text-white text-sm font-bold rounded-xl hover:bg-slate-50 sm:hover:bg-brand-700 transition-all">Apply</button>
                    <button className="px-6 py-2 bg-transparent sm:bg-slate-100 text-slate-600 text-sm font-bold rounded-xl hover:bg-slate-200 transition-all">Clear</button>
                  </div>
                </div>
              </div>

              {/* Incidents List */}
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Recent Incidents</h3>
                    <p className="text-[10px] text-slate-500 font-medium mt-0.5">Showing 0 of 0 incidents - {vehicle.plate} Only</p>
                  </div>
                  <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">
                    <RefreshCw size={14} />
                    <span>Refresh</span>
                  </button>
                </div>
                <div className="p-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300">
                    <History size={32} />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900">No incidents found</h4>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1">There are no recent incidents to display for this vehicle.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'stream' && (
            <div className="space-y-6">
              <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
                {/* Header/Toolbar */}
                <div className="p-4 bg-slate-900/50 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="px-3 py-1.5 bg-brand-600/20 text-brand-400 border border-brand-500/30 rounded-lg text-xs font-bold flex items-center gap-2">
                      <Truck size={14} />
                      {vehicle.plate}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Stream • {currentTime}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex bg-slate-800 rounded-xl p-1">
                      {['Front', 'Rear', 'Left', 'Right'].map((cam, i) => (
                        <button key={i} className={cn(
                          "px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all",
                          i === 0 ? "bg-brand-600 text-white" : "text-slate-400 hover:text-slate-200"
                        )}>
                          {cam}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 ml-2">
                      {[Activity, Search, Zap, Download, Maximize2].map((Icon, i) => (
                        <button key={i} className="w-9 h-9 bg-slate-800 text-slate-400 rounded-xl flex items-center justify-center hover:bg-slate-700 hover:text-white transition-all">
                          <Icon size={18} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Video Player Area */}
                <div className="relative aspect-video bg-slate-950 flex flex-col items-center justify-center text-center p-6">
                  <div className="absolute top-4 right-4">
                    <span className="px-2 py-1 bg-black/40 backdrop-blur-md text-[10px] font-bold text-slate-400 rounded border border-white/10 uppercase tracking-widest">Offline</span>
                  </div>
                  
                  <div className="space-y-6 max-w-md">
                    <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center text-slate-700 mx-auto border border-slate-800">
                      <Video size={40} />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-bold text-white">Camera Feed Unavailable</h3>
                      <p className="text-sm text-slate-500 mt-2">The live stream from this vehicle is currently offline or not configured. Check camera connections or contact support.</p>
                    </div>
                    <button className="px-8 py-3 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 transition-all shadow-xl shadow-brand-500/20 flex items-center gap-2 mx-auto">
                      <RefreshCw size={18} />
                      Retry Connection
                    </button>
                  </div>

                  {/* Quick Controls Overlay */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
                    <button className="w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-white/20 transition-all border border-white/10">
                      <Activity size={24} />
                    </button>
                    <button className="w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-white/20 transition-all border border-white/10">
                      <Zap size={24} />
                    </button>
                    <button className="w-12 h-12 bg-white/10 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-white/20 transition-all border border-white/10">
                      <Maximize2 size={24} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'behaviour' && (
            <div className="space-y-6">
              {/* Driver Profile Header */}
              <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-6 shadow-sm">
                <div className="flex items-center justify-between gap-3 sm:gap-4">
                  <div className="flex items-center gap-2.5 sm:gap-5 min-w-0">
                    <div className="w-10 h-10 sm:w-20 sm:h-20 bg-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-lg sm:text-3xl shadow-xl shadow-brand-500/20 shrink-0">
                      {vehicle.driver ? vehicle.driver.split(' ').map(n => n[0]).join('').toUpperCase() : 'BA'}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-2xl font-display font-bold text-slate-900 truncate leading-tight">{vehicle.driver || 'BAKARI MWACHINDI'}</h3>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 sm:mt-1">
                        <p className="text-[9px] sm:text-xs text-slate-500 font-medium">ID: <span className="text-slate-900 font-bold">102</span></p>
                        <div className="w-1 h-1 bg-slate-300 rounded-full" />
                        <p className="text-[9px] sm:text-xs text-slate-500 font-medium">5 yrs exp.</p>
                        <div className="w-1 h-1 bg-slate-300 rounded-full" />
                        <span className="inline-flex items-center gap-1 text-[8px] sm:text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded-full">
                          <CheckCircle2 size={8} className="sm:w-2.5 sm:h-2.5" />
                          LICENSED
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
                    <button className="w-8 h-8 sm:w-auto sm:px-6 sm:py-2.5 bg-transparent sm:bg-white border-none sm:border sm:border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2" title="Export">
                      <Download size={16} className="sm:w-[18px] sm:h-[18px]" />
                      <span className="hidden sm:inline">Export</span>
                    </button>
                    <button className="w-8 h-8 sm:w-auto sm:px-6 sm:py-2.5 bg-transparent sm:bg-brand-600 text-brand-600 sm:text-white font-bold rounded-xl hover:bg-slate-50 sm:hover:bg-brand-700 transition-all flex items-center justify-center gap-2" title="Full Report">
                      <FileText size={16} className="sm:w-[18px] sm:h-[18px]" />
                      <span className="hidden sm:inline">Full Report</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
                {/* Safety Score Card */}
                <div className="lg:col-span-3 bg-emerald-50/50 border border-emerald-100 rounded-3xl p-5 sm:p-8 flex flex-row sm:flex-col items-center justify-between sm:justify-center text-left sm:text-center relative overflow-hidden group gap-4">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-200/20 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-emerald-200/40 transition-all duration-700" />
                  
                  <div className="relative w-20 h-20 sm:w-40 sm:h-40 shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle className="text-emerald-100" strokeWidth="6" stroke="currentColor" fill="transparent" r="44" cx="50" cy="50" />
                      <circle className="text-emerald-500" strokeWidth="6" strokeDasharray="276.46" strokeDashoffset="0" strokeLinecap="round" stroke="currentColor" fill="transparent" r="44" cx="50" cy="50" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-xl sm:text-4xl font-display font-bold text-slate-900">100</span>
                      <span className="text-[7px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 sm:mt-1">out of 100</span>
                    </div>
                  </div>
                  
                  <div className="space-y-0.5 sm:space-y-2 flex-1 sm:flex-none">
                    <p className="text-[8px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Safety Score</p>
                    <h4 className="text-lg sm:text-3xl font-display font-bold text-slate-900">Excellent</h4>
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500 text-white text-[8px] sm:text-[10px] font-bold rounded-full mt-1 sm:mt-2">
                      <Activity size={10} className="sm:w-3 sm:h-3" />
                      +0 vs last week
                    </div>
                  </div>
                </div>

                {/* Weekly Stats */}
                <div className="lg:col-span-9 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {[
                    { label: 'TOTAL EVENTS', value: '0', sub: '0% from last week', icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'DISTANCE (KM)', value: '0', sub: '0% from last week', icon: MapPin, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'EVENTS PER 100KM', value: '0.00', sub: 'Below fleet avg', icon: Gauge, color: 'text-purple-600', bg: 'bg-purple-50' },
                    { label: 'AVG. DAILY DRIVE', value: '0.0h', sub: 'Within limits', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-5 shadow-sm hover:border-brand-200 transition-all group">
                      <div className="flex items-center justify-between mb-2 sm:mb-4">
                        <div className={cn("w-7 h-7 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center", stat.bg, stat.color)}>
                          <stat.icon size={14} className="sm:w-5 sm:h-5" />
                        </div>
                        <span className="text-[7px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-widest">This Week</span>
                      </div>
                      <div>
                        <p className="text-lg sm:text-2xl font-display font-bold text-slate-900 leading-none">{stat.value}</p>
                        <p className="text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-1 sm:mt-2">{stat.label}</p>
                        <p className={cn("text-[8px] sm:text-[9px] font-bold mt-1 sm:mt-2", stat.sub.includes('Below') || stat.sub.includes('Within') ? 'text-emerald-600' : 'text-slate-500')}>
                          {stat.sub}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Event Breakdown */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-display font-bold text-slate-900">Event Breakdown</h4>
                  <button className="text-xs font-bold text-brand-600 hover:underline flex items-center gap-1">
                    View all events <ChevronLeft size={14} className="rotate-180" />
                  </button>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {[
                    { label: 'Harsh Braking', value: '0', desc: 'Sudden deceleration', icon: Zap, color: 'text-rose-600', bg: 'bg-rose-50' },
                    { label: 'Harsh Acceleration', value: '0', desc: 'Sudden speed increases', icon: Gauge, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Speed Violations', value: '0', desc: 'Exceeded limits', icon: AlertCircle, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Sharp Cornering', value: '0', desc: 'Aggressive turns', icon: RotateCcw, color: 'text-purple-600', bg: 'bg-purple-50' },
                  ].map((event, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-5 shadow-sm">
                      <div className="flex items-center justify-between mb-2 sm:mb-4">
                        <div className={cn("w-7 h-7 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center", event.bg, event.color)}>
                          <event.icon size={14} className="sm:w-5 sm:h-5" />
                        </div>
                        <span className="text-lg sm:text-2xl font-display font-bold text-slate-900">{event.value}</span>
                      </div>
                      <h5 className="text-[11px] sm:text-sm font-bold text-slate-900">{event.label}</h5>
                      <p className="text-[8px] sm:text-[10px] text-slate-500 font-medium mt-0.5 sm:mt-1">{event.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-center py-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Shield size={12} />
                  Score calculated using ISO 39001 road traffic safety management standards
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
