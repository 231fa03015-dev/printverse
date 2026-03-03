/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, FileText, Download, Phone, Share2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OrderDetailDrawerProps {
  order: any | null;
  onClose: () => void;
}

const OrderDetailDrawer: React.FC<OrderDetailDrawerProps> = ({ order, onClose }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'files'>('details');

  if (!order) return null;

  const stages = [
    { label: 'ORDER RECEIVED', status: 'QUEUED', index: 0 },
    { label: 'SPECS CONFIRMED', status: 'CONFIRMED', index: 1 },
    { label: 'IN PRODUCTION', status: 'PRINTING', index: 2 },
    { label: 'FINISHING', status: 'FINISHING', index: 3 },
    { label: 'QUALITY CHECK', status: 'QC', index: 4 },
    { label: 'READY FOR PICKUP', status: 'READY', index: 5 },
    { label: 'COMPLETED', status: 'COMPLETED', index: 6 },
  ];

  const currentStageIndex = order.stageIndex || 0;

  return (
    <AnimatePresence>
      {order && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-[500px] bg-[#F5F3EF] shadow-2xl flex flex-col h-full overflow-hidden border-l border-[#E0DDD7]"
          >
            {/* Header */}
            <div className="p-10 bg-white border-b border-[#E0DDD7] flex items-center justify-between">
              <div>
                <h2 className="font-mono font-bold text-xl text-signal-red uppercase tracking-tight">{order.orderId}</h2>
                <div className="flex items-center gap-4 mt-2">
                  <span className="font-mono text-[10px] text-ink/40 uppercase tracking-widest">PLACED: {new Date(order.createdAt?.seconds * 1000).toLocaleDateString()}</span>
                  <span className="font-mono text-[10px] text-ink/40 uppercase tracking-widest">DUE: {new Date(order.dueDate?.seconds * 1000).toLocaleDateString()}</span>
                </div>
              </div>
              <button onClick={onClose} className="p-2 text-ink/40 hover:text-ink transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-10 space-y-12">
              {/* Stepper */}
              <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E0DDD7]">
                {stages.map((stage, i) => {
                  const isCompleted = i < currentStageIndex;
                  const isCurrent = i === currentStageIndex;
                  return (
                    <div key={i} className="flex items-start gap-6 relative">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 ${isCompleted ? 'bg-emerald-500 text-white' : isCurrent ? 'bg-signal-red text-white' : 'bg-white border-2 border-[#E0DDD7] text-ink/20'}`}>
                        {isCompleted ? <CheckCircle2 className="w-3 h-3" /> : isCurrent ? <div className="w-2 h-2 rounded-full bg-white animate-pulse" /> : <div className="w-1.5 h-1.5 rounded-full bg-current" />}
                      </div>
                      <div>
                        <p className={`font-sans font-bold text-xs uppercase tracking-tight ${isCompleted || isCurrent ? 'text-ink' : 'text-ink/40'}`}>{stage.label}</p>
                        {isCurrent && <p className="font-mono text-[9px] text-signal-red uppercase tracking-widest mt-1">LIVE · UPDATED JUST NOW</p>}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Tabs */}
              <div className="space-y-8">
                <div className="flex border-b border-[#E0DDD7]">
                  {(['details', 'files'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setActiveTab(t)}
                      className={`px-8 py-4 font-mono text-[10px] uppercase tracking-widest transition-all relative ${activeTab === t ? 'text-ink' : 'text-ink/40 hover:text-ink'}`}
                    >
                      {t}
                      {activeTab === t && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-signal-red" />}
                    </button>
                  ))}
                </div>

                {activeTab === 'details' ? (
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 block">SERVICE TYPE</span>
                      <p className="font-sans font-medium text-sm text-ink uppercase">{order.service}</p>
                    </div>
                    {Object.entries(order.specs || {}).map(([key, value]: [string, any]) => (
                      <div key={key} className="space-y-1">
                        <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 block">{key.replace(/([A-Z])/g, ' $1').toUpperCase()}</span>
                        <p className="font-sans font-medium text-sm text-ink uppercase">{value}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {(order.files || []).filter((f: any) => f.clientVisible).length > 0 ? (
                      (order.files || []).filter((f: any) => f.clientVisible).map((file: any, i: number) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-white border border-[#E0DDD7] rounded-xl group hover:border-signal-red transition-colors">
                          <div className="flex items-center gap-3">
                            <FileText className="w-4 h-4 text-ink/40" />
                            <div>
                              <p className="font-mono text-[10px] font-bold uppercase tracking-tight">{file.name}</p>
                              <p className="font-mono text-[8px] opacity-40 uppercase tracking-widest">{file.size}</p>
                            </div>
                          </div>
                          <button className="font-mono text-[9px] uppercase tracking-widest text-signal-red hover:underline">
                            ⬇ DOWNLOAD
                          </button>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12">
                        <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">NO FILES ATTACHED YET</p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Client Note */}
              {order.clientNote && (
                <div className="bg-ink text-white p-8 rounded-2xl space-y-4 relative">
                  <div className="flex items-center gap-2 text-signal-red">
                    <div className="w-1 h-1 bg-current rounded-full" />
                    <span className="font-mono text-[10px] uppercase tracking-widest">MESSAGE FROM PRINTVERSE</span>
                  </div>
                  <p className="font-sans text-sm leading-relaxed italic opacity-80">"{order.clientNote}"</p>
                  <p className="font-mono text-[9px] uppercase tracking-widest text-right opacity-40">— Team PVZ</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-10 bg-white border-t border-[#E0DDD7] flex items-center gap-4">
              <button className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border border-[#E0DDD7] rounded-xl font-mono text-[10px] uppercase tracking-widest hover:bg-ink hover:text-white transition-all">
                <Phone className="w-4 h-4" /> CONTACT US
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-6 py-4 border border-[#E0DDD7] rounded-xl font-mono text-[10px] uppercase tracking-widest hover:bg-ink hover:text-white transition-all">
                <Share2 className="w-4 h-4" /> SHARE STATUS
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default OrderDetailDrawer;
