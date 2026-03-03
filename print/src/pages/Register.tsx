import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/authService';
import { ArrowRight, Mail, Lock, AlertCircle, Loader2, UserPlus } from 'lucide-react';
import { motion } from 'motion/react';

const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);

    try {
      await registerUser(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      let message = 'Failed to create account. Please try again.';
      if (err.code === 'auth/email-already-in-use') message = 'Email already registered.';
      if (err.code === 'auth/invalid-email') message = 'Invalid email address.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-off-white flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white brutalist-border rounded-[3rem] p-12 shadow-sm"
        >
          <div className="mb-12">
            <Link to="/" className="font-sans font-black text-2xl uppercase tracking-tighter mb-8 block">
              PrintVerse <span className="text-signal-red">ZW</span>
            </Link>
            <h1 className="font-sans font-bold text-4xl uppercase tracking-tighter mb-2">Join Protocol.</h1>
            <p className="font-mono text-[10px] uppercase tracking-widest opacity-40">Create your operator profile</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-signal-red/5 border border-signal-red/20 rounded-xl p-4 flex items-center gap-3 text-signal-red">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="font-mono text-[10px] uppercase tracking-wider">{error}</span>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest mb-2 block opacity-40">Email Protocol</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/20" />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-ink/5 brutalist-border rounded-xl pl-12 pr-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                    placeholder="operator@printverse.zw"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest mb-2 block opacity-40">Security Key</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/20" />
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-ink/5 brutalist-border rounded-xl pl-12 pr-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest mb-2 block opacity-40">Verify Security Key</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/20" />
                  <input 
                    type="password" 
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-ink/5 brutalist-border rounded-xl pl-12 pr-6 py-4 font-sans font-bold outline-none focus:border-signal-red transition-colors"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-ink text-paper rounded-2xl py-5 font-mono text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-signal-red transition-all group disabled:opacity-50 disabled:hover:bg-ink"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Register Operator <UserPlus className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-ink/5 text-center">
            <p className="font-mono text-[10px] uppercase tracking-widest opacity-40 mb-4">Already Registered?</p>
            <Link to="/login" className="font-sans font-bold uppercase tracking-tight hover:text-signal-red transition-colors">
              Initialize Existing Session
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
