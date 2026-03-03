/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ClientSignInModal from './auth/ClientSignInModal';

interface OrderTrackingButtonProps {
  className?: string;
}

const OrderTrackingButton: React.FC<OrderTrackingButtonProps> = ({ className = "" }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasAttempted, setHasAttempted] = useState(false);

  const handleClick = () => {
    if (user) {
      // Scroll to portal or navigate
      const portal = document.getElementById('portal');
      if (portal) {
        portal.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      setHasAttempted(true);
      setIsModalOpen(true);
    }
  };

  return (
    <>
      <button 
        onClick={handleClick}
        className={`relative px-8 py-4 bg-ink text-white rounded-full font-sans font-bold uppercase tracking-wider transition-all duration-300 hover:bg-[#222222] hover:scale-[1.01] active:scale-[0.97] flex items-center gap-2 group ${className}`}
      >
        {user ? (
          <div className="w-3 h-3 bg-emerald-500 rounded-full" />
        ) : hasAttempted ? (
          <Lock className="w-4 h-4" />
        ) : (
          <ArrowRight className="w-4 h-4" />
        )}
        ORDER TRACKING
      </button>
      <ClientSignInModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default OrderTrackingButton;
