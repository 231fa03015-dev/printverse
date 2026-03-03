/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowRight, Package, Search, Filter, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useClientOrders } from '../../hooks/useClientOrders';
import OrderDetailDrawer from './OrderDetailDrawer';

const OrderTable: React.FC = () => {
  const { orders, loading } = useClientOrders();
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PRINTING': return 'text-signal-red';
      case 'FINISHING': return 'text-emerald-500';
      case 'READY': return 'text-emerald-500';
      case 'QC': return 'text-amber-500';
      case 'QUEUED': return 'text-ink/40';
      case 'ON_HOLD': return 'text-amber-500';
      case 'CANCELLED': return 'text-red-600';
      default: return 'text-ink/40';
    }
  };

  const getTimelineWidth = (stageIndex: number) => {
    return `${(stageIndex / 6) * 100}%`;
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 bg-[#ECEAE4] rounded-2xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-24 space-y-6">
        <div className="w-16 h-16 bg-ink/5 rounded-full flex items-center justify-center mx-auto text-ink/20">
          <Package className="w-8 h-8" />
        </div>
        <h3 className="font-sans font-bold text-xl uppercase">NO ORDERS YET</h3>
        <p className="font-mono text-xs text-ink/40 uppercase tracking-widest">"Your orders will appear here once placed."</p>
        <button className="font-mono text-[10px] uppercase tracking-widest text-signal-red hover:underline">
          REQUEST A QUOTE →
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-[#E0DDD7]">
            <th className="pb-8 font-mono text-[11px] uppercase tracking-widest opacity-40">JOB ID</th>
            <th className="pb-8 font-mono text-[11px] uppercase tracking-widest opacity-40">SERVICE</th>
            <th className="pb-8 font-mono text-[11px] uppercase tracking-widest opacity-40">STATUS</th>
            <th className="pb-8 font-mono text-[11px] uppercase tracking-widest opacity-40">TIMELINE</th>
            <th className="pb-8 font-mono text-[11px] uppercase tracking-widest opacity-40 text-right">ACTION</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E0DDD7]">
          {orders.map((order) => (
            <motion.tr 
              key={order.id} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="group hover:bg-ink/5 transition-colors cursor-pointer"
              onClick={() => setSelectedOrder(order)}
            >
              <td className="py-8">
                <span className="font-sans font-bold text-[15px] text-ink uppercase tracking-tight">{order.orderId}</span>
              </td>
              <td className="py-8">
                <span className="font-mono text-sm text-ink uppercase tracking-tight">{order.service}</span>
              </td>
              <td className="py-8">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full animate-pulse ${getStatusColor(order.status).replace('text-', 'bg-')}`} />
                  <span className={`font-mono font-bold text-[13px] uppercase tracking-widest ${getStatusColor(order.status)}`}>
                    {order.status.replace('_', ' ')}
                  </span>
                </div>
              </td>
              <td className="py-8">
                <div className="w-[240px] h-1.5 bg-[#E0DDD7] rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: getTimelineWidth(order.stageIndex || 0) }}
                    className={`h-full ${getStatusColor(order.status).replace('text-', 'bg-')}`}
                  />
                </div>
              </td>
              <td className="py-8 text-right">
                <button className="p-2 text-ink/40 group-hover:text-ink group-hover:translate-x-1 transition-all">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
      <OrderDetailDrawer order={selectedOrder} onClose={() => setSelectedOrder(null)} />
    </div>
  );
};

export default OrderTable;
