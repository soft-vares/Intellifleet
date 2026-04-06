import React from 'react';
import { 
  User, 
  Users,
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
  Info,
  Eye,
  BarChart3
} from 'lucide-react';
import { cn } from '../lib/utils';

interface Owner {
  id: string;
  name: string;
  ownerId: string;
  email: string;
  phone: string;
  status: 'Active' | 'Inactive';
  type: 'Personal' | 'Business';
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

interface OwnerDetailViewProps {
  owner: Owner;
  onBack: () => void;
  onEdit: () => void;
}

export function OwnerDetailView({ owner, onBack, onEdit }: OwnerDetailViewProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden">
      {/* Header */}
      <header className="shrink-0 pt-4 md:pt-6 px-2 md:px-6 pb-2 md:pb-6 bg-slate-50/50 backdrop-blur-sm border-b border-slate-200/50">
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
                  {getInitials(owner.name)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-base md:text-2xl font-bold text-slate-900 tracking-tight truncate">View Owner: {owner.name}</h1>
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[8px] md:text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border shrink-0",
                      owner.status === 'Active' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-amber-50 text-amber-600 border-amber-100"
                    )}>
                      <div className={cn("w-1 h-1 rounded-full", owner.status === 'Active' ? "bg-emerald-500" : "bg-amber-500")} />
                      {owner.status}
                    </span>
                  </div>
                  <p className="text-[9px] md:text-sm text-slate-500 font-medium truncate mt-1 md:mt-0.5">
                    Owner information and business details • Last updated: Feb 2, 2026 10:23 AM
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
                <span className="hidden md:inline ml-2">Edit Owner</span>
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
        <div className="max-w-[1600px] mx-auto space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Main Form Column - Consolidated into One Card */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Section 1: Owner Information */}
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2 bg-slate-50/30">
                  <User size={18} className="text-blue-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Owner Information</h2>
                </div>
                <div className="p-5 md:p-8">
                  <div className="space-y-1">
                    {[
                      { label: 'Full Name', value: owner.name, isBold: true },
                      { label: 'Owner ID', value: owner.ownerId || 'ID-98765432', isBold: true },
                      { label: 'Email Address', value: owner.email },
                      { label: 'Phone Number', value: owner.phone },
                      { label: 'Type', value: owner.type, isBold: true },
                      { label: 'Status', value: owner.status, isBold: true, isStatus: true },
                    ].map((field, i) => (
                      <div key={i} className="group flex flex-col sm:flex-row sm:items-center justify-between py-4 border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors px-2 rounded-lg">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest sm:mb-0 group-hover:text-blue-500 transition-colors w-full sm:w-1/3">{field.label}</p>
                        <div className="w-full sm:w-2/3 flex sm:justify-end">
                          {field.isStatus ? (
                            <span className={cn(
                              "px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 border",
                              field.value === 'Active' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-amber-50 text-amber-600 border-amber-100"
                            )}>
                              <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", field.value === 'Active' ? "bg-emerald-500" : "bg-amber-500")} />
                              {field.value}
                            </span>
                          ) : (
                            <p className={cn(
                              "text-sm transition-all",
                              field.isBold ? "font-bold text-slate-900" : "font-medium text-slate-600"
                            )}>
                              {field.value}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 2: License Information */}
                <div className="px-5 py-4 border-b border-slate-100 border-t border-slate-100 flex items-center gap-2 bg-slate-50/30">
                  <FileCheck size={18} className="text-indigo-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">License Information</h2>
                </div>
                <div className="p-5 md:p-8">
                  <div className="space-y-1">
                    {[
                      { label: 'License Number', value: owner.licenseNumber || 'DL-12345678', isMono: true },
                      { label: 'License Expiry Date', value: owner.licenseExpiry || '2028-12-12', isEmerald: true },
                      { label: 'Emergency Contact', value: owner.emergencyContact || 'N/A' },
                      { label: 'Country Code', value: owner.countryCode || '254' },
                    ].map((field, i) => (
                      <div key={i} className="group flex flex-col sm:flex-row sm:items-center justify-between py-4 border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors px-2 rounded-lg">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest sm:mb-0 group-hover:text-indigo-500 transition-colors w-full sm:w-1/3">{field.label}</p>
                        <div className="w-full sm:w-2/3 flex sm:justify-end">
                          <p className={cn(
                            "text-sm font-bold",
                            field.isMono ? "font-mono text-slate-900" : field.isEmerald ? "text-emerald-600" : "text-slate-900"
                          )}>
                            {field.value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 3: Vehicle Statistics & Audit Trail */}
                <div className="grid grid-cols-1 md:grid-cols-2 border-t border-slate-100">
                  {/* Vehicle Statistics */}
                  <div className="border-r border-slate-100">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2 bg-slate-50/30">
                      <BarChart3 size={18} className="text-slate-600" />
                      <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Vehicle Statistics</h2>
                    </div>
                    <div className="p-6 space-y-4">
                      {[
                        { label: 'Total Vehicles', value: '0' },
                        { label: 'Active Vehicles', value: '0' },
                        { label: 'Owner Type', value: owner.type },
                        { label: 'Account Status', value: 'Active' },
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center py-3 border-b border-slate-50 last:border-0">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.label}</p>
                          <p className="text-sm font-black text-slate-900">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Audit Trail */}
                  <div>
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2 bg-slate-50/30">
                      <History size={18} className="text-slate-600" />
                      <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Audit Trail</h2>
                    </div>
                    <div className="p-6 space-y-6">
                      <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0 shadow-sm">
                          <Clock size={16} />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-slate-900">Registration Created</p>
                          <p className="text-[10px] text-slate-500 font-medium">{owner.createdDate || '10 Mar 2026'} • System Admin</p>
                          <div className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md text-[8px] font-bold inline-block uppercase border border-slate-200">Initial Setup</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0 shadow-sm">
                          <RefreshCw size={16} />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-slate-900">Last Profile Update</p>
                          <p className="text-[10px] text-slate-500 font-medium">10 Mar 2026, 11:14 AM • System</p>
                          <div className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md text-[8px] font-bold inline-block uppercase border border-slate-200">Verified</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 4: Guidelines (Bottom of Card) */}
                <div className="border-t border-slate-100">
                  <div className="p-4 flex items-center gap-3 border-b border-slate-50 bg-slate-50/30">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                      <Info size={18} />
                    </div>
                    <h3 className="font-bold text-slate-900">Owner Information Guidelines</h3>
                  </div>
                  <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                      'All owner information is displayed in read-only format',
                      'Use Edit button to modify owner details',
                      'Review business registration details if applicable',
                      'Check vehicle statistics and account status'
                    ].map((text, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 shrink-0 border border-slate-100">
                          <CheckCircle2 size={14} />
                        </div>
                        <p className="text-[11px] font-medium text-slate-600 leading-tight">{text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Column */}
            <div className="space-y-4 md:space-y-6">
              {/* Owner Summary Sidebar Section - White & Neutral */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2 bg-slate-50/30">
                  <Info size={18} className="text-slate-600" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Owner Summary</h2>
                </div>
                
                <div className="p-5 space-y-6">
                  {/* Current Owner Info Box */}
                  <div className="border border-slate-100 rounded-xl p-5 bg-white space-y-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <User size={16} />
                      <h3 className="text-xs font-bold uppercase tracking-wider">Current Owner Info</h3>
                    </div>
                    
                    <div className="space-y-3">
                      {[
                        { label: 'Full Name:', value: owner.name, isBold: true },
                        { label: 'ID Number:', value: owner.ownerId || '7809098', isBold: true },
                        { label: 'Phone:', value: owner.phone, isBold: true },
                        { label: 'Email:', value: owner.email, isBold: true },
                        { label: 'Owner Type:', value: owner.type, isBold: true },
                      ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center py-1.5 border-b border-slate-50 last:border-0">
                          <span className="text-[10px] font-medium text-slate-500">{item.label}</span>
                          <span className={cn("text-[11px] text-slate-900 truncate max-w-[150px]", item.isBold && "font-bold")}>{item.value}</span>
                        </div>
                      ))}
                      <div className="flex justify-between items-center pt-1.5">
                        <span className="text-[10px] font-medium text-slate-500">Status:</span>
                        <span className="px-2 py-0.5 bg-slate-50 text-slate-600 rounded-full text-[9px] font-bold flex items-center gap-1 border border-slate-200">
                          <CheckCircle2 size={10} />
                          Active
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* NTSA Compliance Box */}
                  <div className="border border-slate-100 rounded-xl p-5 bg-white space-y-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <ShieldCheck size={16} />
                      <h3 className="text-xs font-bold uppercase tracking-wider">NTSA Compliance:</h3>
                    </div>
                    
                    <ul className="space-y-3">
                      {[
                        'Valid ID required for all owners',
                        'Business registration for business owners',
                        'Contact details must be kept up to date'
                      ].map((text, i) => (
                        <li key={i} className="flex items-start gap-3 text-[11px] text-slate-600 font-medium leading-tight">
                          <CheckCircle2 size={12} className="text-slate-400 shrink-0 mt-0.5" />
                          {text}
                        </li>
                      ))}
                    </ul>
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
