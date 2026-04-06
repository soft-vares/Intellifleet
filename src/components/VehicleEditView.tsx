import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Save, 
  Truck, 
  ShieldCheck, 
  Info, 
  Settings, 
  AlertCircle,
  Clock,
  Eye,
  CheckCircle2,
  Cpu,
  FileText,
  Gauge,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Vehicle } from '../types';

interface VehicleEditViewProps {
  vehicle: Vehicle;
  onBack: () => void;
  onView: () => void;
}

export function VehicleEditView({ vehicle, onBack, onView }: VehicleEditViewProps) {
  const [formData, setFormData] = useState({
    brand: 'Mercedes',
    model: 'Actros',
    plate: vehicle.plate,
    type: 'Truck',
    chassis: 'KCF362R',
    speedLimit: '90',
    calibration: '0',
    status: vehicle.status,
    details: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/50 animate-in fade-in duration-500">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-slate-50/50 backdrop-blur-sm px-4 py-3 md:px-6">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={onBack}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-display font-bold text-slate-900 leading-tight">
                <span className="hidden sm:inline">Update Vehicle: </span>
                {vehicle.plate}
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium mt-0.5">Modify vehicle information and settings</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={onView}
              className="flex items-center justify-center w-9 h-9 sm:w-auto sm:px-4 sm:py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-bold hover:bg-emerald-100 transition-all border border-emerald-100 shadow-sm"
              title="View Vehicle"
            >
              <Eye size={18} />
              <span className="hidden sm:inline ml-2">View Vehicle</span>
            </button>
            <button 
              className="flex items-center justify-center w-9 h-9 sm:w-auto sm:px-4 sm:py-2 bg-brand-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-brand-500/20 hover:bg-brand-700 transition-all"
              title="Update Vehicle"
            >
              <Save size={18} />
              <span className="hidden sm:inline ml-2">Update Vehicle</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-[1600px] mx-auto">
          {/* Compliance Alert */}
          <div className="mb-6 p-3 bg-slate-900 text-white rounded-xl flex items-center justify-between gap-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center text-slate-900 shrink-0">
                <AlertCircle size={18} />
              </div>
              <p className="text-xs font-bold tracking-tight">Vehicle Record Update - Ensure all changes comply with NTSA regulations</p>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <span className="px-2 py-1 bg-white/10 rounded text-[9px] font-bold uppercase tracking-widest">ISO 39001</span>
              <span className="px-2 py-1 bg-white/10 rounded text-[9px] font-bold uppercase tracking-widest">NTSA</span>
              <span className="px-2 py-1 bg-white/10 rounded text-[9px] font-bold uppercase tracking-widest">TIMS</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Main Form Card */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                {/* Section 1: Vehicle Information */}
                <div className="p-6 border-b border-slate-100">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                      <Truck size={20} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Vehicle Information</h3>
                      <p className="text-[10px] text-slate-500 font-medium">Core asset identification and specifications</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Brand <span className="text-rose-500">*</span></label>
                      <input 
                        type="text" 
                        name="brand"
                        value={formData.brand}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Model <span className="text-rose-500">*</span></label>
                      <input 
                        type="text" 
                        name="model"
                        value={formData.model}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Plate Number <span className="text-rose-500">*</span></label>
                      <input 
                        type="text" 
                        name="plate"
                        value={formData.plate}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                      />
                      <p className="text-[9px] text-slate-400 ml-1">Kenya vehicle registration format</p>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Vehicle Type</label>
                      <select 
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all appearance-none"
                      >
                        <option value="Truck">Truck</option>
                        <option value="Bus">Bus</option>
                        <option value="Van">Van</option>
                        <option value="Car">Car</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Chassis Number <span className="text-rose-500">*</span></label>
                      <input 
                        type="text" 
                        name="chassis"
                        value={formData.chassis}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                      />
                      <p className="text-[9px] text-slate-400 ml-1">17-character Vehicle Identification Number</p>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Speed Limit (km/h)</label>
                      <input 
                        type="text" 
                        name="speedLimit"
                        value={formData.speedLimit}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                      />
                      <p className="text-[9px] text-slate-400 ml-1">Maximum allowed speed (20-200 km/h)</p>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Calibration</label>
                      <input 
                        type="text" 
                        name="calibration"
                        value={formData.calibration}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                      />
                      <p className="text-[9px] text-slate-400 ml-1">Odometer calibration factor</p>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Status</label>
                      <select 
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all appearance-none"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="suspended">Suspended</option>
                        <option value="offline">Offline</option>
                      </select>
                    </div>
                    <div className="md:col-span-2 space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Details</label>
                      <textarea 
                        name="details"
                        value={formData.details}
                        onChange={handleChange}
                        placeholder="Enter additional vehicle details"
                        rows={4}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Guidelines */}
                <div className="p-6 bg-slate-50/50">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                      <Info size={16} />
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">Vehicle Update Guidelines</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'Update vehicle details, brand, and model information',
                      'Adjust speed limits and installation dates if needed',
                      'Update vehicle logbook images if required',
                      'Verify owner assignment and device configuration'
                    ].map((guideline, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                        <span className="text-[10px] text-slate-600 font-medium">{guideline}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Cards */}
            <div className="lg:col-span-4 space-y-6">
              {/* Vehicle Summary Card */}
              <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <FileText size={16} />
                  </div>
                  <h3 className="text-xs font-bold text-slate-900">Vehicle Summary</h3>
                </div>
                <div className="p-5 space-y-4">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600">
                        <Truck size={20} />
                      </div>
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Vehicle Info</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Registration:</span>
                        <span className="font-bold text-brand-600">{vehicle.plate}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Brand/Model:</span>
                        <span className="font-bold text-slate-900">Mercedes / Actros</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Vehicle Type:</span>
                        <span className="font-bold text-slate-900">Truck</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Speed Limit:</span>
                        <span className="font-bold text-slate-900">90 km/h</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Calibration:</span>
                        <span className="font-bold text-slate-900">0</span>
                      </div>
                      <div className="flex justify-between items-center text-xs pt-2 border-t border-slate-200">
                        <span className="text-slate-500">Status:</span>
                        <span className={cn(
                          "px-2 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-widest",
                          vehicle.status === 'active' ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500"
                        )}>
                          {vehicle.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100">
                    <div className="flex items-center gap-2 mb-3">
                      <ShieldCheck size={14} className="text-blue-600" />
                      <h4 className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">NTSA Compliance:</h4>
                    </div>
                    <ul className="space-y-2">
                      {[
                        'Chassis number must match logbook',
                        'Speed limiters mandatory for PSVs',
                        'Annual inspection required'
                      ].map((item, i) => (
                        <li key={i} className="text-[10px] text-blue-700 font-medium flex items-start gap-2">
                          <div className="w-1 h-1 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Telematics Device Card */}
              <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                    <Cpu size={16} />
                  </div>
                  <h3 className="text-xs font-bold text-slate-900">Telematics Device</h3>
                </div>
                <div className="p-5">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
                        <Settings size={20} />
                      </div>
                      <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Device Info</h4>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Device ID:</span>
                        <span className="font-bold text-slate-900">635</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Vendor:</span>
                        <span className="font-bold text-slate-900">Hamali Kenya</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Installed:</span>
                        <span className="font-bold text-slate-900">21 Feb 2026</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">Last Service:</span>
                        <span className="font-bold text-slate-900">21 Feb 2026</span>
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
