import React, { useState } from 'react';
import { 
  Truck, 
  ChevronLeft, 
  Info, 
  AlertCircle, 
  CheckCircle2, 
  Bus, 
  Car, 
  ChevronDown, 
  ChevronUp,
  ShieldCheck,
  Save,
  X,
  LayoutGrid,
  ArrowLeft
} from 'lucide-react';
import { cn } from '../lib/utils';

interface AddVehicleViewProps {
  onBack: () => void;
}

export function AddVehicleView({ onBack }: AddVehicleViewProps) {
  const [selectedType, setSelectedType] = useState('Truck');
  const [isGuidelinesExpanded, setIsGuidelinesExpanded] = useState(false);

  const vehicleTypes = [
    { id: 'Truck', icon: Truck, label: 'Truck' },
    { id: 'Bus', icon: Bus, label: 'Bus' },
    { id: 'Van', icon: LayoutGrid, label: 'Van' },
    { id: 'Car', icon: Car, label: 'Car' },
  ];

  return (
    <div className="space-y-6 w-full pb-10 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-row items-center justify-between gap-3 mb-6 lg:mb-8">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-slate-100 rounded-full transition-all text-slate-600 -ml-2 shrink-0"
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-lg sm:text-2xl font-display font-bold text-slate-900 truncate">Add New Vehicle</h2>
        </div>
        <button 
          onClick={onBack}
          className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-[10px] sm:text-xs font-bold hover:bg-slate-50 transition-all shadow-sm whitespace-nowrap"
        >
          <ArrowLeft size={16} />
          <span className="hidden sm:inline">View All Vehicles</span>
          <span className="sm:hidden">View All</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Guidelines - Top on Mobile, Right on Desktop */}
        <div className="order-1 lg:order-2 lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <button 
              onClick={() => setIsGuidelinesExpanded(!isGuidelinesExpanded)}
              className="w-full p-6 sm:p-8 flex items-center justify-between text-left hover:bg-slate-50/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-50 text-slate-600 rounded-xl">
                  <Info size={20} />
                </div>
                <h3 className="text-lg font-display font-bold text-slate-900">Registration Guidelines</h3>
              </div>
              <div className="lg:hidden">
                {isGuidelinesExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </button>

            <div className={cn(
              "px-6 sm:px-8 pb-8 space-y-8 transition-all duration-300",
              !isGuidelinesExpanded && "hidden lg:block"
            )}>
              <div className="space-y-8 pt-2">
                {/* NTSA Compliance */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-blue-600">
                    <ShieldCheck size={18} />
                    <h4 className="text-xs font-bold uppercase tracking-widest">NTSA Compliance</h4>
                  </div>
                  <ul className="space-y-3">
                    {[
                      'Valid Kenya registration plate required',
                      'Chassis number must match logbook',
                      'Speed limiters mandatory for PSVs',
                      'Annual inspection certificate needed'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                        <span className="text-xs text-slate-600 font-medium leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Important */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-amber-600">
                    <AlertCircle size={18} />
                    <h4 className="text-xs font-bold uppercase tracking-widest">Important</h4>
                  </div>
                  <ul className="space-y-3">
                    {[
                      'Ensure all documents are up to date',
                      'Track device must be installed',
                      'Owner assignment required for tracking'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                        <span className="text-xs text-slate-600 font-medium leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Creation Steps */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2 text-emerald-600">
                    <CheckCircle2 size={18} />
                    <h4 className="text-xs font-bold uppercase tracking-widest">Creation Steps</h4>
                  </div>
                  <ul className="space-y-3">
                    {[
                      'Enter complete vehicle details',
                      'Provide chassis number for ID',
                      'Set appropriate speed limits',
                      'Assign owner and configure device'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                        <span className="text-xs text-slate-600 font-medium leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Left Column: Main Form */}
        <div className="order-2 lg:order-1 lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 sm:p-8 space-y-8">
              {/* Quick Vehicle Type - Integrated */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-display font-bold text-slate-900 uppercase tracking-wider">Quick Vehicle Type</h3>
                  <p className="text-[10px] text-slate-400">Select a category to apply default settings</p>
                </div>
                
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
                  {vehicleTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={cn(
                        "flex items-center justify-center sm:justify-start gap-3 px-4 py-3 rounded-xl border-2 transition-all group",
                        selectedType === type.id 
                          ? "bg-blue-50 border-blue-500 text-blue-600 shadow-sm" 
                          : "bg-slate-50 border-slate-100 text-slate-400 hover:border-slate-200 hover:bg-white"
                      )}
                    >
                      <type.icon size={24} className={cn(
                        "transition-colors shrink-0",
                        selectedType === type.id ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"
                      )} />
                      <span className="text-xs font-bold uppercase tracking-wider">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-px bg-slate-100 w-full" />

              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="text-lg font-display font-bold text-slate-900">Vehicle Information</h3>
                  <p className="text-xs text-slate-400">Enter the basic identification details for the vehicle</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Brand <span className="text-rose-500">*</span></label>
                  <input type="text" placeholder="Enter vehicle brand" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Model <span className="text-rose-500">*</span></label>
                  <input type="text" placeholder="Enter vehicle model" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Plate Number <span className="text-rose-500">*</span></label>
                  <input type="text" placeholder="Enter plate number" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-sm" />
                  <p className="text-[10px] text-slate-400 font-medium ml-1">Format: KXX 000X (Kenya registration)</p>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Chassis Number <span className="text-rose-500">*</span></label>
                  <input type="text" placeholder="Enter chassis number" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-sm" />
                  <p className="text-[10px] text-slate-400 font-medium ml-1">17-character VIN (Vehicle Identification Number)</p>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Speed Limit (km/h)</label>
                  <input type="number" placeholder="Enter speed limit (20-200 km/h)" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Calibration</label>
                  <input type="text" placeholder="Enter calibration value" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Status</label>
                  <div className="relative">
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-sm appearance-none cursor-pointer">
                      <option>Inactive</option>
                      <option>Active</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Details</label>
                <textarea rows={3} placeholder="Enter additional vehicle details" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all text-sm resize-none" />
              </div>
            </div>

              {/* Footer Actions Inside Card */}
              <div className="pt-6 flex flex-row items-center justify-end gap-3">
                <button 
                  onClick={onBack}
                  className="flex-1 sm:flex-none px-8 py-2.5 text-slate-500 font-bold text-xs hover:bg-slate-100 rounded-full transition-all border border-slate-100 sm:border-none"
                >
                  Cancel
                </button>
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-10 py-2.5 bg-emerald-600 text-white rounded-full text-xs font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-500/20">
                  <Save size={18} />
                  <span className="truncate">Create Vehicle</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
