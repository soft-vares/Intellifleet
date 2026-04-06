import React, { useState } from 'react';
import { Plus, Minus, Target, Layers, Maximize, MapPin, History, Info, List as ListIcon, X } from 'lucide-react';
import { Vehicle } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { FleetList } from './FleetList';

export function FleetMap({ 
  vehicles, 
  selectedId, 
  onSelect 
}: { 
  vehicles: Vehicle[], 
  selectedId: string | null,
  onSelect: (id: string | null) => void
}) {
  const [isListOpen, setIsListOpen] = useState(false);
  const selectedVehicle = vehicles.find(v => v.id === selectedId);

  // Calculate center of fleet for better map positioning
  const avgLat = vehicles.reduce((acc, v) => acc + v.lat, 0) / vehicles.length;
  const avgLng = vehicles.reduce((acc, v) => acc + v.lng, 0) / vehicles.length;

  return (
    <div className="relative w-full h-full bg-slate-100 overflow-hidden group">
      {/* Simulated Map Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
      </div>

      {/* Map Markers */}
      {vehicles.map((vehicle) => {
        // Map coordinates relative to the average center, scaled for visibility
        const left = 50 + (vehicle.lng - avgLng) * 1500;
        const top = 50 - (vehicle.lat - avgLat) * 1500;

        return (
          <button
            key={vehicle.id}
            onClick={() => onSelect(vehicle.id)}
            className={cn(
              "absolute transition-all duration-300 -translate-x-1/2 -translate-y-1/2 p-2 rounded-full shadow-lg",
              selectedId === vehicle.id ? "bg-brand-600 text-white scale-125 z-20" : "bg-white text-slate-600 hover:scale-110 z-10"
            )}
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            <MapPin size={18} />
          </button>
        );
      })}

      {/* Vehicle Popup Card (Matches Screenshot) */}
      <AnimatePresence>
        {selectedVehicle && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] lg:w-[320px] bg-white rounded-xl shadow-2xl border border-slate-100 p-5 z-30"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-display font-bold text-xl text-slate-900 tracking-tight">{selectedVehicle.plate}</h4>
                <div className="mt-1">
                  <span className={cn(
                    "px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest",
                    selectedVehicle.status === 'moving' ? "bg-emerald-50 text-emerald-700" :
                    selectedVehicle.status === 'idle' ? "bg-amber-50 text-amber-700" : "bg-slate-50 text-slate-500"
                  )}>
                    {selectedVehicle.status}
                  </span>
                </div>
              </div>
              <button onClick={() => onSelect(null)} className="text-slate-300 hover:text-slate-500 p-1 transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-3 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                  <Target size={16} />
                </div>
                <div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Driver</p>
                  <p className="font-semibold text-slate-700 text-sm">{selectedVehicle.driver}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Location</p>
                  <p className="font-semibold text-slate-700 truncate w-40 text-sm">{selectedVehicle.location}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button className="flex items-center justify-center gap-2 py-2.5 bg-brand-600 text-white rounded-xl text-xs font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/20">
                <History size={14} />
                History
              </button>
              <button className="flex items-center justify-center gap-2 py-2.5 bg-emerald-500 text-white rounded-xl text-xs font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20">
                <Info size={14} />
                Details
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fleet List Overlay (Hover from bottom) - Mobile Only */}
      <div 
        className="absolute bottom-0 left-0 right-0 z-40 flex flex-col items-center lg:hidden"
        onMouseEnter={() => setIsListOpen(true)}
        onMouseLeave={() => setIsListOpen(false)}
      >
        <AnimatePresence>
          {isListOpen && (
            <motion.div
              initial={{ opacity: 0, y: '100%' }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed inset-0 bg-white z-[100] flex flex-col lg:hidden"
            >
              <div className="p-4 flex justify-between items-center px-6 border-b border-slate-100 shrink-0 bg-white">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-brand-600 uppercase tracking-widest mb-0.5">Fleet Management</span>
                  <h3 className="text-xl font-display font-bold text-slate-900">Fleet Overview</h3>
                </div>
                <button 
                  onClick={() => setIsListOpen(false)} 
                  className="w-10 h-10 flex items-center justify-center bg-slate-100 text-slate-500 hover:text-slate-700 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="flex-1 overflow-hidden">
                <FleetList 
                  vehicles={vehicles} 
                  onSelect={(id) => { onSelect(id); setIsListOpen(false); }} 
                  selectedId={selectedId || undefined} 
                  compact={false} 
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className={cn(
          "fixed bottom-24 right-4 z-40 transition-all duration-300 flex flex-col items-center gap-1.5",
          isListOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        )}>
          <button 
            onClick={() => setIsListOpen(true)}
            className="w-12 h-12 bg-brand-600 text-white rounded-2xl shadow-xl shadow-brand-500/30 flex items-center justify-center hover:bg-brand-700 transition-all border border-brand-500/20"
          >
            <ListIcon size={20} />
          </button>
          <span className="text-[9px] font-bold text-slate-600 uppercase tracking-wider bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm">Fleet</span>
        </div>
      </div>

      {/* Minimal Combined Map Controls */}
      <div className="absolute right-2 top-2 flex flex-col gap-0.5 bg-white/90 backdrop-blur-md p-0.5 rounded-xl shadow-lg border border-white/50 z-20">
        <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
          <Plus size={16} />
        </button>
        <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
          <Minus size={16} />
        </button>
        <div className="h-[1px] bg-slate-100 mx-1.5 my-0.5"></div>
        <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
          <Target size={16} />
        </button>
        <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
          <Layers size={16} />
        </button>
        <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
          <Maximize size={16} />
        </button>
      </div>
    </div>
  );
}
