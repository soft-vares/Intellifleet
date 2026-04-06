import React, { useState } from 'react';
import { Search, Filter, ChevronRight, Clock, MapPin, Navigation, User } from 'lucide-react';
import { Vehicle, VehicleStatus } from '../types';
import { cn } from '../lib/utils';

const TABS: { id: VehicleStatus | 'all', label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'moving', label: 'Moving' },
  { id: 'idle', label: 'Idle' },
  { id: 'offline', label: 'Offline' },
];

export function FleetList({ 
  vehicles, 
  onSelect, 
  selectedId,
  compact = false 
}: { 
  vehicles: Vehicle[], 
  onSelect?: (id: string) => void,
  selectedId?: string,
  compact?: boolean
}) {
  const [activeTab, setActiveTab] = useState<VehicleStatus | 'all'>('all');
  const [search, setSearch] = useState('');

  const filtered = vehicles.filter(v => {
    const matchesTab = activeTab === 'all' || v.status === activeTab;
    const matchesSearch = v.plate.toLowerCase().includes(search.toLowerCase()) || 
                          v.driver.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className={cn(
      "flex flex-col h-full overflow-hidden",
      !compact && "card-minimal"
    )}>
      <div className={cn(
        "p-4 border-b border-slate-50 bg-white",
        !compact && "lg:p-6"
      )}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-base lg:text-lg text-slate-900">Fleet Overview</h3>
          <span className="px-2 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-500 uppercase">
            {filtered.length} vehicles
          </span>
        </div>

        <div className="bg-slate-100/80 p-1 rounded-xl flex gap-1 mb-4 overflow-x-auto no-scrollbar">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex-1 py-2 rounded-lg text-[12px] font-bold transition-all whitespace-nowrap",
                activeTab === tab.id 
                  ? "bg-white text-blue-600 shadow-sm" 
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search vehicles, drivers..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-slate-100/50 border-none focus:bg-slate-100/80 rounded-xl text-[14px] outline-none transition-all placeholder:text-slate-400 font-medium text-slate-900"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {filtered.map((vehicle) => (
          <button
            key={vehicle.id}
            onClick={() => onSelect?.(vehicle.id)}
            className={cn(
              "w-full p-4 flex items-start gap-3 border-b border-slate-50 transition-all text-left group relative",
              selectedId === vehicle.id ? "bg-brand-50" : "hover:bg-slate-50"
            )}
          >
            {selectedId === vehicle.id && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-600 rounded-r-full" />
            )}
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={cn(
                    "w-2.5 h-2.5 rounded-full shrink-0",
                    vehicle.status === 'moving' ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" :
                    vehicle.status === 'idle' ? "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]" : "bg-slate-300"
                  )} />
                  <h4 className={cn(
                    "font-bold text-base truncate tracking-tight",
                    selectedId === vehicle.id ? "text-brand-700" : "text-slate-900"
                  )}>{vehicle.plate}</h4>
                </div>
                <div className="px-3 py-1 bg-slate-50 rounded-full">
                  <span className="text-[11px] font-bold text-slate-500">{vehicle.speed} km/h</span>
                </div>
              </div>
              
              <div className="space-y-2 pl-4.5">
                <div className="flex items-center gap-2.5 text-slate-500">
                  <User size={14} className="text-slate-300" />
                  <p className="text-sm font-medium truncate">{vehicle.driver}</p>
                </div>
                <div className="flex items-center gap-2.5 text-slate-500">
                  <MapPin size={14} className="text-slate-300" />
                  <p className="text-sm font-medium truncate">{vehicle.location}</p>
                </div>
                <div className="flex items-center gap-2.5 text-slate-500">
                  <Clock size={14} className="text-slate-300" />
                  <p className="text-sm font-medium truncate">Just now</p>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
