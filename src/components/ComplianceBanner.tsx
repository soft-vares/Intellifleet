import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface ComplianceBannerProps {
  title?: string;
}

export function ComplianceBanner({ title = "NTSA Compliant Fleet Management System" }: ComplianceBannerProps) {
  return (
    <div className="bg-white text-slate-900 py-3 px-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border border-slate-100 shadow-sm">
      <div className="flex items-center gap-2.5">
        <ShieldCheck size={18} className="text-brand-600" />
        <p className="text-xs sm:text-sm font-bold tracking-tight">{title}</p>
      </div>
      
      <div className="flex items-center gap-1.5">
        <span className="px-2 py-0.5 bg-slate-50 text-slate-600 border border-slate-100 rounded text-[9px] font-bold uppercase tracking-wider">ISO 39001</span>
        <span className="px-2 py-0.5 bg-slate-50 text-slate-600 border border-slate-100 rounded text-[9px] font-bold uppercase tracking-wider">NTSA</span>
        <span className="px-2 py-0.5 bg-slate-50 text-slate-600 border border-slate-100 rounded text-[9px] font-bold uppercase tracking-wider">TIMS</span>
      </div>
    </div>
  );
}
