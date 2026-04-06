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
  AlertCircle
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

interface DriverEditViewProps {
  driver: Driver;
  onBack: () => void;
  onView: () => void;
}

export function DriverEditView({ driver, onBack, onView }: DriverEditViewProps) {
  const [formData, setFormData] = useState({ ...driver });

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
                    <h1 className="text-base md:text-2xl font-bold text-slate-900 tracking-tight truncate">Update Driver: {driver.name}</h1>
                  </div>
                  <p className="text-[9px] md:text-sm text-slate-500 font-medium truncate mt-1 md:mt-0.5">
                    Modify driver information and settings • Last updated: {driver.createdDate}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
              <button 
                onClick={onView}
                className="flex items-center justify-center w-10 h-10 md:w-auto md:px-6 md:py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs md:text-sm font-bold hover:bg-slate-50 transition-all shadow-sm active:scale-95"
              >
                <Eye size={16} md:size={18} />
                <span className="hidden md:inline ml-2">View Driver</span>
              </button>
              <button className="flex items-center justify-center w-10 h-10 md:w-auto md:px-6 md:py-2.5 bg-blue-600 text-white rounded-xl text-xs md:text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95">
                <Save size={16} md:size={18} />
                <span className="hidden md:inline ml-2">Update Driver</span>
              </button>
            </div>
          </div>

          {/* Alert Banner */}
          <div className="mt-4 md:mt-6 bg-slate-900 text-white px-4 py-2.5 rounded-xl flex items-center gap-3 shadow-lg shadow-slate-900/10">
            <AlertCircle size={16} className="text-amber-400 shrink-0" />
            <p className="text-[10px] md:text-xs font-medium">Driver Record Update - Ensure all changes comply with NTSA regulations</p>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden md:inline px-2 py-0.5 bg-white/10 rounded text-[10px] font-bold">ISO 39001</span>
              <span className="hidden md:inline px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded text-[10px] font-bold">NTSA</span>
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
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <User size={18} className="text-blue-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Driver Information</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone Number</label>
                      <input 
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+254XXXXXXXXX"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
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

                <div className="h-px bg-slate-100 mx-5" />

                {/* License Information Section */}
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <FileCheck size={18} className="text-indigo-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">License Information</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">License Number <span className="text-rose-500">*</span></label>
                      <input 
                        type="text"
                        name="licenseNumber"
                        value={formData.licenseNumber}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                      />
                      <p className="text-[9px] text-slate-400 font-medium">Kenya driving license number</p>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">License Expiry Date <span className="text-rose-500">*</span></label>
                      <div className="relative">
                        <input 
                          type="text"
                          name="licenseExpiry"
                          value={formData.licenseExpiry}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                        />
                        <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-slate-100 mx-5" />

                {/* Experience & Training Section */}
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <Briefcase size={18} className="text-amber-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Experience & Training</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Years of Experience</label>
                    <input 
                      type="text"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                    />
                  </div>
                  <div className="p-8 flex flex-col items-center justify-center text-center space-y-4 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-slate-300 shadow-sm">
                      <History size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Training Records</p>
                      <p className="text-[10px] text-slate-500 mt-1">Upload training certificates or experience records.</p>
                    </div>
                    <button className="px-4 py-2 bg-white text-slate-600 rounded-lg text-[10px] font-bold border border-slate-200 hover:bg-slate-50 transition-all shadow-sm">
                      Add Record
                    </button>
                  </div>
                </div>

                <div className="h-px bg-slate-100 mx-5" />

                {/* Driver Summary Section */}
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <Info size={18} className="text-blue-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Driver Summary</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Country Code</label>
                      <input 
                        type="text"
                        name="countryCode"
                        value={formData.countryCode}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Created Date</label>
                      <input 
                        type="text"
                        name="createdDate"
                        value={formData.createdDate}
                        readOnly
                        className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm font-medium text-slate-500 cursor-not-allowed"
                      />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-slate-100 mx-5" />

                {/* Guidelines */}
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <Info size={18} className="text-blue-600" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Driver Update Guidelines</h2>
                </div>
                <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    'Update personal information and contact details',
                    'Update license expiry dates for compliance',
                    'Keep emergency contact information current',
                    'Upload new photo if appearance changed'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                      <span className="text-xs font-medium text-slate-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Section */}
            <div className="space-y-4 md:space-y-6">
              {/* Photo Upload Card */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <Camera size={18} className="text-emerald-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Driver Photo</h2>
                </div>
                <div className="p-6 flex flex-col items-center text-center space-y-4">
                  <div className="w-32 h-32 rounded-full bg-slate-50 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 group cursor-pointer hover:border-brand-500 hover:bg-brand-50 transition-all">
                    <Upload size={32} className="mb-2 group-hover:text-brand-600" />
                    <p className="text-[10px] font-bold uppercase tracking-wider">Upload New Photo</p>
                  </div>
                  <p className="text-[10px] text-slate-400 font-medium">Click to browse or drag and drop</p>
                  
                  <div className="w-full pt-4 border-t border-slate-50 space-y-3">
                    <div className="flex items-start gap-2 text-left">
                      <Info size={14} className="text-blue-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[10px] font-bold text-slate-900">Photo Requirements:</p>
                        <ul className="text-[10px] text-slate-500 space-y-1 mt-1 list-disc pl-3">
                          <li>Clear, recent photograph</li>
                          <li>Face clearly visible</li>
                          <li>Maximum file size: 2MB</li>
                          <li>Formats: JPG, PNG, GIF</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary Card */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <Info size={18} className="text-blue-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Driver Summary</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                      <User size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Driver Info</p>
                      <p className="text-xs font-bold text-slate-900 mt-0.5">{driver.name}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3 pt-3 border-t border-slate-50">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium text-slate-500">License:</span>
                      <span className="text-[10px] font-mono font-bold text-blue-600">{driver.licenseNumber}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium text-slate-500">Phone:</span>
                      <span className="text-[10px] font-bold text-slate-900">{driver.phone}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium text-slate-500">Emergency Contact:</span>
                      <span className="text-[10px] font-bold text-slate-900">{driver.emergencyContact}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-medium text-slate-500">Status:</span>
                      <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full text-[8px] font-bold border border-emerald-100">Active</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-50">
                    <div className="bg-blue-50/50 rounded-xl p-3 border border-blue-100/50 space-y-2">
                      <div className="flex items-center gap-2">
                        <ShieldCheck size={14} className="text-blue-600" />
                        <p className="text-[10px] font-bold text-blue-900 uppercase tracking-wider">NTSA Compliance:</p>
                      </div>
                      <ul className="space-y-1.5">
                        {[
                          'Valid Kenya driving license required',
                          'License must not be expired',
                          'Emergency contact mandatory',
                          'Regular training updates needed'
                        ].map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-[10px] text-blue-700 font-medium">
                            <div className="w-1 h-1 rounded-full bg-blue-400" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Update History */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <History size={18} className="text-slate-600" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Update History</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                      <Clock size={14} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Record Timeline</p>
                      <div className="mt-2 space-y-2">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-slate-500">Created:</span>
                          <span className="font-bold text-slate-700">{driver.createdDate}</span>
                        </div>
                        <div className="flex justify-between text-[10px]">
                          <span className="text-slate-500">Last Updated:</span>
                          <span className="font-bold text-slate-700">10 Mar 2026 11:14 AM</span>
                        </div>
                        <div className="flex justify-between text-[10px]">
                          <span className="text-slate-500">License Expiry:</span>
                          <span className="font-bold text-emerald-600">{driver.licenseExpiry}</span>
                        </div>
                      </div>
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
