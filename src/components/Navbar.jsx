import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, LogOut, Ticket, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
      ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3' 
      : 'bg-transparent py-6'
    }`}>
      <div className="section-container flex items-center justify-between gap-8">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white shadow-lg shadow-primary/20 transition-transform group-hover:scale-105">
            <Ticket size={24} strokeWidth={2.5} />
          </div>
          <span className={`text-2xl font-black tracking-tighter transition-colors duration-500 ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            CONCERT<span className="text-primary">ZZ</span>
          </span>
        </Link>

        {/* Search Bar - Clean & Minimal */}
        <div className="flex-grow max-w-xl hidden md:block">
          <div className="relative group">
            <Search className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors duration-500 ${isScrolled ? 'text-slate-400' : 'text-white/40'} group-focus-within:text-primary`} size={18} />
            <input 
              type="text"
              placeholder="Search artists, venues, or events..."
              className={`w-full rounded-2xl py-3.5 pl-14 pr-6 text-sm outline-none transition-all duration-500 font-medium ${
                isScrolled 
                ? 'bg-slate-50 border border-slate-100 focus:bg-white focus:border-primary/30 focus:ring-4 focus:ring-primary/5' 
                : 'bg-white/10 border border-white/20 text-white placeholder:text-white/40 backdrop-blur-md focus:bg-white focus:text-slate-900 focus:placeholder:text-slate-400'
              }`}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <div className={`hidden lg:flex items-center gap-2 border-r pr-6 border-slate-100 transition-opacity duration-500 ${isScrolled ? 'opacity-100' : 'opacity-0'}`}>
            <MapPin size={14} className="text-primary" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">New York, NY</span>
          </div>

          {isAuthenticated ? (
            <div className="relative group">
              <button className={`flex items-center gap-3 p-1 rounded-full transition-all ${isScrolled ? 'hover:bg-slate-50' : 'hover:bg-white/10'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-xs border ${isScrolled ? 'bg-slate-100 border-slate-200 text-slate-600' : 'bg-white/10 border-white/20 text-white'}`}>
                   {user.name.charAt(0)}
                </div>
              </button>
              
              {/* Profile Dropdown */}
              <div className="absolute right-0 top-full mt-4 w-56 bg-white border border-slate-100 rounded-3xl shadow-xl opacity-0 translate-y-4 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 p-2 overflow-hidden">
                 <div className="px-4 py-3 border-b border-slate-50 mb-2">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-0.5">Account</p>
                    <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                 </div>
                 <button className="w-full text-left px-4 py-3 text-xs font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">DASHBOARD</button>
                 <button className="w-full text-left px-4 py-3 text-xs font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">MY TICKETS</button>
                 <div className="h-px bg-slate-50 my-1" />
                 <button 
                   onClick={logout}
                   className="w-full text-left px-4 py-3 text-xs font-black text-red-500 hover:bg-red-50 rounded-xl flex items-center gap-2 transition-colors"
                 >
                    <LogOut size={14} /> SIGN OUT
                 </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className={`text-xs font-black uppercase tracking-widest px-2 transition-colors ${isScrolled ? 'text-slate-600 hover:text-primary' : 'text-white/80 hover:text-white'}`}>Login</Link>
              <Link to="/signup" className="btn-primary !py-3 !px-6">Join Now</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
