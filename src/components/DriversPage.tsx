import React, { useState } from 'react';
import { 
  User, 
  Users, 
  FileCheck, 
  AlertTriangle, 
  Truck,
  Search, 
  Filter, 
  Download, 
  RefreshCw, 
  Plus,
  MoreVertical,
  Eye,
  Edit2,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

import { DriverDetailView } from './DriverDetailView';
import { DriverEditView } from './DriverEditView';
import { AddDriverView } from './AddDriverView';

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

const MOCK_DRIVERS: Driver[] = [
  { 
    id: '1', 
    name: 'John Doe', 
    email: 'john@example.com', 
    phone: '+254 712 345 678', 
    status: 'Active',
    experience: '5 Years',
    licenseNumber: 'DL-12345678',
    licenseExpiry: '2028-12-12',
    createdDate: '10 Mar 2026'
  },
  { 
    id: '2', 
    name: 'Jane Smith', 
    email: 'jane@example.com', 
    phone: '+254 723 456 789', 
    status: 'Active',
    experience: '3 Years',
    licenseNumber: 'DL-87654321',
    licenseExpiry: '2027-05-20',
    createdDate: '11 Mar 2026'
  },
  { 
    id: '3', 
    name: 'Robert Wilson', 
    email: 'robert@example.com', 
    phone: '+254 734 567 890', 
    status: 'Inactive',
    experience: '8 Years',
    licenseNumber: 'DL-11223344',
    licenseExpiry: '2026-11-30',
    createdDate: '12 Mar 2026'
  },
];

const DRIVER_STATS = [
  { label: 'Total Drivers', value: '124', sub: 'All registered drivers', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+12%' },
  { label: 'Active Drivers', value: '98', sub: 'Currently on duty', icon: User, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '82%' },
  { label: 'Inactive Drivers', value: '26', sub: 'Off duty/Suspended', icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50', trend: '-4%' },
  { label: 'Verified', value: '112', sub: 'NTSA compliant', icon: FileCheck, color: 'text-amber-600', bg: 'bg-amber-50', trend: '90%' },
];

export function DriversPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null);
  const [editingDriverId, setEditingDriverId] = useState<string | null>(null);

  const selectedDriver = MOCK_DRIVERS.find(d => d.id === selectedDriverId);
  const editingDriver = MOCK_DRIVERS.find(d => d.id === editingDriverId);

  if (editingDriver) {
    return (
      <DriverEditView 
        driver={editingDriver} 
        onBack={() => setEditingDriverId(null)} 
        onView={() => {
          setSelectedDriverId(editingDriverId);
          setEditingDriverId(null);
        }}
      />
    );
  }

  if (selectedDriver) {
    return (
      <DriverDetailView 
        driver={selectedDriver} 
        onBack={() => setSelectedDriverId(null)} 
        onEdit={() => {
          setEditingDriverId(selectedDriverId);
          setSelectedDriverId(null);
        }}
      />
    );
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl lg:text-3xl font-display font-bold text-slate-900">Drivers Management</h2>
          <p className="hidden lg:flex text-[10px] lg:text-sm text-slate-500 font-medium mt-1 items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            <span>Manage your fleet drivers and compliance</span>
          </p>
        </div>

        <div className="flex items-center gap-2 lg:gap-3">
          <button className="w-10 h-10 lg:w-auto lg:h-auto lg:px-4 lg:py-2.5 flex items-center justify-center gap-2 bg-slate-100 lg:bg-white border-none lg:border lg:border-slate-200 text-slate-700 rounded-full lg:rounded-xl text-xs font-bold hover:bg-slate-200 transition-all lg:shadow-sm">
            <RefreshCw size={16} className="text-slate-400" />
            <span className="hidden lg:inline">Refresh</span>
          </button>
          <button className="w-10 h-10 lg:w-auto lg:h-auto lg:px-4 lg:py-2.5 flex items-center justify-center gap-2 bg-emerald-600 lg:bg-emerald-600 text-white lg:text-white rounded-full lg:rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all lg:shadow-lg lg:shadow-emerald-500/20">
            <Download size={16} />
            <span className="hidden lg:inline">Export CSV</span>
          </button>
          <button className="w-10 h-10 lg:w-auto lg:h-auto lg:px-4 lg:py-2.5 flex items-center justify-center gap-2 bg-blue-600 lg:bg-blue-600 text-white lg:text-white rounded-full lg:rounded-xl text-xs font-bold hover:bg-blue-700 transition-all lg:shadow-lg lg:shadow-blue-500/20">
            <Plus size={16} />
            <span className="hidden lg:inline">Add Driver</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {DRIVER_STATS.map((stat, i) => (
          <div key={i} className="bg-white p-5 lg:p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">{stat.value}</span>
                </div>
              </div>
              <div className={cn("p-3 rounded-xl transition-colors", stat.bg, stat.color)}>
                <stat.icon size={20} />
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
              <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wide">{stat.sub}</p>
              <span className={cn(
                "px-2 py-0.5 rounded-full text-[9px] font-bold",
                stat.trend.startsWith('+') ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
              )}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Driver Registry Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Table Header */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Users size={18} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Driver Registry</h3>
              <p className="text-[10px] text-slate-500 font-medium">Manage all registered drivers</p>
            </div>
          </div>
          
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input 
              type="text"
              placeholder="Search drivers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">#</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Driver Details</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Contact Information</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_DRIVERS.map((driver, index) => (
                <tr key={driver.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 text-sm font-medium text-slate-400">{index + 1}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs border border-slate-200">
                        {getInitials(driver.name)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{driver.name}</p>
                        <p className="text-[10px] font-medium text-slate-500">License: {driver.licenseNumber}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                        {driver.phone}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        {driver.email}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 w-fit",
                      driver.status === 'Active' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                    )}>
                      <span className={cn("w-1.5 h-1.5 rounded-full", driver.status === 'Active' ? "bg-emerald-600" : "bg-amber-600")}></span>
                      {driver.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => setSelectedDriverId(driver.id)}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                        title="View"
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        onClick={() => setEditingDriverId(driver.id)}
                        className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile List View */}
        <div className="lg:hidden divide-y divide-slate-100">
          {MOCK_DRIVERS.map((driver) => (
            <div key={driver.id} className="p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs border border-slate-200 shrink-0">
                  {getInitials(driver.name)}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{driver.name}</p>
                  <div className="flex flex-col gap-1 mt-0.5">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[9px] font-bold w-fit",
                      driver.status === 'Active' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                    )}>
                      {driver.status}
                    </span>
                    <p className="text-[10px] font-medium text-slate-500">License: {driver.licenseNumber}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button 
                  onClick={() => setSelectedDriverId(driver.id)}
                  className="p-2 text-slate-400 hover:text-blue-600 transition-all"
                  title="View Details"
                >
                  <Eye size={16} />
                </button>
                <button 
                  onClick={() => setEditingDriverId(driver.id)}
                  className="p-2 text-slate-400 hover:text-emerald-600 transition-all"
                  title="Edit Driver"
                >
                  <Edit2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
