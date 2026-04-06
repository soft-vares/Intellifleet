import React from 'react';
import { X, Filter, Search, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FilterModal({ isOpen, onClose }: FilterModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] z-[100]"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 flex items-end sm:items-center justify-center z-[101] pointer-events-none p-0 sm:p-4">
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-lg bg-white rounded-t-[32px] sm:rounded-[24px] shadow-2xl pointer-events-auto flex flex-col max-h-[90vh] overflow-hidden"
            >
              {/* Mobile Handle */}
              <div className="sm:hidden flex justify-center py-3 shrink-0">
                <div className="w-12 h-1.5 bg-slate-200 rounded-full" />
              </div>

              {/* Header */}
              <div className="px-6 py-4 flex items-center justify-between border-b border-slate-100 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="text-slate-900">
                    <Filter size={20} className="stroke-[2.5px]" />
                  </div>
                  <h2 className="text-xl font-display font-bold text-slate-900 tracking-tight">Filter Vehicles</h2>
                </div>
                <button 
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
                {/* Plate Number */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">Plate Number</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Search plate number..."
                      className="w-full px-4 py-3.5 bg-slate-50 border border-slate-100 focus:bg-white focus:border-blue-500/30 focus:ring-4 focus:ring-blue-500/5 rounded-xl text-sm transition-all outline-none placeholder:text-slate-400 font-medium"
                    />
                  </div>
                </div>

                {/* Owner */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">Owner</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Search owner..."
                      className="w-full px-4 py-3.5 bg-slate-50 border border-slate-100 focus:bg-white focus:border-blue-500/30 focus:ring-4 focus:ring-blue-500/5 rounded-xl text-sm transition-all outline-none placeholder:text-slate-400 font-medium"
                    />
                  </div>
                </div>

                {/* Status */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">Status</label>
                  <div className="relative">
                    <select className="w-full px-4 py-3.5 bg-slate-50 border border-slate-100 focus:bg-white focus:border-blue-500/30 focus:ring-4 focus:ring-blue-500/5 rounded-xl text-sm transition-all outline-none font-medium text-slate-700 appearance-none cursor-pointer">
                      <option>All Status</option>
                      <option>Moving</option>
                      <option>Idle</option>
                      <option>Offline</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Certificate */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">Certificate</label>
                  <div className="relative">
                    <select className="w-full px-4 py-3.5 bg-slate-50 border border-slate-100 focus:bg-white focus:border-blue-500/30 focus:ring-4 focus:ring-blue-500/5 rounded-xl text-sm transition-all outline-none font-medium text-slate-700 appearance-none cursor-pointer">
                      <option>All Certificates</option>
                      <option>Valid</option>
                      <option>Expired</option>
                      <option>Pending</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-slate-100 bg-white shrink-0 flex gap-3">
                <button 
                  onClick={onClose}
                  className="flex-1 flex items-center justify-center gap-2 py-4 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all active:scale-95"
                >
                  <X size={18} className="text-slate-400 border border-slate-300 rounded-full p-0.5" />
                  Clear
                </button>
                <button 
                  onClick={onClose}
                  className="flex-[1.5] flex items-center justify-center gap-2 py-4 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                >
                  <Search size={18} />
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
