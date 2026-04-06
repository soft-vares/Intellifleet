import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Bell, 
  BarChart3, 
  Video, 
  Truck, 
  User, 
  Users, 
  Cpu, 
  MapPin, 
  FileCheck, 
  Contact, 
  Building2,
  Settings,
  ChevronLeft,
  Menu,
  X,
  Wrench
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const NAV_GROUPS = [
  {
    title: 'Navigation',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
      { icon: Bell, label: 'Alerts & Incidents', id: 'alerts' },
      { icon: BarChart3, label: 'Reports', id: 'reports' },
      { icon: Video, label: 'Fleet Live Videos', id: 'videos' },
    ]
  },
  {
    title: 'Management',
    items: [
      { icon: Truck, label: 'Vehicles', id: 'vehicles' },
      { icon: User, label: 'Drivers', id: 'drivers' },
      { icon: Users, label: 'Owners', id: 'owners' },
      { icon: Cpu, label: 'Devices', id: 'devices' },
      { icon: Wrench, label: 'Maintenance', id: 'maintenance' },
      { icon: MapPin, label: 'Geofencing', id: 'geofencing' },
    ]
  },
  {
    title: 'Certificate',
    items: [
      { icon: FileCheck, label: 'Certificates', id: 'certificates' },
    ]
  },
  {
    title: 'Partners',
    items: [
      { icon: Contact, label: 'Agents', id: 'agents' },
      { icon: Building2, label: 'Vendors', id: 'vendors' },
    ]
  }
];

export function Sidebar({ activeId, onSelect }: { activeId: string, onSelect: (id: string) => void }) {
  return (
    <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-200 h-screen sticky top-0 overflow-y-auto no-scrollbar">
      <div className="p-6 border-b border-slate-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-500/20">
              <Truck size={24} />
            </div>
            <h1 className="font-display font-bold text-xl leading-tight text-slate-900 tracking-tight">IntelliFleet</h1>
          </div>
          <button className="p-1.5 text-slate-400 hover:bg-slate-100 rounded-lg transition-all">
            <ChevronLeft size={18} />
          </button>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-8">
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            <h2 className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] mb-3">
              {group.title}
            </h2>
            <div className="space-y-1">
              {group.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelect(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200",
                    activeId === item.id 
                      ? "bg-brand-600 text-white shadow-lg shadow-brand-500/30" 
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <item.icon size={20} className={activeId === item.id ? "text-white" : "text-slate-400"} />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 transition-all">
          <Settings size={20} className="text-slate-400" />
          Settings
        </button>
      </div>
    </aside>
  );
}

export function BottomNav({ activeId, onSelect }: { activeId: string, onSelect: (id: string) => void }) {
  const mainItems = [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
    { icon: Bell, label: 'Alerts', id: 'alerts' },
    { icon: Truck, label: 'Vehicles', id: 'vehicles' },
    { icon: User, label: 'Drivers', id: 'drivers' },
    { icon: MapPin, label: 'Geofence', id: 'geofencing' },
    { icon: BarChart3, label: 'Reports', id: 'reports' },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-200 px-2 py-3 z-50 flex justify-between items-center safe-bottom shadow-[0_-8px_30px_rgba(0,0,0,0.04)]">
      {mainItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelect(item.id)}
          className={cn(
            "flex flex-col items-center gap-1 transition-all duration-200 flex-1",
            activeId === item.id ? "text-brand-600" : "text-slate-400"
          )}
        >
          <div className={cn(
            "p-1.5 rounded-xl transition-all",
            activeId === item.id && "bg-brand-50"
          )}>
            <item.icon size={20} />
          </div>
          <span className="text-[8px] font-bold uppercase tracking-tight">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

export function MobileMenu({ 
  isOpen, 
  onClose, 
  activeId, 
  onSelect 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  activeId: string, 
  onSelect: (id: string) => void 
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="lg:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60]"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="lg:hidden fixed inset-y-0 left-0 w-[280px] bg-white z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white">
                  <Truck size={18} />
                </div>
                <span className="font-display font-bold text-lg text-slate-900">IntelliFleet</span>
              </div>
              <button 
                onClick={onClose} 
                className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar">
              {NAV_GROUPS.map((group) => (
                <div key={group.title}>
                  <h3 className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] mb-2">
                    {group.title}
                  </h3>
                  <div className="space-y-1">
                    {group.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          onSelect(item.id);
                          onClose();
                        }}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200",
                          activeId === item.id 
                            ? "bg-brand-50 text-brand-700" 
                            : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                        )}
                      >
                        <item.icon 
                          size={18} 
                          className={activeId === item.id ? "text-brand-600" : "text-slate-400"} 
                        />
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-slate-100">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-500 hover:bg-slate-50 transition-all">
                <Settings size={18} className="text-slate-400" />
                Settings
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
