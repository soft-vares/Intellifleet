import React, { useState } from 'react';
import { 
  MapPin, 
  Plus, 
  Download, 
  Upload, 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  Pencil, 
  Pause, 
  Bell, 
  Trash2,
  Circle,
  Hexagon,
  Activity,
  AlertCircle,
  CheckCircle2,
  Clock,
  X,
  Truck,
  ShieldCheck,
  Layers,
  Navigation,
  User,
  Maximize,
  LogOut,
  Calendar,
  Target,
  List,
  ArrowLeftRight,
  BoxSelect
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { GeofenceDetailView } from './GeofenceDetailView';
import { GeofenceEditView } from './GeofenceEditView';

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

const MOCK_GEOFENCES: Geofence[] = [
  {
    id: '1',
    name: 'TestPolygonZone 2',
    type: 'polygon',
    status: 'active',
    details: 'Custom area',
    vehicleCount: 0,
    rule: 'Entry & Exit',
    violations: 3
  },
  {
    id: '2',
    name: 'Warehouse North',
    type: 'circle',
    status: 'active',
    details: '1000.00m radius',
    vehicleCount: 12,
    rule: 'Entry Only',
    violations: 0
  },
  {
    id: '3',
    name: 'Main Depot',
    type: 'polygon',
    status: 'active',
    details: 'Custom area',
    vehicleCount: 8,
    rule: 'Entry & Exit',
    violations: 1
  },
  {
    id: '4',
    name: 'Restricted Area A',
    type: 'polygon',
    status: 'inactive',
    details: 'Custom area',
    vehicleCount: 0,
    rule: 'Exit Only',
    violations: 5
  }
];

export function GeofencingPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isDetailViewOpen, setIsDetailViewOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [viewingZoneId, setViewingZoneId] = useState<string | null>(null);
  const [editingZoneId, setEditingZoneId] = useState<string | null>(null);
  const [newZone, setNewZone] = useState({
    name: '',
    type: 'Circle',
    color: '#10b981',
    radius: 500,
    description: ''
  });

  const [isZonesPopupOpen, setIsZonesPopupOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState<'stats' | 'map'>('map');

  const stats = [
    { label: 'Zones', value: '9', icon: MapPin, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active', value: '9', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Inactive', value: '0', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Circle', value: '4', icon: Circle, color: 'text-slate-600', bg: 'bg-slate-50' },
    { label: 'Polygon', value: '5', icon: Hexagon, color: 'text-slate-600', bg: 'bg-slate-50' },
    { label: 'Violations', value: '0', icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  const filters = ['All', 'Active', 'Inactive', 'Circle', 'Polygon'];

  if (isDetailViewOpen && viewingZoneId) {
    const zone = MOCK_GEOFENCES.find(z => z.id === viewingZoneId);
    if (zone) {
      return (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="flex-1 min-h-0"
        >
          <GeofenceDetailView 
            zone={zone} 
            onBack={() => {
              setIsDetailViewOpen(false);
              setViewingZoneId(null);
            }}
          />
        </motion.div>
      );
    }
  }

  if (isEditing && editingZoneId) {
    const zone = MOCK_GEOFENCES.find(z => z.id === editingZoneId);
    if (zone) {
      return (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="flex-1 min-h-0"
        >
          <GeofenceEditView 
            zone={zone} 
            onBack={() => {
              setIsEditing(false);
              setEditingZoneId(null);
            }}
            onView={() => {
              setIsEditing(false);
              setViewingZoneId(editingZoneId);
              setIsDetailViewOpen(true);
              setEditingZoneId(null);
            }}
          />
        </motion.div>
      );
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-120px)] lg:h-[calc(100vh-140px)] space-y-4 lg:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex flex-row items-center justify-between gap-2">
        <div>
          <h2 className="text-lg sm:text-xl lg:text-3xl font-display font-bold text-slate-900 leading-tight">Geofence Management</h2>
          <p className="text-[11px] sm:text-xs lg:text-sm text-slate-500 font-medium mt-1">Manage and monitor your virtual boundaries</p>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button 
            onClick={() => setIsCreating(true)}
            className="flex items-center justify-center gap-2 w-10 h-10 sm:w-auto sm:px-6 sm:py-2.5 bg-blue-600 sm:bg-brand-600 text-white sm:text-white rounded-full sm:rounded-xl text-xs font-bold hover:bg-blue-700 sm:hover:bg-brand-700 transition-all sm:shadow-lg sm:shadow-brand-500/20"
            title="Create New Zone"
          >
            <Plus size={18} className="sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Create New Zone</span>
          </button>
          <button className="w-10 h-10 flex items-center justify-center bg-emerald-600 sm:bg-white border-none sm:border sm:border-slate-200 text-white sm:text-slate-600 rounded-full sm:rounded-xl hover:bg-emerald-700 sm:hover:bg-slate-50 transition-all sm:shadow-sm" title="Export">
            <Download size={18} />
          </button>
          <button className="w-10 h-10 flex items-center justify-center bg-slate-100 sm:bg-white border-none sm:border sm:border-slate-200 text-slate-600 rounded-full sm:rounded-xl hover:bg-slate-200 sm:hover:bg-slate-50 transition-all sm:shadow-sm" title="Upload">
            <Upload size={18} />
          </button>
        </div>
      </div>

      {/* Mobile Tabs Switcher */}
      <div className="lg:hidden flex p-1 bg-slate-100/80 rounded-2xl border border-slate-200/50">
        <button 
          onClick={() => setMobileTab('stats')}
          className={cn(
            "flex-1 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all",
            mobileTab === 'stats' 
              ? "bg-white text-brand-600 shadow-sm ring-1 ring-slate-200/50" 
              : "text-slate-500 hover:text-slate-700"
          )}
        >
          Stats Overview
        </button>
        <button 
          onClick={() => setMobileTab('map')}
          className={cn(
            "flex-1 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all",
            mobileTab === 'map' 
              ? "bg-white text-brand-600 shadow-sm ring-1 ring-slate-200/50" 
              : "text-slate-500 hover:text-slate-700"
          )}
        >
          Geofence Map
        </button>
      </div>

      {/* Stats Grid - Hidden on mobile map tab */}
      <div className={cn(
        "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4 animate-in fade-in duration-500",
        mobileTab === 'stats' ? "grid" : "hidden lg:grid"
      )}>
        {stats.map((stat, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-all">
            <div className={cn("p-2 rounded-xl shrink-0", stat.bg, stat.color)}>
              <stat.icon size={18} />
            </div>
            <div>
              <p className="text-lg font-display font-bold text-slate-900 leading-none">{stat.value}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Split View - Hidden on mobile stats tab */}
      <div className={cn(
        "flex-1 min-h-0 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col lg:flex-row relative animate-in fade-in duration-500",
        mobileTab === 'map' ? "flex" : "hidden lg:flex"
      )}>
        {/* Left Side: Zone List or Create Form (Hidden on mobile, shown in popup) */}
        <div className="hidden lg:flex w-full lg:w-[400px] xl:w-[450px] border-r border-slate-100 flex-col h-full bg-slate-50/30">
          {isCreating ? (
            <div className="flex-1 flex flex-col h-full bg-white animate-in slide-in-from-left-4 duration-300">
              <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-display font-bold text-slate-900">Create New Zone</h3>
                  <button 
                    onClick={() => setIsCreating(false)}
                    className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
                  >
                    <X size={20} />
                  </button>
                </div>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  Define a virtual boundary on the map to monitor vehicle activity and receive alerts.
                </p>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
                {/* Zone Type Selection */}
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Zone Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => setNewZone({...newZone, type: 'Circle'})}
                      className={cn(
                        "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-2",
                        newZone.type === 'Circle' 
                          ? "border-brand-600 bg-brand-50/50 text-brand-700 shadow-sm" 
                          : "border-slate-100 bg-white text-slate-500 hover:border-slate-200"
                      )}
                    >
                      <Circle size={24} />
                      <span className="text-xs font-bold">Circle</span>
                    </button>
                    <button 
                      onClick={() => setNewZone({...newZone, type: 'Polygon'})}
                      className={cn(
                        "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-2",
                        newZone.type === 'Polygon' 
                          ? "border-brand-600 bg-brand-50/50 text-brand-700 shadow-sm" 
                          : "border-slate-100 bg-white text-slate-500 hover:border-slate-200"
                      )}
                    >
                      <Hexagon size={24} />
                      <span className="text-xs font-bold">Polygon</span>
                    </button>
                  </div>
                </div>

                {/* Zone Name */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Zone Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Main Warehouse"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/5 rounded-xl text-sm outline-none transition-all font-medium"
                    value={newZone.name}
                    onChange={(e) => setNewZone({...newZone, name: e.target.value})}
                  />
                </div>

                {/* Circle Radius (only for Circle) */}
                {newZone.type === 'Circle' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Radius (meters)</label>
                      <span className="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">{newZone.radius}m</span>
                    </div>
                    <input 
                      type="range" 
                      min="100" 
                      max="5000" 
                      step="100"
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-600"
                      value={newZone.radius}
                      onChange={(e) => setNewZone({...newZone, radius: parseInt(e.target.value)})}
                    />
                    <div className="flex justify-between text-[10px] font-bold text-slate-400">
                      <span>100m</span>
                      <span>5000m</span>
                    </div>
                  </div>
                )}

                {/* Zone Color */}
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Theme Color</label>
                  <div className="flex flex-wrap gap-3">
                    {['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'].map((color) => (
                      <button
                        key={color}
                        onClick={() => setNewZone({...newZone, color})}
                        className={cn(
                          "w-8 h-8 rounded-full transition-all ring-offset-2",
                          newZone.color === color ? "ring-2 ring-slate-400 scale-110" : "hover:scale-110"
                        )}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description (Optional)</label>
                  <textarea 
                    placeholder="Add notes about this zone..."
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:bg-white focus:border-brand-500 focus:ring-4 focus:ring-brand-500/5 rounded-xl text-sm outline-none transition-all font-medium resize-none"
                    value={newZone.description}
                    onChange={(e) => setNewZone({...newZone, description: e.target.value})}
                  />
                </div>
              </div>

              <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex gap-3">
                <button 
                  onClick={() => setIsCreating(false)}
                  className="flex-1 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all shadow-sm"
                >
                  Cancel
                </button>
                <button 
                  className="flex-1 py-3 bg-brand-600 text-white rounded-xl text-sm font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/20"
                >
                  Save Zone
                </button>
              </div>
            </div>
          ) : (
            <ZoneListContent 
              filters={filters}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedZoneId={selectedZoneId}
              setSelectedZoneId={setSelectedZoneId}
              setViewingZoneId={setViewingZoneId}
              setIsDetailViewOpen={setIsDetailViewOpen}
              setIsEditing={setIsEditing}
              setEditingZoneId={setEditingZoneId}
            />
          )}
        </div>

        {/* Mobile Zones Popup */}
        <AnimatePresence>
          {isZonesPopupOpen && (
            <motion.div 
              initial={{ opacity: 0, y: '100%' }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: '100%' }}
              className="fixed inset-0 z-50 bg-white flex flex-col lg:hidden"
            >
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white">
                <h3 className="font-display font-bold text-slate-900">Geofence Zones</h3>
                <button 
                  onClick={() => setIsZonesPopupOpen(false)} 
                  className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="flex-1 overflow-hidden">
                <ZoneListContent 
                  filters={filters}
                  activeFilter={activeFilter}
                  setActiveFilter={setActiveFilter}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  selectedZoneId={selectedZoneId}
                  setSelectedZoneId={(id) => {
                    setSelectedZoneId(id);
                    setIsZonesPopupOpen(false);
                  }}
                  setViewingZoneId={setViewingZoneId}
                  setIsDetailViewOpen={setIsDetailViewOpen}
                  setIsEditing={setIsEditing}
                  setEditingZoneId={setEditingZoneId}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right Side: Map View */}
        <div className="flex-1 relative bg-[#f0f4f8] min-h-[600px] lg:min-h-0">
          {/* Map Overlay Grid - Dot Grid Style from Image */}
          <div className="absolute inset-0 opacity-[0.1] bg-[radial-gradient(#475569_1px,transparent_1px)] [background-size:40px_40px]" />

          {/* Map Pins - Styled like Image */}
          <div className="absolute top-[15%] left-[25%]">
            <div className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <MapPin size={20} className="text-slate-600 fill-slate-600/10" />
            </div>
          </div>
          <div className="absolute top-[45%] left-[55%]">
            <div className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <MapPin size={20} className="text-slate-600 fill-slate-600/10" />
            </div>
          </div>
          <div className="absolute top-[65%] left-[35%]">
            <div className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <MapPin size={20} className="text-slate-600 fill-slate-600/10" />
            </div>
          </div>

          {/* Map Controls - Vertical Bar from Image */}
          <div className="absolute top-6 right-6 flex flex-col gap-4">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col w-10">
              <button className="p-2.5 text-slate-500 hover:bg-slate-50 border-b border-slate-50 transition-all" title="Zoom In">
                <Plus size={16} />
              </button>
              <button className="p-2.5 text-slate-500 hover:bg-slate-50 border-b border-slate-50 transition-all" title="Zoom Out">
                <div className="w-3 h-0.5 bg-slate-500 rounded-full mx-auto" />
              </button>
              <button className="p-2.5 text-slate-500 hover:bg-slate-50 border-b border-slate-50 transition-all" title="Locate">
                <Target size={16} />
              </button>
              <button className="p-2.5 text-slate-500 hover:bg-slate-50 border-b border-slate-50 transition-all" title="Layers">
                <Layers size={16} />
              </button>
              <button className="p-2.5 text-slate-500 hover:bg-slate-50 transition-all" title="Full Screen">
                <Maximize size={16} />
              </button>
            </div>
          </div>

          {/* Floating Zones Button - Mobile Only */}
          <div className="lg:hidden fixed bottom-20 right-6 flex flex-col items-center gap-2 z-50">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsZonesPopupOpen(true)}
              className="w-14 h-14 bg-brand-600 text-white rounded-full shadow-xl flex items-center justify-center"
            >
              <List size={24} />
            </motion.button>
            <div className="bg-white px-3 py-1 rounded-full shadow-md border border-slate-100">
              <span className="text-[9px] font-black text-slate-900 uppercase tracking-wider">Zones</span>
            </div>
          </div>

          {/* Legend / Info Overlay - Refined */}
          <div className="absolute bottom-10 left-10 hidden lg:block">
            <div className="bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl p-4 shadow-xl flex items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full border-2 border-blue-500 bg-blue-500/20" />
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Circle</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm border-2 border-purple-500 bg-purple-500/20" />
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Polygon</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sample Geofence Visuals on Map */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Circle Zone */}
            <div className="absolute top-[40%] left-[30%] w-32 h-32 rounded-full border-2 border-blue-500 bg-blue-500/20 flex items-center justify-center">
              <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg border border-blue-200 shadow-sm text-[8px] font-bold text-blue-700">
                Test Circle
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Compliance Info */}
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest pb-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={12} className="text-emerald-500" />
          ISO 31000 Risk Management
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 size={12} className="text-emerald-500" />
          ISO 39001 Road Traffic Safety
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 size={12} className="text-emerald-500" />
          GDPR Compliant Location Data
        </div>
        <div className="flex items-center gap-2">
          <Clock size={12} className="text-slate-300" />
          Last updated: Mar 30, 2026 1:36 AM
        </div>
      </div>
    </div>
  );
}

interface ZoneListProps {
  filters: string[];
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedZoneId: string | null;
  setSelectedZoneId: (id: string) => void;
  setViewingZoneId: (id: string | null) => void;
  setIsDetailViewOpen: (open: boolean) => void;
  setIsEditing: (editing: boolean) => void;
  setEditingZoneId: (id: string | null) => void;
}

function ZoneListContent({ 
  filters, 
  activeFilter, 
  setActiveFilter, 
  searchQuery, 
  setSearchQuery, 
  selectedZoneId, 
  setSelectedZoneId,
  setViewingZoneId,
  setIsDetailViewOpen,
  setIsEditing,
  setEditingZoneId
}: ZoneListProps) {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 space-y-4 border-b border-slate-50 bg-white">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-base lg:text-lg text-slate-900">Geofence Zones</h3>
          <span className="px-2 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-500 uppercase">
            {MOCK_GEOFENCES.length} zones
          </span>
        </div>

        {/* Tabs */}
        <div className="bg-slate-100/80 p-1 rounded-xl flex gap-1">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "flex-1 py-2 rounded-lg text-[13px] font-bold transition-all whitespace-nowrap",
                activeFilter === filter 
                  ? "bg-white text-blue-600 shadow-sm" 
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search vehicles, drivers..." 
            className="w-full pl-11 pr-4 py-3 bg-slate-100/50 border-none focus:bg-slate-100/80 rounded-xl text-[14px] outline-none transition-all placeholder:text-slate-400 font-medium text-slate-900"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Zone Cards List */}
      <div className="flex-1 overflow-y-auto no-scrollbar bg-slate-50/50 p-2 space-y-2">
        {MOCK_GEOFENCES.map((zone) => (
          <div 
            key={zone.id}
            onClick={() => setSelectedZoneId(zone.id)}
            className={cn(
              "bg-white rounded-lg p-3 transition-all cursor-pointer group relative border-l-4",
              zone.status === 'active' ? "border-l-emerald-500" : "border-l-amber-500",
              selectedZoneId === zone.id 
                ? "bg-blue-50/80" 
                : "hover:bg-slate-50/80"
            )}
          >
            <div className="space-y-2.5">
              {/* Header - Title, Status and Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                  <h4 className="text-[15px] font-bold text-slate-900 truncate tracking-tight">
                    {zone.name}
                  </h4>
                  <div className={cn(
                    "px-1.5 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider shrink-0",
                    zone.status === 'active' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                  )}>
                    {zone.status === 'active' ? 'Active' : 'Inactive'}
                  </div>
                </div>
                
                {/* Actions - Top Right (Always Visible) */}
                <div className="flex items-center gap-0.5">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setViewingZoneId(zone.id);
                      setIsDetailViewOpen(true);
                    }}
                    className="p-1.5 text-slate-400 hover:text-blue-600 transition-all active:scale-95" 
                    title="View"
                  >
                    <Eye size={14} />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingZoneId(zone.id);
                      setIsEditing(true);
                    }}
                    className="p-1.5 text-slate-400 hover:text-blue-600 transition-all active:scale-95" 
                    title="Edit"
                  >
                    <Pencil size={14} />
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-blue-600 transition-all active:scale-95" title="Pause">
                    <Pause size={14} />
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-rose-600 transition-all active:scale-95" title="Delete">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {/* Details - 2x2 Grid Layout */}
              <div className="grid grid-cols-2 gap-y-2 gap-x-3">
                <div className="flex items-center gap-2 text-slate-500">
                  <BoxSelect size={14} className="shrink-0 text-slate-400" />
                  <span className="text-[12px] font-medium text-slate-600 truncate">
                    {zone.type === 'circle' ? "1000m radius" : "Polygon"}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                  <Truck size={14} className="shrink-0 text-slate-400" />
                  <span className="text-[12px] font-medium text-slate-600 truncate">{zone.vehicleCount} vehicles</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                  <ArrowLeftRight size={14} className="shrink-0 text-slate-400" />
                  <span className="text-[12px] font-medium text-slate-600 truncate">{zone.rule}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                  <Calendar size={14} className="shrink-0 text-slate-400" />
                  <span className="text-[12px] font-medium text-slate-600 truncate">{zone.violations} violations</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
