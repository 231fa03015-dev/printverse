/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Mail, Lock, User, Phone, Eye, EyeOff, Check, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  sendEmailVerification, 
  sendPasswordResetEmail 
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../../lib/firebase';

interface ClientSignInModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ClientSignInModal: React.FC<ClientSignInModalProps> = ({ isOpen, onClose }) => {
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');
  const [view, setView] = useState<'form' | 'forgot' | 'verify'>('form');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
      if (!userCredential.user.emailVerified) {
        setError('PLEASE VERIFY YOUR EMAIL BEFORE SIGNING IN');
        setLoading(false);
        return;
      }
      onClose();
    } catch (err: any) {
      console.error(err);
      setError('⚠ EMAIL OR PASSWORD INCORRECT');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('PASSWORDS DO NOT MATCH');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      await sendEmailVerification(userCredential.user);
      
      // Create client doc
      await setDoc(doc(db, 'clients', userCredential.user.uid), {
        uid: userCredential.user.uid,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp()
      });

      setView('verify');
    } catch (err: any) {
      console.error(err);
      setError(err.message.toUpperCase());
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await sendPasswordResetEmail(auth, formData.email);
      setSuccess(`✓ RESET LINK SENT TO ${formData.email.toUpperCase()}`);
    } catch (err: any) {
      console.error(err);
      setError('FAILED TO SEND RESET LINK');
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = () => {
    const p = formData.password;
    if (!p) return { label: '', color: 'bg-ink/10', width: '0%' };
    if (p.length < 6) return { label: 'WEAK', color: 'bg-signal-red', width: '25%' };
    if (p.length < 10) return { label: 'FAIR', color: 'bg-amber-500', width: '50%' };
    if (/[A-Z]/.test(p) && /[0-9]/.test(p)) return { label: 'STRONG', color: 'bg-emerald-500', width: '100%' };
    return { label: 'GOOD', color: 'bg-blue-500', width: '75%' };
  };

  const strength = getPasswordStrength();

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
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        className="relative w-full max-w-[460px] bg-[#F5F3EF] rounded-[28px] shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-6 right-6 p-2 text-ink/40 hover:text-ink transition-colors font-mono text-xs">
          ✕
        </button>

        {/* Header */}
        <div className="p-10 pb-6 text-center border-b border-[#E0DDD7]">
          <div className="w-10 h-10 bg-signal-red rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-6 h-6 border-2 border-white rounded-sm flex items-center justify-center">
              <div className="w-3 h-1 bg-white" />
            </div>
          </div>
          <h2 className="font-sans font-bold text-lg tracking-tight uppercase">PRINTVERSE ZW</h2>
          <p className="font-mono text-[11px] text-ink/40 uppercase tracking-[0.1em] mt-1">CLIENT PORTAL</p>
        </div>

        {/* Content */}
        <div className="p-10 pt-8">
          {view === 'verify' ? (
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="font-sans font-bold text-xl uppercase">✓ ACCOUNT CREATED</h3>
              <p className="font-mono text-xs text-ink/60 leading-relaxed">
                A verification link has been sent to:<br/>
                <span className="text-ink font-bold">{formData.email}</span><br/><br/>
                Please check your inbox and verify your email before signing in.
              </p>
              <div className="flex flex-col gap-3 pt-4">
                <button className="font-mono text-[10px] uppercase tracking-widest text-ink/40 hover:text-ink transition-all">
                  RESEND EMAIL
                </button>
                <button 
                  onClick={() => { setView('form'); setTab('signin'); }}
                  className="font-mono text-[10px] uppercase tracking-widest text-signal-red hover:underline"
                >
                  BACK TO SIGN IN
                </button>
              </div>
            </div>
          ) : view === 'forgot' ? (
            <div className="space-y-8">
              <div className="text-center">
                <h3 className="font-sans font-bold text-xl uppercase">RESET PASSWORD</h3>
                <p className="font-mono text-[10px] text-ink/40 uppercase tracking-widest mt-2">Enter your email to receive a link</p>
              </div>

              {success ? (
                <div className="p-6 bg-emerald-500/10 text-emerald-500 rounded-2xl font-mono text-xs text-center">
                  {success}
                </div>
              ) : (
                <form onSubmit={handleResetPassword} className="space-y-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">EMAIL ADDRESS</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full bg-[#ECEAE4] border border-[#E0DDD7] rounded-xl px-4 py-3.5 font-mono text-sm outline-none focus:border-signal-red transition-all"
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-ink text-white font-sans font-bold text-[15px] h-[52px] rounded-xl hover:bg-[#222222] transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? '· · ·' : 'SEND RESET LINK →'}
                  </button>
                </form>
              )}
              <button 
                onClick={() => setView('form')}
                className="w-full font-mono text-[10px] uppercase tracking-widest text-ink/40 hover:text-ink transition-all text-center"
              >
                ← BACK TO SIGN IN
              </button>
            </div>
          ) : (
            <>
              {/* Tab Toggle */}
              <div className="flex bg-ink/5 p-1 rounded-full mb-10">
                <button 
                  onClick={() => setTab('signin')}
                  className={`flex-1 py-3 rounded-full font-mono text-[10px] uppercase tracking-widest transition-all ${tab === 'signin' ? 'bg-ink text-white' : 'text-ink/40 hover:text-ink'}`}
                >
                  SIGN IN
                </button>
                <button 
                  onClick={() => setTab('signup')}
                  className={`flex-1 py-3 rounded-full font-mono text-[10px] uppercase tracking-widest transition-all ${tab === 'signup' ? 'bg-ink text-white' : 'text-ink/40 hover:text-ink'}`}
                >
                  CREATE ACCOUNT
                </button>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-signal-red/10 text-signal-red rounded-xl font-mono text-[10px] uppercase tracking-widest flex items-center gap-3">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}

              <form onSubmit={tab === 'signin' ? handleSignIn : handleSignUp} className="space-y-6">
                {tab === 'signup' && (
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">FULL NAME</label>
                    <input 
                      type="text" 
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="John Doe"
                      className="w-full bg-[#ECEAE4] border border-[#E0DDD7] rounded-xl px-4 py-3.5 font-mono text-sm outline-none focus:border-signal-red transition-all"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">EMAIL ADDRESS</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full bg-[#ECEAE4] border border-[#E0DDD7] rounded-xl px-4 py-3.5 font-mono text-sm outline-none focus:border-signal-red transition-all"
                  />
                </div>

                {tab === 'signup' && (
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">PHONE NUMBER (OPTIONAL)</label>
                    <input 
                      type="text" 
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+263 7X XXX XXXX"
                      className="w-full bg-[#ECEAE4] border border-[#E0DDD7] rounded-xl px-4 py-3.5 font-mono text-sm outline-none focus:border-signal-red transition-all"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">PASSWORD</label>
                  <div className="relative">
                    <input 
                      type={showPassword ? 'text' : 'password'} 
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full bg-[#ECEAE4] border border-[#E0DDD7] rounded-xl px-4 py-3.5 font-mono text-sm outline-none focus:border-signal-red transition-all pr-16"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-widest text-ink/40 hover:text-ink"
                    >
                      {showPassword ? 'HIDE' : 'SHOW'}
                    </button>
                  </div>
                  {tab === 'signup' && formData.password && (
                    <div className="pt-2 space-y-2">
                      <div className="w-full h-1 bg-ink/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: strength.width }}
                          className={`h-full ${strength.color}`}
                        />
                      </div>
                      <p className={`font-mono text-[9px] uppercase tracking-widest ${strength.color.replace('bg-', 'text-')}`}>
                        {strength.label}
                      </p>
                    </div>
                  )}
                </div>

                {tab === 'signup' && (
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] uppercase tracking-widest opacity-40">CONFIRM PASSWORD</label>
                    <div className="relative">
                      <input 
                        type={showPassword ? 'text' : 'password'} 
                        required
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        className="w-full bg-[#ECEAE4] border border-[#E0DDD7] rounded-xl px-4 py-3.5 font-mono text-sm outline-none focus:border-signal-red transition-all"
                      />
                      {formData.confirmPassword && (
                        <div className="absolute right-4 top-1/2 -translate-y-1/2">
                          {formData.password === formData.confirmPassword ? (
                            <Check className="w-4 h-4 text-emerald-500" />
                          ) : (
                            <X className="w-4 h-4 text-signal-red" />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-ink text-white font-sans font-bold text-[15px] h-[52px] rounded-xl hover:bg-[#222222] transition-all flex items-center justify-center gap-2 group"
                >
                  {loading ? '· · ·' : (
                    <>
                      {tab === 'signin' ? 'SIGN IN →' : 'CREATE ACCOUNT →'}
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 text-center space-y-4">
                {tab === 'signin' && (
                  <button 
                    onClick={() => setView('forgot')}
                    className="font-mono text-[10px] uppercase tracking-widest text-ink/40 hover:text-ink transition-all"
                  >
                    Forgot password?
                  </button>
                )}
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
                  {tab === 'signin' ? "Don't have an account?" : "Already have an account?"}{' '}
                  <button 
                    onClick={() => setTab(tab === 'signin' ? 'signup' : 'signin')}
                    className="text-signal-red hover:underline"
                  >
                    {tab === 'signin' ? 'CREATE ACCOUNT' : 'SIGN IN'}
                  </button>
                </p>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ClientSignInModal;
