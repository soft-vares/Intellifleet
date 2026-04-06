import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Eye, 
  RotateCcw, 
  Search, 
  X, 
  Circle, 
  Hexagon, 
  MousePointer2, 
  Plus, 
  Target, 
  Layers, 
  Maximize, 
  Info, 
  CheckCircle2, 
  Bell, 
  Mail, 
  MessageSquare,
  ChevronRight,
  MapPin,
  Trash2,
  Settings2,
  Layout,
  Pencil,
  LogOut,
  ArrowLeftRight,
  Activity,
  ShieldCheck
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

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

interface GeofenceEditViewProps {
  zone: Geofence;
  onBack: () => void;
  onView: () => void;
}

export function GeofenceEditView({ zone, onBack, onView }: GeofenceEditViewProps) {
  const [activeTab, setActiveTab] = useState<'map' | 'config'>('map');
  const [formData, setFormData] = useState({
    name: zone.name,
    description: zone.details,
    type: zone.type,
    radius: 500,
    color: '#ef4444',
    trigger: 'both',
    alertsEnabled: true,
    emailAlerts: true,
    smsAlerts: false
  });

  const colors = [
    { name: 'Red', value: '#ef4444' },
    { name: 'Orange', value: '#f97316' },
    { name: 'Amber', value: '#f59e0b' },
    { name: 'Emerald', value: '#10b981' },
    { name: 'Cyan', value: '#06b6d4' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Indigo', value: '#6366f1' },
    { name: 'Pink', value: '#ec4899' },
  ];

  const triggers = [
    { id: 'entry', label: 'Entry', icon: Target },
    { id: 'exit', label: 'Exit', icon: LogOut },
    { id: 'both', label: 'Both', icon: ArrowLeftRight },
  ];

  return (
    <div className="flex flex-col h-full bg-white overflow-hidden animate-in fade-in duration-500">
      {/* Top Header */}
      <div className="border-b border-slate-100 px-4 lg:px-6 py-3 flex items-center justify-between shrink-0 bg-transparent">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-sm lg:text-lg font-display font-bold text-slate-900 truncate max-w-[200px] lg:max-w-none">
            Update Geofence Zone: <span className="text-brand-600">{formData.name}</span>
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button 
            className="flex items-center gap-2 p-2 sm:px-4 sm:py-2 bg-brand-600 text-white rounded-xl text-xs font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/20"
            title="Update Zone"
          >
            <CheckCircle2 size={16} className="sm:w-3.5 sm:h-3.5" />
            <span className="hidden sm:inline">Update Zone</span>
          </button>
          <button 
            onClick={onView}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg text-xs font-bold transition-all"
          >
            <Eye size={14} />
            View Zone
          </button>
          <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg text-xs font-bold transition-all">
            <RotateCcw size={14} />
            Reset Form
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        
        {/* Left Side: Configuration Form (Desktop) / Tabs (Mobile) */}
        <div className={cn(
          "w-full lg:w-[320px] xl:w-[350px] bg-white border-r border-slate-100 flex flex-col h-full",
          activeTab === 'map' ? "hidden lg:flex" : "flex"
        )}>
          <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-transparent">
            <div className="flex items-center gap-2">
              <Settings2 size={16} className="text-brand-600" />
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Zone Configuration</h3>
            </div>
            <p className="text-[10px] text-slate-500 font-medium italic">Update your geofence zone properties</p>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar pb-24 lg:pb-6">
            {/* Basic Information */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-slate-900 mb-2">
                <Info size={16} className="text-brand-600" />
                <h4 className="text-xs font-bold uppercase tracking-widest">Basic Information</h4>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Zone Name <span className="text-rose-500">*</span></label>
                  </div>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                    <span className="text-[10px] text-slate-400 font-medium italic">Optional</span>
                  </div>
                  <textarea 
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Describe the purpose of this geofence zone..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium resize-none"
                  />
                </div>
              </div>
            </section>

            {/* Zone Shape */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-slate-900 mb-2">
                <Layout size={16} className="text-brand-600" />
                <h4 className="text-xs font-bold uppercase tracking-widest">Zone Shape</h4>
              </div>
              
              <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-blue-700">
                  <Info size={14} />
                  <span className="text-[11px] font-bold uppercase tracking-wider">How to Update</span>
                </div>
                <p className="text-[11px] text-blue-600 leading-relaxed font-medium">
                  Use the drawing controls on the <span className="font-bold">top-left of the map</span>:
                </p>
                <ul className="text-[10px] text-blue-600/80 space-y-1 ml-4 list-disc font-medium">
                  <li><span className="font-bold text-blue-700">Circle tool</span> - Click and drag to draw circles</li>
                  <li><span className="font-bold text-blue-700">Polygon tool</span> - Click points to create custom shapes</li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setFormData({...formData, type: 'circle'})}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-2",
                    formData.type === 'circle' 
                      ? "border-brand-600 bg-brand-50/50 text-brand-700 shadow-sm" 
                      : "border-slate-100 bg-white text-slate-500 hover:border-slate-200"
                  )}
                >
                  <Circle size={24} />
                  <span className="text-xs font-bold">Circle</span>
                  <span className="text-[8px] font-medium opacity-60">Radius-based zone</span>
                </button>
                <button 
                  onClick={() => setFormData({...formData, type: 'polygon'})}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-2",
                    formData.type === 'polygon' 
                      ? "border-brand-600 bg-brand-50/50 text-brand-700 shadow-sm" 
                      : "border-slate-100 bg-white text-slate-500 hover:border-slate-200"
                  )}
                >
                  <Hexagon size={24} />
                  <span className="text-xs font-bold">Polygon</span>
                  <span className="text-[8px] font-medium opacity-60">Custom boundary</span>
                </button>
              </div>

              {formData.type === 'circle' && (
                <div className="space-y-4 pt-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Radius (meters)</label>
                    <span className="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">{formData.radius.toFixed(2)}m</span>
                  </div>
                  <input 
                    type="range" 
                    min="100" 
                    max="5000" 
                    step="100"
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-600"
                    value={formData.radius}
                    onChange={(e) => setFormData({...formData, radius: parseInt(e.target.value)})}
                  />
                  <p className="text-[10px] text-slate-400 font-medium italic">Recommended: 100-5000 meters for most use cases</p>
                </div>
              )}
            </section>

            {/* Appearance */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-slate-900 mb-2">
                <Target size={16} className="text-brand-600" />
                <h4 className="text-xs font-bold uppercase tracking-widest">Appearance</h4>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Zone Color</label>
                <div className="flex flex-wrap gap-2.5">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setFormData({...formData, color: color.value})}
                      className={cn(
                        "w-7 h-7 rounded-lg transition-all ring-offset-2",
                        formData.color === color.value ? "ring-2 ring-slate-400 scale-110" : "hover:scale-110"
                      )}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Trigger Action */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-slate-900 mb-2">
                <Activity size={16} className="text-brand-600" />
                <h4 className="text-xs font-bold uppercase tracking-widest">Trigger Action</h4>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {triggers.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setFormData({...formData, trigger: t.id})}
                    className={cn(
                      "flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all gap-2",
                      formData.trigger === t.id 
                        ? "border-brand-600 bg-brand-50/50 text-brand-700 shadow-sm" 
                        : "border-slate-100 bg-white text-slate-500 hover:border-slate-200"
                    )}
                  >
                    <t.icon size={18} />
                    <span className="text-[10px] font-bold">{t.label}</span>
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-slate-400 font-medium italic text-center">Select when alerts should be triggered for this zone</p>
            </section>

            {/* Alert Configuration */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-slate-900 mb-2">
                <Bell size={16} className="text-brand-600" />
                <h4 className="text-xs font-bold uppercase tracking-widest">Alert Configuration</h4>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg text-brand-600 shadow-sm">
                      <Bell size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Enable Alerts</p>
                      <p className="text-[9px] text-slate-500 font-medium">Turn on notifications for this zone</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setFormData({...formData, alertsEnabled: !formData.alertsEnabled})}
                    className={cn(
                      "w-10 h-5 rounded-full transition-all relative",
                      formData.alertsEnabled ? "bg-brand-600" : "bg-slate-300"
                    )}
                  >
                    <div className={cn(
                      "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                      formData.alertsEnabled ? "right-1" : "left-1"
                    )} />
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg text-blue-600 shadow-sm">
                      <Mail size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Email Alerts</p>
                      <p className="text-[9px] text-slate-500 font-medium">Send email notifications</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setFormData({...formData, emailAlerts: !formData.emailAlerts})}
                    className={cn(
                      "w-10 h-5 rounded-full transition-all relative",
                      formData.emailAlerts ? "bg-emerald-500" : "bg-slate-300"
                    )}
                  >
                    <div className={cn(
                      "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                      formData.emailAlerts ? "right-1" : "left-1"
                    )} />
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg text-amber-600 shadow-sm">
                      <MessageSquare size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">SMS Alerts</p>
                      <p className="text-[9px] text-slate-500 font-medium">Send text message alerts</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setFormData({...formData, smsAlerts: !formData.smsAlerts})}
                    className={cn(
                      "w-10 h-5 rounded-full transition-all relative",
                      formData.smsAlerts ? "bg-amber-500" : "bg-slate-300"
                    )}
                  >
                    <div className={cn(
                      "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                      formData.smsAlerts ? "right-1" : "left-1"
                    )} />
                  </button>
                </div>
              </div>
            </section>

            {/* Guidelines */}
            <section className="bg-amber-50/50 border border-amber-100 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-2 text-amber-700">
                <ShieldCheck size={16} />
                <h4 className="text-[11px] font-bold uppercase tracking-wider">Geofence Zone Update Guidelines</h4>
              </div>
              <ul className="space-y-2">
                {[
                  'Update zone boundaries as needed on the map',
                  'Adjust zone actions and settings accordingly',
                  'Review alert configuration before saving',
                  'Test the updated zone with assigned vehicles'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-[10px] text-amber-800/80 font-medium">
                    <CheckCircle2 size={12} className="text-amber-600 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Right Side: Map View (Desktop) / Main View (Mobile) */}
        <div className={cn(
          "flex-1 relative bg-white min-h-[400px] lg:min-h-0",
          activeTab === 'config' ? "hidden lg:block" : "block"
        )}>
          {/* Map Content (Blank White) */}
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-white">
            {/* Drawing Layer Overlay */}
            <div className="absolute inset-0 pointer-events-none">
              {formData.type === 'circle' ? (
                <div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand-500 bg-brand-500/10 flex items-center justify-center"
                  style={{ width: `${formData.radius / 10}px`, height: `${formData.radius / 10}px` }}
                >
                  <div className="w-2 h-2 bg-brand-600 rounded-full shadow-lg" />
                </div>
              ) : (
                <svg className="absolute inset-0 w-full h-full">
                  <polygon 
                    points="400,300 600,250 700,450 500,550 350,450" 
                    className="fill-brand-500/10 stroke-brand-500 stroke-2"
                  />
                </svg>
              )}
            </div>
          </div>

          {/* Map Header Overlay: Search & Title */}
          <div className="absolute top-2 left-2 right-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pointer-events-none z-10">
            <div className="flex items-center gap-2 pointer-events-auto opacity-60 hover:opacity-100 transition-opacity duration-300">
              <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-slate-100 p-1 flex items-center gap-1">
                <div className="p-1 bg-brand-50 text-brand-600 rounded-md">
                  <MapPin size={12} />
                </div>
                <div className="px-1">
                  <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest leading-none">Location</p>
                  <p className="text-[9px] font-bold text-slate-900 leading-tight">Nairobi, Kenya</p>
                </div>
              </div>
            </div>

            <div className="w-full sm:w-[280px] bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border border-slate-100 p-1 flex items-center gap-2 pointer-events-auto opacity-60 hover:opacity-100 transition-opacity duration-300">
              <div className="pl-1.5 text-slate-400">
                <Search size={12} />
              </div>
              <input 
                type="text" 
                placeholder="Search location..."
                className="flex-1 bg-transparent border-none outline-none text-[10px] font-medium text-slate-900 placeholder:text-slate-400"
              />
              <button className="p-1 bg-brand-600 text-white rounded-md hover:bg-brand-700 transition-all">
                <ChevronRight size={12} />
              </button>
              <div className="h-4 w-px bg-slate-100 mx-0.5" />
              <button className="px-1.5 py-0.5 text-rose-600 hover:bg-rose-50 rounded-md text-[8px] font-bold uppercase tracking-wider transition-all">
                Clear
              </button>
            </div>
          </div>

          {/* Left Map Controls (Drawing Tools) */}
          <div className="absolute top-24 sm:top-14 left-2 flex flex-col gap-2 group pointer-events-auto opacity-40 hover:opacity-100 transition-opacity duration-300 z-10">
            <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-md border border-slate-100 overflow-hidden flex flex-col w-8">
              <button className="p-2 text-slate-500 hover:bg-slate-50 border-b border-slate-50 transition-all" title="Zoom In">
                <Plus size={14} />
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-50 border-b border-slate-50 transition-all" title="Zoom Out">
                <div className="w-2.5 h-0.5 bg-slate-500 rounded-full mx-auto" />
              </button>
              <div className="h-px bg-slate-100" />
              <button className={cn(
                "p-2 transition-all border-b border-slate-50",
                formData.type === 'circle' ? "bg-brand-50 text-brand-600" : "text-slate-500 hover:bg-slate-50"
              )} title="Circle Tool">
                <Circle size={14} />
              </button>
              <button className={cn(
                "p-2 transition-all border-b border-slate-50",
                formData.type === 'polygon' ? "bg-brand-50 text-brand-600" : "text-slate-500 hover:bg-slate-50"
              )} title="Polygon Tool">
                <Hexagon size={14} />
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-50 border-b border-slate-50 transition-all" title="Edit Shape">
                <MousePointer2 size={14} />
              </button>
              <button className="p-2 text-rose-500 hover:bg-rose-50 transition-all" title="Delete Shape">
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {/* Right Map Controls */}
          <div className="absolute top-24 sm:top-14 right-2 flex flex-col gap-2 pointer-events-auto opacity-40 hover:opacity-100 transition-opacity duration-300 z-10">
            <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-md border border-slate-100 overflow-hidden flex flex-col w-8">
              <button className="p-2 text-slate-500 hover:bg-slate-50 border-b border-slate-50 transition-all" title="Zoom In">
                <Plus size={14} />
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-50 border-b border-slate-50 transition-all" title="Zoom Out">
                <div className="w-2.5 h-0.5 bg-slate-500 rounded-full mx-auto" />
              </button>
              <div className="h-px bg-slate-100" />
              <button className="p-2 text-slate-500 hover:bg-slate-50 border-b border-slate-50 transition-all" title="Locate">
                <Target size={14} />
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-50 border-b border-slate-50 transition-all" title="Layers">
                <Layers size={14} />
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-50 transition-all" title="Full Screen">
                <Maximize size={14} />
              </button>
            </div>
          </div>

          {/* Bottom Map Info */}
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between pointer-events-none z-10">
            <div className="bg-white/80 backdrop-blur-sm border border-slate-100 rounded-lg p-1.5 shadow-sm flex items-center gap-3 pointer-events-auto opacity-60 hover:opacity-100 transition-opacity duration-300">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full border border-brand-500 bg-brand-500/20" />
                  <span className="text-[8px] font-bold text-slate-600 uppercase tracking-wider">Active</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full border border-slate-300 bg-slate-100" />
                  <span className="text-[8px] font-bold text-slate-600 uppercase tracking-wider">Ref</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Floating Action Bar */}
      <div className="lg:hidden fixed bottom-24 right-6 flex flex-col items-center gap-3 z-[60]">
        <AnimatePresence mode="wait">
          {activeTab === 'map' ? (
            <motion.button 
              key="config-btn"
              initial={{ scale: 0.8, opacity: 0, rotate: -45 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.8, opacity: 0, rotate: 45 }}
              onClick={() => setActiveTab('config')}
              className="w-14 h-14 bg-white border border-slate-200 text-brand-600 rounded-full shadow-2xl flex items-center justify-center active:scale-95 transition-all"
              title="Zone Configuration"
            >
              <Settings2 size={24} />
            </motion.button>
          ) : (
            <motion.button 
              key="map-btn"
              initial={{ scale: 0.8, opacity: 0, rotate: -45 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.8, opacity: 0, rotate: 45 }}
              onClick={() => setActiveTab('map')}
              className="w-14 h-14 bg-white border border-slate-200 text-brand-600 rounded-full shadow-2xl flex items-center justify-center active:scale-95 transition-all"
              title="View on Map"
            >
              <MapPin size={24} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
