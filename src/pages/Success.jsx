import React, { useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Download, Share2, Ticket, MapPin, Calendar, QrCode, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const Success = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { event, ticketCount, selectedSeats } = location.state || {};

  useEffect(() => {
    if (!event) {
      navigate('/');
      return;
    }

    const end = Date.now() + 3 * 1000;
    const colors = ['#FF4D4D', '#FF2E2E', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }, [event, navigate]);

  if (!event) return null;

  return (
    <div className="section-container min-h-screen py-24 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="text-center space-y-16 max-w-2xl w-full"
      >
        <div className="space-y-6">
           <motion.div 
             initial={{ scale: 0 }}
             animate={{ scale: 1 }}
             transition={{ type: 'spring', damping: 15, stiffness: 300, delay: 0.2 }}
             className="w-24 h-24 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center mx-auto text-white shadow-2xl shadow-primary/40 border-4 border-white"
           >
              <CheckCircle size={48} strokeWidth={2.5} />
           </motion.div>
           <div className="space-y-4">
              <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter">It's Official.</h1>
              <p className="text-xl text-slate-400 font-medium">Your global exposure has been authenticated.</p>
           </div>
        </div>

        {/* Digital Admission Pass - Commercial Grade */}
        <motion.div 
           initial={{ y: 40, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.4 }}
           className="relative bg-white rounded-[40px] shadow-premium border border-slate-100 overflow-hidden flex flex-col md:flex-row"
        >
           {/* Event Portion */}
           <div className="flex-grow p-10 space-y-10 border-b md:border-b-0 md:border-r border-dashed border-slate-200 relative">
              {/* Ticket Notches */}
              <div className="absolute -bottom-4 md:bottom-auto md:-right-4 md:top-1/2 md:-translate-y-1/2 w-8 h-8 bg-bg-main rounded-full border border-slate-100" />
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-bg-main rounded-full border border-slate-100 hidden md:block" />
              
              <div className="flex justify-between items-start text-left">
                 <div className="space-y-2">
                    <span className="text-[9px] font-black text-primary uppercase tracking-[0.3em]">Official Admission Pass</span>
                    <h2 className="text-4xl font-black text-slate-900 leading-none tracking-tight">{event.artist}</h2>
                    <p className="text-slate-400 italic text-sm font-medium">{event.title}</p>
                 </div>
                 <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100">
                    <Ticket className="text-primary" size={24} />
                 </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 border-t border-slate-50 text-left">
                 <div className="space-y-1">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Global Date</span>
                    <p className="font-bold text-sm text-slate-900">{event.date}</p>
                 </div>
                 <div className="space-y-1">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Activation</span>
                    <p className="font-bold text-sm text-slate-900">19:30 EST</p>
                 </div>
                 <div className="space-y-1">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Allocations</span>
                    <p className="font-bold text-sm text-slate-900 truncate">{selectedSeats?.join(', ')}</p>
                 </div>
              </div>

              <div className="flex items-center gap-2 pt-2 text-left">
                 <MapPin size={12} className="text-primary" />
                 <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none">{event.venue || 'Global Hub'}, {event.location}</span>
              </div>
           </div>

           {/* Code Portion */}
           <div className="md:w-64 bg-slate-50 p-10 flex flex-col items-center justify-center gap-8 relative overflow-hidden">
              <div className="bg-white p-5 rounded-[32px] shadow-sm border border-slate-100 ring-8 ring-white">
                 <QrCode size={90} className="text-slate-900" strokeWidth={1.5} />
              </div>
              <div className="w-full space-y-3">
                 <div className="flex justify-between px-1">
                   <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Audit ID</span>
                   <span className="text-[8px] font-black text-primary uppercase tracking-widest">#CZ-{Math.random().toString(36).substring(7).toUpperCase()}</span>
                 </div>
                 <div className="h-4 w-full bg-slate-900 rounded-sm flex gap-[1px] p-0.5">
                    {Array.from({length: 30}).map((_, i) => (
                      <div key={i} className="h-full bg-white/20 flex-grow" style={{width: Math.random()*4+'px'}} />
                    ))}
                 </div>
              </div>
           </div>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-6 pt-12 justify-center">
           <button className="btn-primary flex items-center justify-center gap-3">
              <Download size={18} /> Download Passport
           </button>
           <button className="bg-white border-2 border-slate-100 text-slate-900 rounded-[20px] py-4 px-10 flex items-center justify-center gap-3 font-black text-[10px] uppercase tracking-widest hover:border-slate-300 transition-all">
              <Share2 size={18} /> Notify Circle
           </button>
        </div>

        <Link to="/" className="inline-flex items-center gap-3 pt-12 text-primary font-black uppercase text-[10px] tracking-widest hover:underline group">
           Observe more events <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </div>
  );
};

export default Success;
