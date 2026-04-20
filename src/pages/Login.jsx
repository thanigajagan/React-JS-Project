import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate real delay
    await new Promise(r => setTimeout(r, 1000));
    try {
      await login(email, password);
      navigate(from, { replace: true });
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
          <div className="space-y-4 text-center">
             <div className="w-20 h-20 bg-primary/10 rounded-[24px] flex items-center justify-center mx-auto text-primary shadow-inner">
                <LogIn size={40} strokeWidth={1.5} />
             </div>
             <div className="space-y-2">
                <h1 className="font-serif text-5xl text-slate-900">Welcome Back</h1>
                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">Secure Access Required</p>
             </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Email Address</label>
              <div className="relative group">
                <Mail className="absolute transition-all scale-90 -translate-y-1/2 left-6 top-1/2 text-slate-300 group-focus-within:text-primary group-focus-within:scale-100" size={20} />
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
              <div className="flex items-center justify-between ml-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Password</label>
                <button type="button" className="text-[10px] font-bold text-primary hover:underline transition-all">Recovery</button>
              </div>
              <div className="relative group">
                <Lock className="absolute transition-all scale-90 -translate-y-1/2 left-6 top-1/2 text-slate-300 group-focus-within:text-primary group-focus-within:scale-100" size={20} />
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
                <div className="w-6 h-6 rounded-full border-3 border-white/30 border-t-white animate-spin" />
              ) : (
                <>
                  <span className="font-bold">Enter Concertzz</span> 
                  <ArrowRight size={22} className="group-hover:translate-x-1.5 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="space-y-8">
             <div className="relative">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                <div className="relative flex justify-center text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                   <span className="px-4 bg-white/80 backdrop-blur">Fast Authentication</span>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-3 py-4 rounded-[24px] border border-slate-100 bg-white shadow-sm text-[11px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all">Google</button>
                <button className="flex items-center justify-center gap-3 py-4 rounded-[24px] border border-slate-100 bg-white shadow-sm text-[11px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all">Apple ID</button>
             </div>
          </div>

          <p className="text-sm font-medium text-center text-slate-500">
            New here?{' '}
            <Link to="/signup" className="font-bold text-primary hover:underline">Establish Account</Link>
          </p>
          
          <div className="flex justify-center items-center gap-2 text-[9px] font-black text-slate-300 uppercase tracking-[0.2em]">
             <ShieldCheck size={16} /> Data Encryption Standard Active
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;

