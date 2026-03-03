/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Package, 
  AlertTriangle, 
  CheckCircle2, 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  History, 
  ArrowUpCircle,
  MoreVertical
} from 'lucide-react';
import AdminLayout from '../components/admin/AdminLayout';
import { usePrintVerseStore } from '../store/usePrintVerseStore';
import { useAuth } from '../context/AuthContext';
import InventoryModal from '../components/admin/InventoryModal';

const Inventory: React.FC = () => {
  const { inventory, updateInventory } = usePrintVerseStore();
  const { profile } = useAuth();
  const [activeTab, setActiveTab] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredInventory = inventory.filter(item => {
    const matchesCategory = activeTab === 'ALL' || item.category === activeTab;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.sku.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const lowStockCount = inventory.filter(i => i.status === 'LOW STOCK').length;
  const outOfStockCount = inventory.filter(i => i.status === 'OUT OF STOCK').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'IN STOCK': return 'text-emerald-500 bg-emerald-500/10';
      case 'LOW STOCK': return 'text-amber-500 bg-amber-500/10';
      case 'OUT OF STOCK': return 'text-red-600 bg-red-600/10';
      default: return 'text-ink/40 bg-ink/5';
    }
  };

  const canEdit = profile?.role === 'ADMIN' || profile?.role === 'MANAGER';

  return (
    <AdminLayout terminalLabel="INVENTORY">
      <h1 className="font-sans font-bold text-5xl md:text-7xl uppercase tracking-tighter mb-12">Inventory.</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {[
          { label: 'Total Items', value: inventory.length.toString(), icon: Package, color: 'text-ink' },
          { label: 'Low Stock', value: lowStockCount.toString(), icon: AlertTriangle, color: 'text-amber-500' },
          { label: 'Out of Stock', value: outOfStockCount.toString(), icon: AlertTriangle, color: 'text-red-600' }
        ].map((stat, i) => (
          <div key={i} className="bg-white brutalist-border rounded-[2.5rem] p-10 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div className={`p-4 bg-ink/5 rounded-2xl ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest opacity-40">Live Telemetry</span>
            </div>
            <p className="font-mono text-xs uppercase tracking-widest opacity-40 mb-2">{stat.label}</p>
            <p className="font-sans font-bold text-5xl tracking-tighter">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-8 border-b border-ink/10 mb-12 overflow-x-auto pb-4">
        {['ALL', 'FILAMENTS', 'PAPER', 'INK & TONER', 'VINYL & MEDIA', 'PACKAGING'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-4 font-sans font-bold text-[10px] tracking-widest transition-all relative whitespace-nowrap ${activeTab === tab ? 'text-signal-red' : 'text-ink/40 hover:text-ink'}`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-signal-red" />
            )}
          </button>
        ))}
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink/40" />
          <input 
            type="text"
            placeholder="Search by Item name, SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white brutalist-border rounded-xl pl-12 pr-4 py-4 font-mono text-xs outline-none focus:border-signal-red transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 px-6 py-4 bg-white brutalist-border rounded-xl font-mono text-xs uppercase tracking-widest hover:bg-ink hover:text-white transition-all">
          <Filter className="w-4 h-4" /> Filters
        </button>
        {canEdit && (
          <button 
            onClick={() => { setSelectedItemId(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 px-6 py-4 bg-signal-red text-white rounded-xl font-mono text-xs uppercase tracking-widest hover:bg-ink transition-all"
          >
            <Plus className="w-4 h-4" /> Add Item
          </button>
        )}
      </div>

      {/* Table */}
      <div className="bg-white brutalist-border rounded-[3rem] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-ink/5">
                <th className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Item</th>
                <th className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40">SKU</th>
                <th className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Category</th>
                <th className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Stock</th>
                <th className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40">Status</th>
                <th className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/5">
              {filteredInventory.map((item) => (
                <tr key={item.id} className="group hover:bg-ink/5 transition-colors">
                  <td className="p-8">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-ink/5 rounded-xl flex items-center justify-center text-ink/40">
                        <Package className="w-5 h-5" />
                      </div>
                      <span className="font-sans font-bold text-sm uppercase tracking-tight">{item.name}</span>
                    </div>
                  </td>
                  <td className="p-8 font-mono text-xs font-bold text-signal-red">{item.sku}</td>
                  <td className="p-8 font-mono text-[10px] uppercase tracking-widest opacity-40">{item.category}</td>
                  <td className="p-8">
                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-sm font-bold">{item.stock} {item.unit}</span>
                      <div className="w-24 h-1 bg-ink/5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-500 ${item.status === 'OUT OF STOCK' ? 'bg-red-600' : item.status === 'LOW STOCK' ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                          style={{ width: `${Math.min((item.stock / (item.threshold * 2)) * 100, 100)}%` }} 
                        />
                      </div>
                    </div>
                  </td>
                  <td className="p-8">
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full w-fit font-mono text-[9px] font-bold uppercase tracking-widest ${getStatusColor(item.status)}`}>
                      <div className={`w-1.5 h-1.5 rounded-full bg-current`} />
                      {item.status}
                    </div>
                  </td>
                  <td className="p-8 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 hover:bg-ink hover:text-white rounded-lg transition-all">
                        <History className="w-4 h-4" />
                      </button>
                      {canEdit && (
                        <>
                          <button className="p-2 hover:bg-ink hover:text-white rounded-lg transition-all">
                            <ArrowUpCircle className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => { setSelectedItemId(item.id); setIsModalOpen(true); }}
                            className="p-2 hover:bg-ink hover:text-white rounded-lg transition-all"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <button className="p-2 hover:bg-ink hover:text-white rounded-lg transition-all">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <InventoryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} itemId={selectedItemId} />
    </AdminLayout>
  );
};

export default Inventory;
