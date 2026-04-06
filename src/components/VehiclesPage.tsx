import React, { useState } from 'react';
import { StatsGrid, StatItem } from './StatsGrid';
import { ComplianceBanner } from './ComplianceBanner';
import { VehicleDetailView } from './VehicleDetailView';
import { VehicleEditView } from './VehicleEditView';
import { AddVehicleView } from './AddVehicleView';
import { FilterModal } from './FilterModal';
import { MOCK_VEHICLES } from '../constants';
import { 
  Truck, 
  Plus, 
  Download, 
  RefreshCw, 
  MoreHorizontal, 
  Eye, 
  MapPin, 
  Edit2, 
  Trash2,
  FileText,
  Search,
  ChevronLeft,
  Filter,
  Printer,
  BarChart3
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Vehicle, VehicleStatus } from '../types';

const VEHICLE_STATS: StatItem[] = [
  { label: 'Total Vehicles', value: 38, sub: 'Fleet Vehicle Count', icon: Truck, color: 'text-blue-600', bg: 'bg-blue-50', trend: '4.2%' },
  { label: 'Active Vehicles', value: 17, sub: 'Currently Operational', icon: Truck, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '2.1%' },
  { label: 'Inactive Vehicles', value: 20, sub: 'Currently Parked', icon: Truck, color: 'text-amber-600', bg: 'bg-amber-50', trend: '-1.5%' },
  { label: 'Suspended', value: 1, sub: 'Requires Attention', icon: Truck, color: 'text-rose-600', bg: 'bg-rose-50', trend: '0.0%' },
];

export function VehiclesPage() {
  const [mobileTab, setMobileTab] = useState<'stats' | 'registry'>('registry');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [isAddingVehicle, setIsAddingVehicle] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  if (editingVehicle) {
    return (
      <VehicleEditView 
        vehicle={editingVehicle} 
        onBack={() => setEditingVehicle(null)}
        onView={() => {
          setSelectedVehicle(editingVehicle);
          setEditingVehicle(null);
        }}
      />
    );
  }

  if (selectedVehicle) {
    return (
      <VehicleDetailView 
        vehicle={selectedVehicle} 
        onBack={() => setSelectedVehicle(null)} 
        onEdit={() => {
          setEditingVehicle(selectedVehicle);
          setSelectedVehicle(null);
        }}
      />
    );
  }

  if (isAddingVehicle) {
    return (
      <AddVehicleView 
        onBack={() => setIsAddingVehicle(false)} 
      />
    );
  }

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="hidden sm:flex items-center gap-2 text-brand-600 mb-1">
            <Truck size={20} />
            <span className="text-xs font-bold uppercase tracking-wider">Vehicle Management</span>
          </div>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-slate-900">Vehicles</h2>
        </div>

        <div className="flex items-center gap-1.5 lg:gap-3">
          <button className="w-10 h-10 lg:w-auto lg:px-4 lg:py-2.5 flex items-center justify-center bg-blue-600 lg:bg-blue-600 text-white lg:text-white rounded-full lg:rounded-xl text-xs font-bold hover:bg-blue-700 transition-all lg:shadow-lg lg:shadow-blue-500/20" title="Export">
            <Download size={16} className="lg:mr-2" />
            <span className="hidden lg:inline">Export</span>
          </button>
          <button className="w-10 h-10 lg:w-auto lg:px-4 lg:py-2.5 flex items-center justify-center bg-slate-100 lg:bg-white border-none lg:border lg:border-slate-200 text-slate-700 rounded-full lg:rounded-xl text-xs font-bold hover:bg-slate-200 lg:hover:bg-slate-50 transition-all lg:shadow-sm" title="Refresh">
            <RefreshCw size={16} className="text-slate-400 lg:mr-2" />
            <span className="hidden lg:inline">Refresh</span>
          </button>
          <button 
            onClick={() => setIsAddingVehicle(true)}
            className="w-10 h-10 lg:w-auto lg:px-4 lg:py-2.5 flex items-center justify-center bg-brand-600 lg:bg-brand-600 text-white lg:text-white rounded-full lg:rounded-xl text-xs font-bold hover:bg-brand-700 transition-all lg:shadow-lg lg:shadow-brand-500/20" title="Add Vehicle"
          >
            <Plus size={16} className="lg:mr-2" />
            <span className="hidden lg:inline">Add Vehicle</span>
          </button>
        </div>
      </div>

      {/* Compliance Banner */}
      <ComplianceBanner />

      {/* Mobile Tab Switcher */}
      <div className="sm:hidden flex p-1 bg-slate-200/60 rounded-xl w-full">
        <button 
          onClick={() => setMobileTab('stats')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all",
            mobileTab === 'stats' ? "bg-white text-brand-700 shadow-sm" : "text-slate-500"
          )}
        >
          <BarChart3 size={18} />
          Stats
        </button>
        <button 
          onClick={() => setMobileTab('registry')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all",
            mobileTab === 'registry' ? "bg-white text-brand-700 shadow-sm" : "text-slate-500"
          )}
        >
          <FileText size={18} />
          Registry
        </button>
      </div>

      {/* Stats Grid */}
      <div className={cn(
        "sm:block",
        mobileTab === 'stats' ? "block" : "hidden"
      )}>
        <StatsGrid customItems={VEHICLE_STATS} />
      </div>

      {/* Registry Table/List */}
      <div className={cn(
        "card-minimal overflow-hidden sm:block",
        mobileTab === 'registry' ? "block" : "hidden"
      )}>
        <div className="p-4 lg:p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center justify-between w-full sm:w-auto">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-50 text-brand-600 rounded-lg">
                <FileText size={20} />
              </div>
              <h3 className="font-display font-bold text-slate-900">Vehicle Registry</h3>
              <span className="hidden sm:inline-block px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold rounded-full uppercase tracking-tight">
                NTSA TIMS Integrated
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Quick search..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-transparent focus:bg-white focus:border-brand-500/30 rounded-xl text-sm transition-all outline-none"
              />
            </div>
            <button 
              onClick={() => setIsFilterModalOpen(true)}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-all" 
              title="Filter"
            >
              <Filter size={18} />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-all" title="Print Registry">
              <Printer size={18} />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-all">
              <MoreHorizontal size={20} />
            </button>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">#</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Vehicle Details</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Owner</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Certificate</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_VEHICLES.map((vehicle, idx) => (
                <tr key={vehicle.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 text-sm text-slate-400 font-medium">{idx + 1}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-brand-50 text-brand-600 rounded-lg flex items-center justify-center shrink-0">
                        <Truck size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{vehicle.plate}</p>
                        <p className="text-[10px] text-slate-500 font-medium">{vehicle.model}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-600">
                        {vehicle.owner?.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                      </div>
                      <span className="text-sm text-slate-600 font-medium">{vehicle.owner}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight",
                      vehicle.status === 'active' ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"
                    )}>
                      <span className={cn("w-1.5 h-1.5 rounded-full", vehicle.status === 'active' ? "bg-emerald-500" : "bg-slate-400")}></span>
                      {vehicle.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <FileText size={14} />
                      <span className="text-xs font-medium">{vehicle.certificate}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        onClick={() => setSelectedVehicle(vehicle)}
                        className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-all"
                      >
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                        <MapPin size={16} />
                      </button>
                      <button 
                        onClick={() => setEditingVehicle(vehicle)}
                        className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile List View */}
        <div className="md:hidden divide-y divide-slate-100">
          {MOCK_VEHICLES.map((vehicle) => (
            <div key={vehicle.id} className="px-4 py-7 space-y-6 relative overflow-hidden">
              {/* Status Accent Rail */}
              <div className={cn(
                "absolute left-0 top-0 bottom-0 w-0.5",
                vehicle.status === 'active' ? "bg-emerald-500" : "bg-slate-300"
              )} />

              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                    <Truck size={28} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h4 className="text-xl font-display font-bold text-slate-900 tracking-tight leading-none">{vehicle.plate}</h4>
                    <span className={cn(
                      "inline-flex items-center px-2 py-0.5 rounded-lg text-[9px] font-bold uppercase tracking-widest w-fit",
                      vehicle.status === 'active' ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500"
                    )}>
                      {vehicle.status}
                    </span>
                    <p className="text-xs text-slate-500 font-medium">{vehicle.model}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setSelectedVehicle(vehicle)}
                    className="p-2 text-slate-400 hover:text-brand-600 transition-all active:scale-90" 
                    title="View"
                  >
                    <Eye size={18} />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-blue-600 transition-all active:scale-90" title="Track">
                    <MapPin size={18} />
                  </button>
                  <button 
                    onClick={() => setEditingVehicle(vehicle)}
                    className="p-2 text-slate-400 hover:text-amber-600 transition-all active:scale-90" 
                    title="Edit"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-rose-600 transition-all active:scale-90" title="Delete">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 pl-1">
                <div className="space-y-0.5">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Owner</p>
                  <p className="text-xs text-slate-900 font-bold leading-tight">{vehicle.owner}</p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Certificate</p>
                  <p className="text-xs text-slate-900 font-bold leading-tight">{vehicle.certificate}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="p-4 lg:p-6 bg-white border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-500 font-medium">
            Showing <span className="font-bold text-slate-900">1</span> to <span className="font-bold text-slate-900">6</span> of <span className="font-bold text-slate-900">38</span> entries
          </p>
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-white transition-all disabled:opacity-50" disabled>
              <ChevronLeft size={16} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-brand-600 text-white font-bold text-xs shadow-lg shadow-brand-500/20">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 font-bold text-xs hover:bg-white transition-all">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 font-bold text-xs hover:bg-white transition-all">3</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-white transition-all">
              <ChevronLeft size={16} className="rotate-180" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Modal */}
      <FilterModal 
        isOpen={isFilterModalOpen} 
        onClose={() => setIsFilterModalOpen(false)} 
      />
    </div>
  );
}
