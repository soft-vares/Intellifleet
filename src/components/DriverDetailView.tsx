import React, { useState } from 'react';
import { 
  User, 
  FileCheck, 
  AlertTriangle, 
  ArrowLeft, 
  Edit2, 
  Download, 
  Clock, 
  ShieldCheck,
  RefreshCw,
  Phone,
  Mail,
  Calendar,
  MapPin,
  Briefcase,
  History,
  CheckCircle2,
  Info
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface Driver {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'Active' | 'Inactive';
  avatar?: string;
  experience?: string;
  licenseNumber?: string;
  licenseExpiry?: string;
  dob?: string;
  address?: string;
  emergencyContact?: string;
  createdDate?: string;
  countryCode?: string;
}

interface DriverDetailViewProps {
  driver: Driver;
  onBack: () => void;
  onEdit: () => void;
}

export function DriverDetailView({ driver, onBack, onEdit }: DriverDetailViewProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden">
      {/* Header */}
      <header className="shrink-0 pt-4 md:pt-6 px-2 md:px-6 pb-2 md:pb-6 bg-slate-50/50 backdrop-blur-sm">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 md:gap-6 flex-1 min-w-0">
              <button 
                onClick={onBack}
                className="p-1 md:p-2 hover:bg-white rounded-xl transition-all text-slate-600 shrink-0 border border-transparent hover:border-slate-200 shadow-sm"
              >
                <ArrowLeft size={18} md:size={20} strokeWidth={2.5} />
              </button>
              
              <div className="flex items-center gap-2 md:gap-4 min-w-0">
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-white flex items-center justify-center text-slate-600 border border-slate-200 shadow-sm shrink-0 font-bold text-sm md:text-lg">
                  {getInitials(driver.name)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-base md:text-2xl font-bold text-slate-900 tracking-tight truncate">{driver.name}</h1>
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[8px] md:text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border shrink-0",
                      driver.status === 'Active' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-amber-50 text-amber-600 border-amber-100"
                    )}>
                      <div className={cn("w-1 h-1 rounded-full", driver.status === 'Active' ? "bg-emerald-500" : "bg-amber-500")} />
                      {driver.status}
                    </span>
                  </div>
                  <p className="text-[9px] md:text-sm text-slate-500 font-medium truncate mt-1 md:mt-0.5">
                    Driver Profile • License: {driver.licenseNumber}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
              <button 
                onClick={onEdit}
                className="flex items-center justify-center w-10 h-10 md:w-auto md:px-6 md:py-2.5 bg-blue-600 text-white rounded-xl text-xs md:text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
              >
                <Edit2 size={16} md:size={18} />
                <span className="hidden md:inline ml-2">Edit Driver</span>
              </button>
              <button className="flex items-center justify-center w-10 h-10 md:w-auto md:px-6 md:py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs md:text-sm font-bold hover:bg-slate-50 transition-all shadow-sm active:scale-95">
                <Download size={16} md:size={18} />
                <span className="hidden md:inline ml-2">Export</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-2 md:p-6 no-scrollbar">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Sections Column */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Personal Details Section */}
                <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-white">
                  <div className="flex items-center gap-2">
                    <User size={18} className="text-blue-500" />
                    <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Driver Information</h2>
                  </div>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name</p>
                      <p className="text-sm font-bold text-slate-900">{driver.name}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">License Number</p>
                      <p className="text-sm font-bold text-slate-900">{driver.licenseNumber}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Address</p>
                      <p className="text-sm font-medium text-slate-600">{driver.email}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone Number</p>
                      <p className="text-sm font-medium text-slate-600">{driver.phone}</p>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-slate-100 mx-5" />

                {/* License Information Section */}
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <FileCheck size={18} className="text-indigo-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">License Information</h2>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">License Number</p>
                      <p className="text-sm font-mono font-bold text-slate-900">{driver.licenseNumber}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Emergency Contact</p>
                      <p className="text-sm font-medium text-slate-600">{driver.emergencyContact}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Country Code</p>
                      <p className="text-sm font-medium text-slate-600">{driver.countryCode}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Created Date</p>
                      <p className="text-sm font-medium text-slate-600">{driver.createdDate}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expiry Date</p>
                      <p className="text-sm font-bold text-emerald-600">{driver.licenseExpiry}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</p>
                      <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold border border-emerald-100">
                        Verified
                      </span>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-slate-100 mx-5" />

                {/* Experience & Training Section */}
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <Briefcase size={18} className="text-amber-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Experience & Training</h2>
                </div>
                <div className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
                    <History size={32} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">No training records found</p>
                    <p className="text-xs text-slate-500 mt-1">Add training certificates or experience records to this profile.</p>
                  </div>
                  <button className="px-6 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all">
                    Add Record
                  </button>
                </div>

                <div className="h-px bg-slate-100 mx-5" />

                {/* Driver Summary Section */}
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <Info size={18} className="text-blue-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Driver Summary</h2>
                </div>
                <div className="p-5">
                  <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name</p>
                      <p className="text-sm font-bold text-slate-900">{driver.name}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">License Number</p>
                      <p className="text-sm font-mono font-medium text-slate-600">{driver.licenseNumber}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</p>
                      <p className="text-sm font-bold text-emerald-600">{driver.status}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">License Expiry</p>
                      <p className="text-sm font-bold text-rose-600">{driver.licenseExpiry}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Column */}
            <div className="space-y-4 md:space-y-6">
              {/* Driver Photo Card */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <User size={18} className="text-emerald-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Driver Photo</h2>
                </div>
                <div className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-32 h-32 rounded-full bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-300">
                    <User size={64} />
                  </div>
                  <p className="text-xs font-medium text-slate-400">No photo uploaded</p>
                  <button className="px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold border border-slate-200 hover:bg-slate-100 transition-all">
                    Upload Photo
                  </button>
                </div>
              </div>

              {/* Compliance Checklist */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <ShieldCheck size={18} className="text-blue-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Compliance Checklist</h2>
                </div>
                <div className="p-5 space-y-3">
                  {[
                    'Valid license required',
                    'Regular renewal mandatory',
                    'PSV badge required',
                    'Clean record verification'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                      <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                      <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tight">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Audit Trail */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <History size={18} className="text-slate-600" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Audit Trail</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                      <Clock size={14} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Registration</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{driver.createdDate} • System</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                      <RefreshCw size={14} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Last Updated</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">10 Mar 2026, 11:14 AM • System</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
