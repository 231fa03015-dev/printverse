/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Package, Save, Trash2, AlertTriangle, ArrowUpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { usePrintVerseStore } from '../../store/usePrintVerseStore';

interface InventoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemId: string | null;
}

const InventoryModal: React.FC<InventoryModalProps> = ({ isOpen, onClose, itemId }) => {
  const { inventory, updateInventory } = usePrintVerseStore();
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: 'FILAMENTS',
    stock: 0,
    unit: 'kg',
    threshold: 5
  });

  const item = inventory.find(i => i.id === itemId);

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        sku: item.sku,
        category: item.category,
        stock: item.stock,
        unit: item.unit,
        threshold: item.threshold
      });
    } else {
      setFormData({
        name: '',
        sku: '',
        category: 'FILAMENTS',
        stock: 0,
        unit: 'kg',
        threshold: 5
      });
    }
  }, [item, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, we'd have an addInventory action
    // For now, we'll just simulate update if it exists
    if (itemId) {
      // update logic
    }
    onClose();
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
        className="relative w-full max-w-xl bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-8 border-b border-ink/5 flex items-center justify-between">
          <div>
            <span className="font-mono text-[10px] text-signal-red uppercase tracking-[0.3em] font-bold mb-2 block">
              {itemId ? 'Edit Item' : 'Add New Item'}
            </span>
            <h2 className="font-sans font-bold text-2xl uppercase tracking-tight">Inventory Protocol</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-ink/5 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Item Name</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. PLA Filament 1.75mm White"
                className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">SKU Protocol</label>
                <input 
                  type="text" 
                  value={formData.sku}
                  onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  placeholder="PLA-WHT-01"
                  className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Category</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                >
                  {['FILAMENTS', 'PAPER', 'INK & TONER', 'VINYL & MEDIA', 'PACKAGING'].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Stock</label>
                <input 
                  type="number" 
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: parseFloat(e.target.value) })}
                  className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Unit</label>
                <input 
                  type="text" 
                  value={formData.unit}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  placeholder="kg / rolls"
                  className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">Threshold</label>
                <input 
                  type="number" 
                  value={formData.threshold}
                  onChange={(e) => setFormData({ ...formData, threshold: parseFloat(e.target.value) })}
                  className="w-full bg-ink/5 brutalist-border rounded-xl px-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="p-6 bg-amber-500/5 rounded-2xl border border-amber-500/10 flex items-start gap-4">
            <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-1" />
            <div>
              <p className="font-sans font-bold uppercase tracking-tight text-xs">Low Stock Threshold</p>
              <p className="font-mono text-[9px] uppercase tracking-widest opacity-60">System will alert when stock falls below {formData.threshold} {formData.unit}</p>
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="p-8 border-t border-ink/5 flex items-center justify-between bg-white">
          {itemId ? (
            <button className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-ink/40 hover:text-red-600 transition-all">
              <Trash2 className="w-4 h-4" /> Delete Item
            </button>
          ) : (
            <div />
          )}
          
          <div className="flex items-center gap-4">
            <button 
              onClick={onClose}
              className="px-8 py-4 font-mono text-[10px] uppercase tracking-widest text-ink/40 hover:text-ink transition-all"
            >
              Cancel
            </button>
            <button 
              onClick={handleSubmit}
              className="flex items-center gap-2 bg-signal-red text-white px-8 py-4 rounded-xl font-mono text-[10px] uppercase tracking-widest hover:bg-ink transition-all"
            >
              {itemId ? 'Update Item' : 'Add Item'} <Save className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default InventoryModal;
