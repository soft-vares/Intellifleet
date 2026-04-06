import React, { useState } from 'react';
import { 
  User, 
  ArrowLeft, 
  Plus, 
  ShieldCheck,
  Info,
  AlertCircle,
  FileCheck
} from 'lucide-react';
import { cn } from '../lib/utils';

interface AddDriverViewProps {
  onBack: () => void;
  onSuccess: () => void;
}

export function AddDriverView({ onBack, onSuccess }: AddDriverViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    ownerId: '',
    email: '',
    phone: '',
    type: 'Personal',
    status: 'Active',
    experience: '',
    licenseNumber: '',
    licenseExpiry: '',
    address: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, we would call an API here
    onSuccess();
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
              
              <div className="min-w-0">
                <h1 className="text-base md:text-2xl font-bold text-slate-900 tracking-tight truncate">Add New Owner</h1>
                <p className="text-[9px] md:text-sm text-slate-500 font-medium truncate mt-1 md:mt-0.5">
                  Register a new owner in the NTSA compliant system
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
              <button 
                onClick={onBack}
                className="hidden md:flex items-center justify-center px-6 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs md:text-sm font-bold hover:bg-slate-50 transition-all shadow-sm active:scale-95"
              >
                Cancel
              </button>
              <button 
                onClick={handleSubmit}
                className="flex items-center justify-center w-10 h-10 md:w-auto md:px-6 md:py-2.5 bg-blue-600 text-white rounded-xl text-xs md:text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
              >
                <Plus size={16} md:size={18} />
                <span className="hidden md:inline ml-2">Add Owner</span>
              </button>
            </div>
          </div>

          {/* Alert Banner */}
          <div className="mt-4 md:mt-6 bg-slate-900 text-white px-4 py-2.5 rounded-xl flex items-center gap-3 shadow-lg shadow-slate-900/10">
            <AlertCircle size={16} className="text-amber-400 shrink-0" />
            <p className="text-[10px] md:text-xs font-medium">New Registration - Ensure all details match the official NTSA records</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-2 md:p-6 no-scrollbar">
        <form onSubmit={handleSubmit} className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Owner Information Section */}
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <User size={18} className="text-blue-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Owner Information</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name <span className="text-rose-500">*</span></label>
                      <input 
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter full name"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Owner ID <span className="text-rose-500">*</span></label>
                      <input 
                        type="text"
                        name="ownerId"
                        required
                        value={formData.ownerId}
                        onChange={handleChange}
                        placeholder="Enter ID number"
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
                        placeholder="example@email.com"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type</label>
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
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">License Number</label>
                      <input 
                        type="text"
                        name="licenseNumber"
                        value={formData.licenseNumber}
                        onChange={handleChange}
                        placeholder="DL-XXXXXXXX"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">License Expiry Date</label>
                      <input 
                        type="date"
                        name="licenseExpiry"
                        value={formData.licenseExpiry}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Section */}
            <div className="space-y-4 md:space-y-6">
              {/* Compliance Card */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
                  <ShieldCheck size={18} className="text-blue-500" />
                  <h2 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Compliance Info</h2>
                </div>
                <div className="p-5 space-y-4">
                  <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100/50 space-y-3">
                    <div className="flex items-center gap-2">
                      <Info size={14} className="text-blue-600" />
                      <p className="text-[10px] font-bold text-blue-900 uppercase tracking-wider">Registration Rules:</p>
                    </div>
                    <ul className="space-y-2">
                      {[
                        'All fields marked * are mandatory',
                        'ID number must be unique',
                        'License details are optional but recommended',
                        'Owner type determines tax compliance'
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
          </div>
        </form>
      </main>
    </div>
  );
}
