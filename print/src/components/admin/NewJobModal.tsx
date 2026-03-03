/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Upload, ChevronRight, ChevronLeft, Check, Printer, FileText, Layers, Image as ImageIcon, CreditCard, Map } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { usePrintVerseStore } from '../../store/usePrintVerseStore';
import { useAuth } from '../../context/AuthContext';

interface NewJobModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const NewJobModal: React.FC<NewJobModalProps> = ({ isOpen, onClose }) => {
  const { addJob, users } = usePrintVerseStore();
  const { profile } = useAuth();
  const [step, setStep] = useState(1);
  
  const [formData, setFormData] = useState({
    client: '',
    email: '',
    phone: '',
    type: '3D PRINT',
    specs: '',
    quantity: 1,
    dueDate: '',
    assignedTo: '',
    priority: false,
    notes: ''
  });

  const serviceTypes = [
    { id: '3D PRINT', icon: Layers, label: '3D Printing' },
    { id: 'DOCUMENT', icon: FileText, label: 'Documents' },
    { id: 'POSTER', icon: ImageIcon, label: 'Posters' },
    { id: 'BANNER', icon: Map, label: 'Banners' },
    { id: 'PLOT', icon: Printer, label: 'Plots' },
    { id: 'GIFT CARD', icon: CreditCard, label: 'Gift Cards' },
  ];

  const handleSubmit = () => {
    const newJob = {
      id: `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      client: formData.client,
      type: formData.type,
      specs: formData.specs || 'Standard Configuration',
      status: 'QUEUED',
      assigned: formData.assignedTo || users[0]?.id,
      created: new Date().toISOString(),
      due: formData.dueDate || new Date(Date.now() + 86400000 * 2).toISOString(),
      progress: 0
    };
    
    addJob(newJob);
    onClose();
    setStep(1);
    setFormData({
      client: '',
      email: '',
      phone: '',
      type: '3D PRINT',
      specs: '',
      quantity: 1,
      dueDate: '',
      assignedTo: '',
      priority: false,
      notes: ''
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-8 border-b border-ink/5 flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] text-signal-red uppercase tracking-[0.3em] font-bold mb-2 block">
              Step {step} of 3 — {step === 1 ? 'Client Details' : step === 2 ? 'Job Specs' : 'Review & Confirm'}
            </span>
            <h2 className="font-sans font-bold text-2xl uppercase tracking-tight">New Production Job</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-ink/5 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-ink/5 w-full">
          <motion.div 
            className="h-full bg-signal-red"
            initial={{ width: '33.33%' }}
            animate={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Client Name</label>
                  <input 
                    type="text" 
                    value={formData.client}
                    onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                    placeholder="Enter client or company name"
                    className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Email Address</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="client@example.com"
                      className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Phone Number</label>
                    <input 
                      type="text" 
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+263 ..."
                      className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-3 gap-4">
                  {serviceTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setFormData({ ...formData, type: type.id })}
                      className={`p-4 rounded-2xl border-2 transition-all text-left flex flex-col gap-3 ${formData.type === type.id ? 'border-signal-red bg-signal-red/5' : 'border-ink/5 hover:border-ink/20'}`}
                    >
                      <type.icon className={`w-6 h-6 ${formData.type === type.id ? 'text-signal-red' : 'text-ink/40'}`} />
                      <span className="font-sans font-bold text-[10px] uppercase tracking-tight">{type.label}</span>
                    </button>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Job Specifications</label>
                    <textarea 
                      value={formData.specs}
                      onChange={(e) => setFormData({ ...formData, specs: e.target.value })}
                      placeholder="e.g. PLA Pro, 0.2mm, Red, 20% Infill"
                      className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors h-32 resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Quantity</label>
                      <input 
                        type="number" 
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                        className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Due Date</label>
                      <input 
                        type="date" 
                        value={formData.dueDate}
                        onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                        className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Assign To</label>
                    <select 
                      value={formData.assignedTo}
                      onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                      className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                    >
                      <option value="">Select Operator</option>
                      {users.map(u => (
                        <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="bg-ink/5 rounded-[2rem] p-8 space-y-6">
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 block mb-1">Client</span>
                      <p className="font-sans font-bold uppercase tracking-tight">{formData.client || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 block mb-1">Service</span>
                      <p className="font-sans font-bold uppercase tracking-tight text-signal-red">{formData.type}</p>
                    </div>
                    <div className="col-span-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 block mb-1">Specifications</span>
                      <p className="font-sans font-bold uppercase tracking-tight">{formData.specs || 'Standard'}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 block mb-1">Quantity</span>
                      <p className="font-sans font-bold uppercase tracking-tight">{formData.quantity}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 block mb-1">Due Date</span>
                      <p className="font-sans font-bold uppercase tracking-tight">{formData.dueDate || 'TBD'}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-6 bg-signal-red/5 rounded-2xl border border-signal-red/10">
                  <div className="w-10 h-10 bg-signal-red rounded-full flex items-center justify-center text-white">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-sans font-bold uppercase tracking-tight text-xs">Ready for Production</p>
                    <p className="font-mono text-[9px] uppercase tracking-widest opacity-60">Job will be added to the queue immediately</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="p-8 border-t border-ink/5 flex items-center justify-between bg-white">
          <button 
            onClick={() => setStep(s => Math.max(1, s - 1))}
            disabled={step === 1}
            className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest transition-all ${step === 1 ? 'opacity-0 pointer-events-none' : 'hover:text-signal-red'}`}
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          
          {step < 3 ? (
            <button 
              onClick={() => setStep(s => Math.min(3, s + 1))}
              disabled={step === 1 && !formData.client}
              className="flex items-center gap-2 bg-ink text-white px-8 py-4 rounded-xl font-mono text-[10px] uppercase tracking-widest hover:bg-signal-red transition-all disabled:opacity-50"
            >
              Next Step <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button 
              onClick={handleSubmit}
              className="flex items-center gap-2 bg-signal-red text-white px-8 py-4 rounded-xl font-mono text-[10px] uppercase tracking-widest hover:bg-ink transition-all"
            >
              Confirm Job <Check className="w-4 h-4" />
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default NewJobModal;
