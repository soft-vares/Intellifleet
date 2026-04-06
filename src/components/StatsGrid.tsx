import React from 'react';
import { Truck, ShieldCheck, MapPin, AlertTriangle, TrendingUp } from 'lucide-react';
import { FleetStats } from '../types';
import { cn } from '../lib/utils';

export interface StatItem {
  label: string;
  value: string | number;
  sub: string;
  icon: React.ElementType;
  color: string;
  bg: string;
  trend?: string;
}

export function StatsGrid({ stats, customItems }: { stats?: FleetStats, customItems?: StatItem[] }) {
  const defaultItems: StatItem[] = stats ? [
    { 
      label: 'Utilization', 
      value: `${stats.utilization}%`, 
      sub: '0 of 1 active', 
      icon: Truck, 
      color: 'text-blue-600', 
      bg: 'bg-blue-50',
      trend: '8.7%'
    },
    { 
      label: 'Safety Score', 
      value: stats.safetyScore, 
      sub: 'Excellent', 
      icon: ShieldCheck, 
      color: 'text-emerald-600', 
      bg: 'bg-emerald-50',
      trend: '2.4%'
    },
    { 
      label: 'Distance Today', 
      value: `${stats.distanceToday} km`, 
      sub: 'Avg 0 km/vehicle', 
      icon: MapPin, 
      color: 'text-indigo-600', 
      bg: 'bg-indigo-50',
      trend: '12.1%'
    },
    { 
      label: 'Active Alerts', 
      value: stats.activeAlerts, 
      sub: '92 Critical', 
      icon: AlertTriangle, 
      color: 'text-rose-600', 
      bg: 'bg-rose-50',
      trend: '-5.2%'
    },
  ] : [];

  const items = customItems || defaultItems;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
      {items.map((item, i) => (
        <div key={i} className="bg-white group hover:border-brand-500/20 transition-all rounded-xl border border-slate-100/50 shadow-sm hover:shadow-md overflow-hidden relative aspect-square lg:aspect-auto lg:h-36">
          {/* Mobile View: Square & Centered */}
          <div className="lg:hidden flex flex-col items-center justify-center h-full p-4 text-center">
             <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110 shadow-inner", item.bg, item.color)}>
                <item.icon size={28} />
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 leading-none mb-1">{item.value}</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
              {item.trend && (
                <span className={cn(
                  "text-[9px] font-bold px-2 py-0.5 rounded-full",
                  item.trend.startsWith('-') ? "bg-rose-50 text-rose-500" : "bg-emerald-50 text-emerald-500"
                )}>
                  {item.trend.startsWith('-') ? '↓' : '↑'}{item.trend.replace('-', '')}
                </span>
              )}
          </div>

          {/* Desktop View: Professional Layout */}
          <div className="hidden lg:flex flex-col h-full justify-between p-6">
             <div className="flex items-center justify-between w-full">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest truncate">{item.label}</p>
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shadow-inner", item.bg, item.color)}>
                  <item.icon size={20} />
                </div>
              </div>

              <div className="flex items-baseline gap-2">
                <h3 className="text-3xl font-display font-bold text-slate-900 truncate">{item.value}</h3>
                {item.trend && (
                  <span className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded-full",
                    item.trend.startsWith('-') ? "bg-rose-50 text-rose-500" : "bg-emerald-50 text-emerald-500"
                  )}>
                    {item.trend.startsWith('-') ? '↓' : '↑'}{item.trend.replace('-', '')}
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-400 font-medium truncate w-full">{item.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
