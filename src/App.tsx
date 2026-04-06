import React, { useState } from 'react';
import { Sidebar, BottomNav, MobileMenu } from './components/Navigation';
import { Header } from './components/Header';
import { StatsGrid } from './components/StatsGrid';
import { FleetMap } from './components/FleetMap';
import { FleetList } from './components/FleetList';
import { VehiclesPage } from './components/VehiclesPage';
import { GeofencingPage } from './components/GeofencingPage';
import { DriversPage } from './components/DriversPage';
import { OwnersPage } from './components/OwnersPage';
import { DevicesPage } from './components/DevicesPage';
import { CertificatesPage } from './components/CertificatesPage';
import { ReportsPage } from './components/ReportsPage';
import { AlertsIncidentsPage } from './components/AlertsIncidentsPage';
import { FilterModal } from './components/FilterModal';
import { MOCK_VEHICLES, MOCK_STATS } from './constants';
import { Map as MapIcon, BarChart3, RefreshCw, Download, Filter } from 'lucide-react';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('dashboard');
  const [mobileView, setMobileView] = useState<'map' | 'stats'>('stats');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);

  const renderContent = () => {
    if (activeNav === 'vehicles') {
      return <VehiclesPage />;
    }

    if (activeNav === 'geofencing') {
      return <GeofencingPage />;
    }

    if (activeNav === 'drivers') {
      return <DriversPage />;
    }

    if (activeNav === 'owners') {
      return <OwnersPage />;
    }

    if (activeNav === 'devices') {
      return <DevicesPage />;
    }

    if (activeNav === 'certificates') {
      return <CertificatesPage />;
    }

    if (activeNav === 'reports') {
      return <ReportsPage />;
    }

    if (activeNav === 'alerts') {
      return <AlertsIncidentsPage />;
    }

    return (
      <>
        {/* Dashboard Header */}
        <div className={cn(
          "flex flex-row lg:items-center justify-between gap-4",
          mobileView === 'map' && "p-4 lg:p-0"
        )}>
          <div>
            <h2 className="text-xl lg:text-3xl font-display font-bold text-slate-900">Vehicle Tracking</h2>
            <p className="text-[10px] lg:text-sm text-slate-500 font-medium mt-1 flex items-center gap-2">
              <span className="hidden sm:inline">Last updated • 10:58 AM</span>
              <span className="sm:hidden">10:58 AM</span>
            </p>
          </div>

          <div className="flex items-center gap-1.5 lg:gap-3">
            <button 
              onClick={() => setIsFilterModalOpen(true)}
              className="flex-none w-10 h-10 lg:w-auto flex items-center justify-center lg:min-w-[140px] lg:py-2.5 bg-emerald-600 lg:bg-emerald-600 text-white lg:text-white rounded-full lg:rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all lg:shadow-lg lg:shadow-emerald-500/20"
            >
              <Filter size={16} className="lg:mr-2" />
              <span className="hidden lg:inline">Filter</span>
            </button>
            <button className="flex-none w-10 h-10 lg:w-auto flex items-center justify-center lg:min-w-[140px] lg:py-2.5 bg-blue-600 lg:bg-blue-600 text-white lg:text-white rounded-full lg:rounded-xl text-xs font-bold hover:bg-blue-700 transition-all lg:shadow-lg lg:shadow-blue-500/20">
              <Download size={16} className="lg:mr-2" />
              <span className="hidden lg:inline">Export</span>
            </button>
            <button className="flex-none w-10 h-10 lg:w-auto flex items-center justify-center lg:min-w-[140px] lg:py-2.5 bg-slate-100 lg:bg-white border-none lg:border lg:border-slate-200 text-slate-700 rounded-full lg:rounded-xl text-xs font-bold hover:bg-slate-200 lg:hover:bg-slate-50 transition-all lg:shadow-sm">
              <RefreshCw size={16} className="text-slate-400 lg:mr-2" />
              <span className="hidden lg:inline">Refresh</span>
            </button>
          </div>
        </div>

        {/* Stats Section (Desktop always above) */}
        <div className="hidden lg:block">
          <StatsGrid stats={MOCK_STATS} />
        </div>

        {/* Mobile View Toggle */}
        <div className={cn(
          "lg:hidden flex p-1 bg-slate-200/60 rounded-xl w-full",
          mobileView === 'map' && "mx-4 w-[calc(100%-2rem)] mb-4"
        )}>
          <button 
            onClick={() => setMobileView('stats')}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all",
              mobileView === 'stats' ? "bg-white text-brand-700 shadow-sm" : "text-slate-500"
            )}
          >
            <BarChart3 size={18} />
            Stats
          </button>
          <button 
            onClick={() => setMobileView('map')}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold transition-all",
              mobileView === 'map' ? "bg-white text-brand-700 shadow-sm" : "text-slate-500"
            )}
          >
            <MapIcon size={18} />
            Map
          </button>
        </div>

        {/* Stats Section (Mobile only when active) */}
        <div className={cn(
          "lg:hidden",
          mobileView === 'stats' ? "block" : "hidden"
        )}>
          <StatsGrid stats={MOCK_STATS} />
        </div>

        {/* Main Dashboard Area - Combined Card */}
        <div className={cn(
          "overflow-hidden p-0",
          mobileView === 'stats' ? "hidden lg:block card-minimal h-[500px] lg:flex-1 lg:min-h-0" : "block flex-1 lg:card-minimal lg:h-auto lg:flex-1 lg:min-h-0"
        )}>
          <div className="flex flex-col lg:flex-row h-full">
            {/* List Container (Left side) - Hidden on mobile, shown on desktop */}
            <div className="hidden lg:flex w-full lg:w-80 xl:w-96 border-r border-slate-100 h-full flex-col">
              <FleetList 
                vehicles={MOCK_VEHICLES} 
                onSelect={setSelectedVehicleId} 
                selectedId={selectedVehicleId || undefined}
                compact
              />
            </div>

            {/* Map Container (Right side) */}
            <div className={cn(
              "flex-1 h-full relative",
              mobileView === 'map' ? "block" : "hidden lg:block"
            )}>
              <FleetMap 
                vehicles={MOCK_VEHICLES} 
                selectedId={selectedVehicleId}
                onSelect={setSelectedVehicleId}
              />
            </div>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      {/* Desktop Sidebar */}
      <Sidebar activeId={activeNav} onSelect={setActiveNav} />

      {/* Main Content */}
      <main className={cn(
        "flex-1 flex flex-col min-w-0 h-full overflow-hidden",
        mobileView === 'stats' ? "pb-24 lg:pb-0" : "pb-0"
      )}>
        <Header onMenuClick={() => setIsMobileMenuOpen(true)} />

        <div className={cn(
          "max-w-[1600px] mx-auto w-full flex-1 flex flex-col overflow-y-auto",
          mobileView === 'stats' ? "p-2 lg:p-8 space-y-4 lg:space-y-8" : "p-0 lg:p-8 lg:space-y-8"
        )}>
          {renderContent()}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav activeId={activeNav} onSelect={setActiveNav} />

      {/* Mobile Full-screen Menu */}
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
        activeId={activeNav} 
        onSelect={setActiveNav} 
      />

      {/* Filter Modal */}
      <FilterModal 
        isOpen={isFilterModalOpen} 
        onClose={() => setIsFilterModalOpen(false)} 
      />
    </div>
  );
}
