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
  ArrowRight,
  ArrowLeft
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

import { OwnerDetailView } from './OwnerDetailView';
import { OwnerEditView } from './OwnerEditView';
import { AddOwnerView } from './AddOwnerView';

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

const MOCK_OWNERS: Owner[] = [
  { 
    id: '1', 
    name: 'test owner', 
    ownerId: '7809098',
    email: 'test_owner@gmail.com',
    phone: '7809098',
    status: 'Inactive',
    type: 'Personal',
    experience: '5 Years',
    licenseNumber: 'DL-7809098',
    licenseExpiry: '2028-12-12',
    createdDate: '10 Mar 2026'
  },
  { 
    id: '2', 
    name: 'georgi', 
    ownerId: '11223344',
    email: 'testbiz@test.com',
    phone: '0711223344',
    status: 'Inactive',
    type: 'Business',
    experience: '3 Years',
    licenseNumber: 'DL-11223344',
    licenseExpiry: '2027-05-20',
    createdDate: '11 Mar 2026'
  },
  { 
    id: '3', 
    name: 'Test Owner Personal 2', 
    ownerId: '99887768',
    email: 'testpersonal2@test.com',
    phone: '0798765433',
    status: 'Inactive',
    type: 'Personal',
    experience: '2 Years',
    licenseNumber: 'DL-99887768',
    licenseExpiry: '2029-01-15',
    createdDate: '12 Mar 2026'
  },
  { 
    id: '4', 
    name: 'Test Owner Personal', 
    ownerId: '99887766',
    email: 'testpersonal@test.com',
    phone: '0798765432',
    status: 'Inactive',
    type: 'Personal',
    experience: '8 Years',
    licenseNumber: 'DL-99887766',
    licenseExpiry: '2026-11-30',
    createdDate: '13 Mar 2026'
  },
  { 
    id: '5', 
    name: 'Wachira', 
    ownerId: '22211133',
    email: 'wachira@test.com',
    phone: '0722222000',
    status: 'Inactive',
    type: 'Personal',
    experience: '10 Years',
    licenseNumber: 'DL-22211133',
    licenseExpiry: '2030-04-12',
    createdDate: '14 Mar 2026'
  },
  { 
    id: '6', 
    name: 'Zenko Kenya LTD', 
    ownerId: '33333312',
    email: 'ali@zenko.com',
    phone: '733333129',
    status: 'Inactive',
    type: 'Personal',
    experience: 'N/A',
    licenseNumber: 'DL-33333312',
    licenseExpiry: '2028-08-22',
    createdDate: '15 Mar 2026'
  },
  { 
    id: '7', 
    name: 'hamali Kenya', 
    ownerId: '22476999',
    email: 'admin@hamalikenya.com',
    phone: '722476999',
    status: 'Inactive',
    type: 'Personal',
    experience: 'N/A',
    licenseNumber: 'DL-22476999',
    licenseExpiry: '2027-10-10',
    createdDate: '16 Mar 2026'
  },
  { 
    id: '8', 
    name: 'khalil rashid', 
    ownerId: '20700887',
    email: 'khalil@rashidmir.com',
    phone: '720700887',
    status: 'Inactive',
    type: 'Personal',
    experience: '4 Years',
    licenseNumber: 'DL-20700887',
    licenseExpiry: '2028-03-05',
    createdDate: '17 Mar 2026'
  },
  { 
    id: '9', 
    name: 'Karama Ahmed', 
    ownerId: '72434831',
    email: 'karamaahmed3@gmail.com',
    phone: '722893320',
    status: 'Inactive',
    type: 'Personal',
    experience: '6 Years',
    licenseNumber: 'DL-72434831',
    licenseExpiry: '2029-06-20',
    createdDate: '18 Mar 2026'
  },
  { 
    id: '10', 
    name: 'JAMES OBONYO', 
    ownerId: '71717119',
    email: 'jamesobonyo@gmail.com',
    phone: '0717171190',
    status: 'Inactive',
    type: 'Personal',
    experience: '12 Years',
    licenseNumber: 'DL-71717119',
    licenseExpiry: '2031-01-01',
    createdDate: '19 Mar 2026'
  },
];

const OWNER_STATS = [
  { label: 'Total Owners', value: '51', sub: 'All Owner Records', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', trend: 'ISO 39001' },
  { label: 'Active Owners', value: '48', sub: 'Currently Operational', icon: User, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '100%' },
  { label: 'Inactive Owners', value: '3', sub: 'Not Operational', icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50', trend: 'NTSA' },
  { label: 'Total Vehicles', value: '37', sub: 'Owner Fleet Size', icon: Truck, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'Fleet Size' },
];

export function OwnersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [phoneQuery, setPhoneQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [showFilters, setShowFilters] = useState(true);
  const [selectedOwnerId, setSelectedOwnerId] = useState<string | null>(null);
  const [editingOwnerId, setEditingOwnerId] = useState<string | null>(null);
  const [isAddingOwner, setIsAddingOwner] = useState(false);
  const [activeTab, setActiveTab] = useState<'stats' | 'registry'>('registry');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const selectedOwner = MOCK_OWNERS.find(d => d.id === selectedOwnerId);
  const editingOwner = MOCK_OWNERS.find(d => d.id === editingOwnerId);

  if (isAddingOwner) {
    return (
      <AddOwnerView 
        onBack={() => setIsAddingOwner(false)}
        onSuccess={() => {
          setIsAddingOwner(false);
        }}
      />
    );
  }

  if (editingOwner) {
    return (
      <OwnerEditView 
        owner={editingOwner} 
        onBack={() => setEditingOwnerId(null)} 
        onView={() => {
          setSelectedOwnerId(editingOwnerId);
          setEditingOwnerId(null);
        }}
      />
    );
  }

  if (selectedOwner) {
    return (
      <OwnerDetailView 
        owner={selectedOwner} 
        onBack={() => setSelectedOwnerId(null)} 
        onEdit={() => {
          setEditingOwnerId(selectedOwnerId);
          setSelectedOwnerId(null);
        }}
      />
    );
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="flex flex-col gap-4 lg:gap-8 pb-20 lg:pb-0">
      {/* Header */}
      <div className="flex flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button className="lg:hidden p-2 bg-white border border-slate-200 text-slate-600 rounded-lg shadow-sm active:scale-95 transition-all">
            <ArrowLeft size={18} strokeWidth={2.5} />
          </button>
          <div>
            <h2 className="text-xl lg:text-3xl font-display font-bold text-slate-900">Owner Registry</h2>
            <p className="hidden lg:flex text-[10px] lg:text-sm text-slate-500 font-medium mt-1 items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
              <span>NTSA Compliant Owner Management System</span>
              <span className="hidden sm:inline">•</span>
              <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full text-[8px] font-bold uppercase tracking-wider">ISO 39001</span>
              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full text-[8px] font-bold uppercase tracking-wider">NTSA</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:gap-3">
          <button className="flex items-center justify-center w-10 h-10 lg:w-auto lg:px-4 lg:py-2.5 bg-slate-100 lg:bg-white border-none lg:border lg:border-slate-200 text-slate-700 rounded-full lg:rounded-xl text-xs font-bold hover:bg-slate-200 transition-all lg:shadow-sm">
            <RefreshCw size={16} className="text-slate-400" />
            <span className="hidden lg:inline ml-2">Refresh</span>
          </button>
          <button className="flex items-center justify-center w-10 h-10 lg:w-auto lg:px-4 lg:py-2.5 bg-emerald-600 lg:bg-emerald-600 text-white lg:text-white rounded-full lg:rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all lg:shadow-lg lg:shadow-emerald-500/20">
            <Download size={16} />
            <span className="hidden lg:inline ml-2">Export CSV</span>
          </button>
          <button 
            onClick={() => setIsAddingOwner(true)}
            className="flex items-center justify-center w-10 h-10 lg:w-auto lg:px-4 lg:py-2.5 bg-blue-600 lg:bg-blue-600 text-white lg:text-white rounded-full lg:rounded-xl text-xs font-bold hover:bg-blue-700 transition-all lg:shadow-lg lg:shadow-blue-500/20"
          >
            <Plus size={16} />
            <span className="hidden lg:inline ml-2">Add Owner</span>
          </button>
        </div>
      </div>

      {/* Mobile Tabs */}
      <div className="lg:hidden flex p-1 bg-slate-100 rounded-xl">
        <button 
          onClick={() => setActiveTab('stats')}
          className={cn(
            "flex-1 py-2 text-xs font-bold rounded-lg transition-all",
            activeTab === 'stats' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
          )}
        >
          Stats
        </button>
        <button 
          onClick={() => setActiveTab('registry')}
          className={cn(
            "flex-1 py-2 text-xs font-bold rounded-lg transition-all",
            activeTab === 'registry' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
          )}
        >
          Owner Registry
        </button>
      </div>

      {/* Stats Grid */}
      <div className={cn(
        "grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6",
        activeTab !== 'stats' && "hidden lg:grid"
      )}>
        {OWNER_STATS.map((stat, i) => (
          <div key={i} className="bg-white p-5 lg:p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">{stat.value}</span>
                  <span className="text-[10px] font-medium text-slate-400">registered</span>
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
                stat.trend === '100%' || stat.trend === 'ISO 39001' || stat.trend === 'Fleet Size' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
              )}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Section - Floating on Mobile */}
      <AnimatePresence>
        {(showFilters && (activeTab === 'registry' || typeof window !== 'undefined' && window.innerWidth >= 1024)) && (
          <motion.div 
            initial={typeof window !== 'undefined' && window.innerWidth < 1024 ? { opacity: 0, y: 100 } : { opacity: 1 }}
            animate={typeof window !== 'undefined' && window.innerWidth < 1024 ? { opacity: 1, y: 0 } : { opacity: 1 }}
            exit={typeof window !== 'undefined' && window.innerWidth < 1024 ? { opacity: 0, y: 100 } : { opacity: 1 }}
            className={cn(
              "bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden",
              "lg:block",
              isFilterModalOpen ? "fixed inset-x-4 bottom-24 z-50 lg:relative lg:inset-auto lg:bottom-auto lg:z-auto" : "hidden lg:block"
            )}
          >
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2">
                <Filter size={16} className="text-slate-400" />
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Filter Owners</h3>
              </div>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setPhoneQuery('');
                  setStatusFilter('All Status');
                  setTypeFilter('All Types');
                  if (typeof window !== 'undefined' && window.innerWidth < 1024) setIsFilterModalOpen(false);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 text-slate-500 rounded-lg text-[10px] font-bold hover:bg-slate-50 transition-all"
              >
                <RefreshCw size={12} />
                Clear All
              </button>
            </div>
            
            <div className="p-4 flex flex-col lg:flex-row lg:items-end gap-4 lg:gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 flex-1">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Owner Name</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={12} />
                    <input 
                      type="text"
                      placeholder="Search owner name..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Phone / Email</label>
                  <input 
                    type="text"
                    placeholder="Search phone, email..."
                    value={phoneQuery}
                    onChange={(e) => setPhoneQuery(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Status</label>
                  <select 
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                  >
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Type</label>
                  <select 
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                  >
                    <option>All Types</option>
                    <option>Personal</option>
                    <option>Business</option>
                  </select>
                </div>
              </div>

              <div className="shrink-0">
                <button 
                  onClick={() => setIsFilterModalOpen(false)}
                  className="w-full lg:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg text-[11px] font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-500/10 flex items-center justify-center gap-2 h-[34px]"
                >
                  <Search size={14} />
                  Apply Filters
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Owner Registry Section */}
      <div className={cn(
        "bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden",
        activeTab !== 'registry' && "hidden lg:block"
      )}>
        {/* Table Header */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Users size={18} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Owner Registry</h3>
              <p className="text-[10px] text-slate-500 font-medium">NTSA TIMS Integrated</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Show:</span>
            <select className="px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold outline-none">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">entries</span>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">#</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Owner Details</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Contact Information</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Type</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_OWNERS.map((owner, index) => (
                <tr key={owner.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 text-sm font-medium text-slate-400">{index + 1}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs border border-slate-200">
                        {getInitials(owner.name)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{owner.name}</p>
                        <p className="text-[10px] font-medium text-slate-500"># ID: {owner.ownerId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                        <RefreshCw size={12} className="text-slate-400 rotate-90" />
                        {owner.phone}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Download size={12} className="rotate-180" />
                        {owner.email}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 w-fit",
                      owner.status === 'Active' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                    )}>
                      <span className={cn("w-1.5 h-1.5 rounded-full", owner.status === 'Active' ? "bg-emerald-600" : "bg-amber-600")}></span>
                      {owner.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                      <User size={14} className="text-slate-400" />
                      {owner.type}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => setSelectedOwnerId(owner.id)}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                        title="View"
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        onClick={() => setEditingOwnerId(owner.id)}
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
          {MOCK_OWNERS.map((owner) => (
            <div key={owner.id} className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs border border-slate-200">
                    {getInitials(owner.name)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{owner.name}</p>
                    <p className="text-[10px] font-medium text-slate-500"># ID: {owner.ownerId}</p>
                  </div>
                </div>
                <span className={cn(
                  "px-2 py-0.5 rounded-full text-[9px] font-bold",
                  owner.status === 'Active' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                )}>
                  {owner.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-xl">
                <div className="space-y-1">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Contact</p>
                  <p className="text-[10px] font-medium text-slate-700 truncate">{owner.phone}</p>
                  <p className="text-[10px] text-slate-500 truncate">{owner.email}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Type</p>
                  <p className="text-[10px] font-bold text-slate-600">{owner.type}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button 
                  onClick={() => setSelectedOwnerId(owner.id)}
                  className="p-2 text-slate-400 hover:text-blue-600 transition-all"
                  title="View Details"
                >
                  <Eye size={16} />
                </button>
                <button 
                  onClick={() => setEditingOwnerId(owner.id)}
                  className="p-2 text-slate-400 hover:text-emerald-600 transition-all"
                  title="Edit Owner"
                >
                  <Edit2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="p-5 border-t border-slate-100 bg-slate-50/30">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[10px] text-slate-500 font-medium text-center sm:text-left">
              Showing <span className="font-bold text-slate-900">1</span> to <span className="font-bold text-slate-900">10</span> of <span className="font-bold text-slate-900">51</span> entries
            </p>
            <div className="flex items-center justify-center gap-1">
              <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-white transition-all disabled:opacity-50" disabled>
                <ChevronRight size={14} className="rotate-180" />
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-600 text-white font-bold text-[10px] shadow-lg shadow-blue-500/20">1</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 font-bold text-[10px] hover:bg-white transition-all">2</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 font-bold text-[10px] hover:bg-white transition-all">3</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-white transition-all">
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Floating Filter Button for Mobile */}
      {activeTab === 'registry' && (
        <button 
          onClick={() => setIsFilterModalOpen(!isFilterModalOpen)}
          className="lg:hidden fixed bottom-24 right-6 w-12 h-12 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center z-[60] active:scale-95 transition-all"
        >
          {isFilterModalOpen ? <Plus className="rotate-45" size={20} /> : <Filter size={20} />}
        </button>
      )}

      {/* Mobile Filter Overlay */}
      <AnimatePresence>
        {isFilterModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsFilterModalOpen(false)}
            className="lg:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[40]"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
