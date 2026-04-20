import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, UserPlus, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate real delay
    await new Promise(r => setTimeout(r, 1000));
    try {
      await signup(email, password, name);
      navigate('/');
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="section-container min-h-[90vh] flex items-center justify-center py-20 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[120px] -z-10 animate-pulse" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[480px]"
      >
        <div className="glass-card-light rounded-[48px] p-12 md:p-16 space-y-12 relative">
          <div className="text-center space-y-4">
             <div className="w-20 h-20 bg-primary/10 rounded-[24px] flex items-center justify-center mx-auto text-primary shadow-inner">
                <UserPlus size={40} strokeWidth={1.5} />
             </div>
             <div className="space-y-2">
                <h1 className="text-5xl font-serif text-slate-900">Create Account</h1>
                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">Join the Concertzz Inner Circle</p>
             </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-all scale-90 group-focus-within:scale-100" size={20} />
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-[28px] py-5 pl-16 pr-8 focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white outline-none transition-all placeholder-slate-300 font-medium"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-all scale-90 group-focus-within:scale-100" size={20} />
                <input
                  type="email"
                  required
                  placeholder="name@email.com"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-[28px] py-5 pl-16 pr-8 focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white outline-none transition-all placeholder-slate-300 font-medium"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Secure Password</label>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary transition-all scale-90 group-focus-within:scale-100" size={20} />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-[28px] py-5 pl-16 pr-8 focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white outline-none transition-all placeholder-slate-300 font-medium"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-primary !py-5 !rounded-[28px] text-lg flex justify-center items-center gap-4 shadow-2xl group relative overflow-hidden active:scale-95"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              {isLoading ? (
                <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span className="font-bold">Register Today</span> 
                  <ArrowRight size={22} className="group-hover:translate-x-1.5 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-slate-500 text-sm font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-bold hover:underline">Sign In Now</Link>
          </p>
          
          <div className="flex justify-center items-center gap-2 text-[9px] font-black text-slate-300 uppercase tracking-[0.2em]">
             <ShieldCheck size={16} /> Advanced Security Protocol Enabled
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
