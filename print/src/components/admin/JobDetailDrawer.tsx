/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Clock, User, FileText, Download, CheckCircle2, AlertCircle, ArrowRight, Activity, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { usePrintVerseStore } from '../../store/usePrintVerseStore';
import { useAuth } from '../../context/AuthContext';

interface JobDetailDrawerProps {
  jobId: string | null;
  onClose: () => void;
}

const JobDetailDrawer: React.FC<JobDetailDrawerProps> = ({ jobId, onClose }) => {
  const { jobs, updateJobStatus } = usePrintVerseStore();
  const { profile } = useAuth();
  
  const job = jobs.find(j => j.id === jobId);
  const canEdit = profile?.role === 'ADMIN' || profile?.role === 'MANAGER';

  if (!jobId) return null;

  const handleStatusUpdate = (newStatus: string) => {
    let progress = 0;
    if (newStatus === 'COMPLETED') progress = 100;
    else if (newStatus === 'ACTIVE') progress = 50;
    else if (newStatus === 'QUEUED') progress = 0;
    else if (newStatus === 'FAILED') progress = 40;
    
    updateJobStatus(jobId, newStatus, progress);
  };

  return (
    <AnimatePresence>
      {jobId && (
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
            className="relative w-full max-w-lg bg-off-white shadow-2xl flex flex-col h-full overflow-hidden"
          >
            {/* Header */}
            <div className="p-8 bg-white border-b border-ink/5 flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] text-signal-red uppercase tracking-[0.3em] font-bold mb-2 block">
                  Job Details
                </span>
                <h2 className="font-sans font-bold text-2xl uppercase tracking-tight">#{job?.id}</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-ink/5 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-8 space-y-12">
              {/* Status Section */}
              <div className="bg-white brutalist-border rounded-[2rem] p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest opacity-40">Current Status</span>
                  <div className={`flex items-center gap-2 px-3 py-1 rounded-full font-mono text-[9px] font-bold uppercase tracking-widest ${
                    job?.status === 'COMPLETED' ? 'text-emerald-500 bg-emerald-500/10' :
                    job?.status === 'ACTIVE' ? 'text-signal-red bg-signal-red/10' :
                    job?.status === 'QUEUED' ? 'text-blue-500 bg-blue-500/10' :
                    'text-red-600 bg-red-600/10'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${job?.status === 'ACTIVE' ? 'animate-pulse bg-signal-red' : 'bg-current'}`} />
                    {job?.status}
                  </div>
                </div>
                
                <div className="w-full h-2 bg-ink/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${job?.progress}%` }}
                    className={`h-full ${job?.status === 'FAILED' ? 'bg-red-600' : 'bg-signal-red'}`}
                  />
                </div>
                
                {canEdit && (
                  <div className="grid grid-cols-2 gap-3 pt-4">
                    <button 
                      onClick={() => handleStatusUpdate('ACTIVE')}
                      disabled={job?.status === 'ACTIVE'}
                      className="px-4 py-3 bg-ink text-white rounded-xl font-mono text-[9px] uppercase tracking-widest hover:bg-signal-red transition-all disabled:opacity-50"
                    >
                      Set Active
                    </button>
                    <button 
                      onClick={() => handleStatusUpdate('COMPLETED')}
                      disabled={job?.status === 'COMPLETED'}
                      className="px-4 py-3 bg-emerald-500 text-white rounded-xl font-mono text-[9px] uppercase tracking-widest hover:bg-ink transition-all disabled:opacity-50"
                    >
                      Mark Complete
                    </button>
                  </div>
                )}
              </div>

              {/* Client & Info */}
              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 block">Client</span>
                    <p className="font-sans font-bold uppercase tracking-tight">{job?.client}</p>
                  </div>
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 block">Service Type</span>
                    <p className="font-sans font-bold uppercase tracking-tight text-signal-red">{job?.type}</p>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 block">Specifications</span>
                    <p className="font-sans font-bold uppercase tracking-tight p-4 bg-white brutalist-border rounded-xl">
                      {job?.specs}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 block">Created</span>
                    <p className="font-mono text-xs opacity-60">{job ? new Date(job.created).toLocaleDateString() : 'N/A'}</p>
                  </div>
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 block">Due Date</span>
                    <p className="font-mono text-xs font-bold text-signal-red">{job ? new Date(job.due).toLocaleDateString() : 'N/A'}</p>
                  </div>
                </div>
              </div>

              {/* Files Section */}
              <div className="space-y-6">
                <h3 className="font-sans font-bold text-lg uppercase tracking-tight">Production Files</h3>
                <div className="space-y-3">
                  {[1, 2].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white brutalist-border rounded-xl group hover:border-signal-red transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-ink/5 rounded-lg flex items-center justify-center text-ink/40">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-mono text-[10px] font-bold uppercase tracking-tight">design_file_v{i+1}.pdf</p>
                          <p className="font-mono text-[8px] opacity-40 uppercase tracking-widest">2.4 MB · PDF</p>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-ink hover:text-white rounded-lg transition-all">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-6">
                <h3 className="font-sans font-bold text-lg uppercase tracking-tight">Production Timeline</h3>
                <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-ink/5">
                  {[
                    { label: 'Order Received', time: '15 Mar · 09:42', done: true },
                    { label: 'Specs Confirmed', time: '15 Mar · 10:15', done: true },
                    { label: 'In Production', time: '15 Mar · 11:00', done: job?.status === 'ACTIVE' || job?.status === 'COMPLETED' },
                    { label: 'Completed', time: 'Pending', done: job?.status === 'COMPLETED' },
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-6 relative">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center z-10 ${step.done ? 'bg-signal-red text-white' : 'bg-white border-2 border-ink/5 text-ink/20'}`}>
                        {step.done ? <CheckCircle2 className="w-3 h-3" /> : <div className="w-1.5 h-1.5 rounded-full bg-current" />}
                      </div>
                      <div>
                        <p className={`font-sans font-bold text-xs uppercase tracking-tight ${step.done ? 'text-ink' : 'text-ink/40'}`}>{step.label}</p>
                        <p className="font-mono text-[9px] opacity-40 uppercase tracking-widest">{step.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-8 bg-white border-t border-ink/5 flex items-center justify-between">
              <button className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-ink/40 hover:text-red-600 transition-all">
                <Trash2 className="w-4 h-4" /> Delete Job
              </button>
              <button 
                onClick={onClose}
                className="bg-ink text-white px-8 py-4 rounded-xl font-mono text-[10px] uppercase tracking-widest hover:bg-signal-red transition-all"
              >
                Close Drawer
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default JobDetailDrawer;
