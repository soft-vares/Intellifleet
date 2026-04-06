import React, { useState, useEffect } from 'react';
import { Search, Bell, Moon, Sun, User, Menu, Activity, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export function Header({ onMenuClick }: { onMenuClick?: () => void }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  return (
    <header className="h-16 lg:h-20 bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-40 px-4 lg:px-8 grid grid-cols-[auto_1fr_auto] items-center gap-2 lg:gap-4">
      {/* Left: Navigation Branding */}
      <div className="flex items-center gap-2 lg:gap-6 min-w-fit shrink-0">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-all"
        >
          <Menu size={20} />
        </button>

        <div className="hidden sm:flex items-center gap-2 text-slate-400">
          <span className="text-sm lg:text-base font-display font-bold text-slate-900 whitespace-nowrap">
            IntelliFleet <span className="text-brand-600">360</span>
          </span>
          <ChevronRight size={14} className="mt-0.5 opacity-50" />
          <span className="text-xs lg:text-sm font-semibold text-slate-500 whitespace-nowrap">Vehicle Tracking</span>
        </div>
        
        {/* Mobile Logo (Icon only) */}
        <div className="sm:hidden font-display font-bold text-slate-900">
          IF<span className="text-brand-600">360</span>
        </div>
      </div>

      {/* Center: Search Bar */}
      <div className="flex justify-center px-1 sm:px-4 w-full">
        <div className="relative w-full max-w-xl group">
          <div className="absolute inset-0 bg-brand-500/5 rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -m-1"></div>
          <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-500 transition-colors" size={16} />
          <input 
            type="text" 
            placeholder="Search..." 
            className="w-full pl-9 sm:pl-12 pr-4 py-2 lg:py-2.5 bg-slate-100/80 border border-transparent focus:bg-white focus:border-brand-500/30 focus:ring-4 focus:ring-brand-500/5 rounded-2xl text-xs sm:text-sm transition-all outline-none font-medium shadow-sm hover:bg-slate-200/50"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden xl:flex items-center gap-1 px-1.5 py-1 bg-white border border-slate-200 rounded-lg shadow-sm">
            <span className="text-[10px] font-bold text-slate-400">⌘</span>
            <span className="text-[10px] font-bold text-slate-400">K</span>
          </div>
        </div>
      </div>

      {/* Right: Status & Actions */}
      <div className="flex items-center gap-1 sm:gap-2 lg:gap-4 shrink-0 justify-end">
        <div className="hidden md:flex items-center gap-4 mr-2">
          <div className="flex flex-col items-end">
            <span className="text-[13px] font-mono font-bold text-slate-700 tabular-nums leading-none">
              {formatTime(time)}
            </span>
          </div>
        </div>

        <button className="p-1.5 sm:p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-all hidden sm:flex">
          <Moon size={18} />
        </button>
        <button className="p-1.5 sm:p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-all relative">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="h-6 w-[1px] bg-slate-200 mx-1 hidden sm:block"></div>
        <button className="flex items-center gap-2 p-0.5 sm:p-1 lg:pl-1 lg:pr-3 hover:bg-slate-100 rounded-xl transition-all">
          <div className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 bg-brand-100 rounded-lg flex items-center justify-center text-brand-700 font-bold text-xs sm:text-sm">
            SR
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-xs font-bold text-slate-900">Srini</p>
            <p className="text-[10px] text-slate-500 font-medium">Admin</p>
          </div>
        </button>
      </div>
    </header>
  );
}
