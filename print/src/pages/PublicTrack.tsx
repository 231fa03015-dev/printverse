/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Printer, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

const PublicTrack: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) return;
      try {
        const docRef = doc(db, 'orders', orderId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          // Minimal data exposure as per security guidelines
          setOrder({
            orderId: data.orderId,
            service: data.service,
            status: data.status,
            stageIndex: data.stageIndex,
            dueDate: data.dueDate
          });
        }
      } catch (err) {
        console.error("Error fetching public order:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PRINTING': return 'text-signal-red';
      case 'FINISHING': return 'text-emerald-500';
      case 'READY': return 'text-emerald-500';
      case 'QC': return 'text-amber-500';
      case 'QUEUED': return 'text-ink/40';
      default: return 'text-ink/40';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-paper/10 border-t-signal-red rounded-full animate-spin" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-ink flex flex-col items-center justify-center p-8 text-center">
        <h2 className="font-sans font-bold text-3xl text-paper uppercase mb-4">ORDER NOT FOUND</h2>
        <p className="font-mono text-xs text-paper/40 uppercase tracking-widest mb-8">The requested order ID does not exist or is private.</p>
        <Link to="/" className="text-signal-red font-mono text-xs uppercase tracking-widest hover:underline">
          ← BACK TO HOME
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-lg space-y-12">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 mb-12">
            <div className="w-8 h-8 bg-signal-red rounded-full flex items-center justify-center">
              <Printer className="text-white w-5 h-5" />
            </div>
            <span className="font-mono font-bold text-lg tracking-tighter text-paper">PRINTVERSE ZW</span>
          </Link>
          
          <h1 className="font-mono font-bold text-4xl md:text-5xl text-signal-red uppercase tracking-tighter mb-4">
            {order.orderId}
          </h1>
          <p className="font-mono text-xs text-paper/40 uppercase tracking-[0.3em]">{order.service}</p>
        </div>

        <div className="bg-paper/5 brutalist-border border-paper/10 rounded-[2.5rem] p-12 space-y-12">
          <div className="flex items-center justify-center gap-3">
            <div className={`w-3 h-3 rounded-full animate-pulse ${getStatusColor(order.status).replace('text-', 'bg-')}`} />
            <span className={`font-mono font-bold text-xl uppercase tracking-widest ${getStatusColor(order.status)}`}>
              {order.status.replace('_', ' ')}
            </span>
          </div>

          <div className="space-y-4">
            <div className="w-full h-2 bg-paper/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(order.stageIndex / 6) * 100}%` }}
                className={`h-full ${getStatusColor(order.status).replace('text-', 'bg-')}`}
              />
            </div>
            <div className="flex justify-between font-mono text-[10px] text-paper/40 uppercase tracking-widest">
              <span>QUEUED</span>
              <span>READY</span>
            </div>
          </div>

          {order.dueDate && (
            <div className="text-center pt-8 border-t border-paper/10">
              <span className="font-mono text-[10px] text-paper/40 uppercase tracking-widest block mb-2">Estimated Completion</span>
              <span className="font-sans font-bold text-xl text-paper uppercase tracking-tight">
                {new Date(order.dueDate.seconds * 1000).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>

        <div className="text-center">
          <button 
            onClick={() => window.location.href = '/#portal'}
            className="font-mono text-xs text-paper/40 uppercase tracking-widest hover:text-signal-red transition-colors"
          >
            Sign in to view full details →
          </button>
        </div>
      </div>
    </div>
  );
};

export default PublicTrack;
