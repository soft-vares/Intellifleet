import React, { useState } from 'react';
import { 
  User, 
  FileCheck, 
  ArrowLeft, 
  Eye, 
  Save, 
  Clock, 
  ShieldCheck,
  Phone,
  Mail,
  Calendar,
  MapPin,
  Briefcase,
  History,
  CheckCircle2,
  Camera,
  Upload,
  Info,
  AlertCircle,
  Users,
  Building2,
  Globe,
  Check
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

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
  city?: string;
  businessName?: string;
  businessRegNo?: string;
}

interface OwnerEditViewProps {
  owner: Owner;
  onBack: () => void;
  onView: () => void;
}

export function OwnerEditView({ owner, onBack, onView }: OwnerEditViewProps) {
  const [formData, setFormData] = useState({ 
    ...owner,
    city: owner.city || 'nbo',
    countryCode: owner.countryCode || '254',
    address: owner.address || 'nbo',
    businessName: owner.businessName || '',
    businessRegNo: owner.businessRegNo || ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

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
                    <h1 className="text-base md:text-2xl font-bold text-slate-900 tracking-tight truncate">Update Owner: {owner.name}</h1>
                  </div>
                  <p className="text-[9px] md:text-sm text-slate-500 font-medium truncate mt-1 md:mt-0.5">
                    Modify owner information and settings • Last updated: Apr 3, 2026 8:20 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
              <button 
                onClick={onView}
                className="flex items-center justify-center w-10 h-10 md:w-auto md:px-6 md:py-2.5 bg-emerald-600 text-white rounded-xl text-xs md:text-sm font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
              >
                <Save size={16} md:size={18} />
                <span className="hidden md:inline ml-2">Save Changes</span>
              </button>
              <button 
                onClick={onBack}
                className="flex items-center justify-center w-10 h-10 md:w-auto md:px-6 md:py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs md:text-sm font-bold hover:bg-slate-50 transition-all shadow-sm active:scale-95"
              >
                <Users size={16} md:size={18} />
                <span className="hidden md:inline ml-2">Cancel</span>
              </button>
            </div>
          </div>

          {/* Alert Banner */}
          <div className="mt-4 md:mt-6 bg-slate-900 text-white px-4 py-2.5 rounded-xl flex items-center gap-3 shadow-lg shadow-slate-900/10">
            <AlertCircle size={16} className="text-amber-400 shrink-0" />
            <p className="text-[10px] md:text-xs font-medium">Owner Record Update - Ensure all changes comply with business regulations</p>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden md:inline px-2 py-0.5 bg-white/10 rounded text-[10px] font-bold border border-white/5">ISO 39001</span>
              <span className="hidden md:inline px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded text-[10px] font-bold border border-emerald-500/20">NTSA</span>
              <span className="hidden md:inline px-2 py-0.5 bg-amber-500/20 text-amber-400 rounded text-[10px] font-bold border border-amber-500/20">TIMS</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-2 md:p-6 no-scrollbar">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Personal Information Section */}
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2 bg-slate-50/50">
                  <User size={18} className="text-blue-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Personal Information</h2>
                </div>
                <div className="p-5 md:p-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name <span className="text-rose-500">*</span></label>
                      <input 
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">City</label>
                      <input 
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID Number <span className="text-rose-500">*</span></label>
                      <input 
                        type="text"
                        name="ownerId"
                        value={formData.ownerId}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                      <p className="text-[9px] text-slate-400 font-medium">National ID or passport number</p>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone Country Code</label>
                      <input 
                        type="text"
                        name="countryCode"
                        value={formData.countryCode}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                      <p className="text-[9px] text-slate-400 font-medium">e.g. 254 for Kenya</p>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone Number <span className="text-rose-500">*</span></label>
                      <input 
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="7809098"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                      <p className="text-[9px] text-slate-400 font-medium">Format: +254XXXXXXXXX</p>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                      <input 
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Address <span className="text-rose-500">*</span></label>
                      <textarea 
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Business Information Section */}
                <div className="px-5 py-4 border-b border-slate-100 border-t border-slate-100 flex items-center gap-2 bg-slate-50/50">
                  <Building2 size={18} className="text-indigo-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Business Information</h2>
                </div>
                <div className="p-5 md:p-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Owner Type <span className="text-rose-500">*</span></label>
                      <select 
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none"
                      >
                        <option value="Personal">Personal</option>
                        <option value="Business">Business</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Business Name</label>
                      <input 
                        type="text"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Business Reg. No</label>
                      <input 
                        type="text"
                        name="businessRegNo"
                        value={formData.businessRegNo}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</label>
                      <select 
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none"
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Guidelines Section */}
                <div className="px-5 py-4 border-b border-slate-100 border-t border-slate-100 flex items-center gap-2 bg-slate-50/50">
                  <Info size={18} className="text-blue-600" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Owner Update Guidelines</h2>
                </div>
                <div className="p-5 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  {[
                    'Update personal information and contact details',
                    'Modify business information if applicable',
                    'Verify ID number and phone are correct',
                    'Update status as needed'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                        <Check size={12} className="text-emerald-500" />
                      </div>
                      <span className="text-xs font-medium text-slate-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Section */}
            <div className="space-y-4 md:space-y-6">
              {/* Owner Summary Card */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2 bg-slate-50/50">
                  <Info size={18} className="text-blue-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Owner Summary</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1 bg-blue-50 rounded text-blue-600">
                      <User size={14} />
                    </div>
                    <p className="text-[10px] font-bold text-blue-900 uppercase tracking-widest">Current Owner Info</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium text-slate-500">Full Name:</span>
                      <span className="text-[10px] font-bold text-slate-900">{owner.name}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium text-slate-500">ID Number:</span>
                      <span className="text-[10px] font-mono font-bold text-blue-600">{owner.ownerId}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium text-slate-500">Phone:</span>
                      <span className="text-[10px] font-bold text-slate-900">{owner.phone}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium text-slate-500">Type:</span>
                      <span className="text-[10px] font-bold text-slate-900">{owner.type}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium text-slate-500">Business:</span>
                      <span className="text-[10px] font-bold text-slate-900">{owner.businessName || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium text-slate-500">Status:</span>
                      <span className={cn(
                        "px-2 py-0.5 rounded-full text-[8px] font-bold border flex items-center gap-1",
                        owner.status === 'Active' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-amber-50 text-amber-600 border-amber-100"
                      )}>
                        <div className={cn("w-1 h-1 rounded-full", owner.status === 'Active' ? "bg-emerald-500" : "bg-amber-500")} />
                        {owner.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Requirements Card */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2 bg-slate-50/50">
                  <ShieldCheck size={18} className="text-blue-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Requirements:</h2>
                </div>
                <div className="p-5 space-y-3">
                  {[
                    'Valid ID or passport required',
                    'Active phone number required',
                    'Business details for business owners',
                    'Email for notifications'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-[10px] text-blue-700 font-medium">
                      <div className="w-4 h-4 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                        <Check size={10} className="text-blue-500" />
                      </div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Update History Card */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2 bg-slate-50/50">
                  <Clock size={18} className="text-orange-600" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Update History</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1 bg-orange-50 rounded text-orange-600">
                      <History size={14} />
                    </div>
                    <p className="text-[10px] font-bold text-orange-900 uppercase tracking-widest">Record Timeline</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium text-slate-500">Created:</span>
                      <span className="text-[10px] font-bold text-slate-900">29 Mar 2026 7:50 AM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium text-slate-500">Last Updated:</span>
                      <span className="text-[10px] font-bold text-slate-900">29 Mar 2026 7:50 AM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium text-slate-500">Email:</span>
                      <span className="text-[10px] font-bold text-slate-900 truncate ml-2">{owner.email}</span>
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
