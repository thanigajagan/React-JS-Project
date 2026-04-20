import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket, CreditCard, ChevronRight, User, Mail, Shield, Check, Info, Lock, MapPin } from 'lucide-react';
import { eventService } from '../services/eventService';
import { useAuth } from '../context/AuthContext';
import SeatMap from '../components/SeatMap';

const Booking = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvent = async () => {
      const data = await eventService.getEventById(id);
      setEvent(data);
      setLoading(false);
    };
    fetchEvent();
  }, [id]);

  const toggleSeat = (seatId) => {
    setSelectedSeats(prev => 
      prev.includes(seatId) ? prev.filter(s => s !== seatId) : [...prev, seatId]
    );
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else navigate('/success', { state: { event, ticketCount: selectedSeats.length, selectedSeats } });
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-bg-main">
        <div className="w-10 h-10 border-4 border-slate-100 border-t-primary rounded-full animate-spin" />
    </div>
  );

  if (!event) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-bg-main space-y-6">
       <p className="text-xl font-bold text-slate-400 uppercase tracking-widest">Entry Target Not Found</p>
       <button onClick={() => navigate('/')} className="btn-primary">Return to Base</button>
    </div>
  );

  const totalAmount = (event.price * selectedSeats.length) + (selectedSeats.length > 0 ? 12.50 : 0);

  return (
    <div className="min-h-screen bg-bg-main pb-32 pt-24">
      <div className="section-container">
        
        {/* Progress Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
           <div className="space-y-1">
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Checkout Experience</p>
              <h1 className="text-4xl font-black text-slate-900">{step === 1 ? 'Select Your Exposure' : step === 2 ? 'Identity Check' : 'Secure Settlement'}</h1>
           </div>
           
           <div className="flex items-center gap-4 bg-white p-2 rounded-[24px] shadow-sm border border-slate-100">
             {[1, 2, 3].map((s) => (
                <div 
                  key={s} 
                  className={`px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-500 ${
                    step === s ? 'bg-primary text-white shadow-lg' : 'text-slate-300'
                  }`}
                >
                   Step 0{s}
                </div>
             ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Interaction Area */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white p-8 md:p-12 rounded-[40px] shadow-premium border border-slate-100"
                >
                   <div className="flex items-center justify-between mb-12">
                      <div className="space-y-1">
                         <h3 className="text-xl font-black text-slate-900">Virtual Theatre</h3>
                         <p className="text-xs text-slate-400 font-medium">Click to select or deselect seats</p>
                      </div>
                      <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest bg-primary/5 px-4 py-2 rounded-xl">
                         <Lock size={12} /> Live Inventory
                      </div>
                   </div>
                   <SeatMap selectedSeats={selectedSeats} onToggleSeat={toggleSeat} />
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white p-12 rounded-[40px] shadow-premium border border-slate-100 space-y-10"
                >
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
                         <input type="text" defaultValue={user?.name} className="input-field w-full" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
                         <input type="email" defaultValue={user?.email} className="input-field w-full" />
                      </div>
                   </div>
                   <div className="p-8 bg-slate-50 rounded-[32px] flex gap-6 items-center border border-slate-100">
                      <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center shrink-0">
                         <Mail className="text-primary" size={24} />
                      </div>
                      <p className="text-sm text-slate-500 font-medium leading-relaxed">
                         Tickets will be dispatched digitally to this email address within 2 minutes of checkout completion.
                      </p>
                   </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-12 rounded-[40px] shadow-premium border border-slate-100 space-y-10"
                >
                   <div className="max-w-md mx-auto space-y-8">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cardhold Number</label>
                         <div className="relative">
                            <CreditCard className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                            <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="input-field w-full !pl-14" />
                         </div>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expiry</label>
                            <input type="text" placeholder="MM/YY" className="input-field w-full" />
                         </div>
                         <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">CVV Code</label>
                            <input type="text" placeholder="000" className="input-field w-full" />
                         </div>
                      </div>
                      <div className="flex items-center justify-center gap-6 pt-6 grayscale opacity-30">
                         <Shield size={32} />
                         <Lock size={32} />
                         <Check size={32} />
                      </div>
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar Summary */}
          <aside className="lg:col-span-4 space-y-8">
             <div className="bg-white rounded-[40px] shadow-premium border border-slate-100 overflow-hidden">
                <div className="bg-slate-900 p-8 text-white relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full translate-x-10 -translate-y-10" />
                   <h3 className="text-lg font-black relative z-10">Order Summary</h3>
                </div>
                
                <div className="p-8 space-y-8">
                   <div className="flex gap-4">
                      <div className="w-16 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0 shadow-sm">
                         <img src={event.image} className="w-full h-full object-cover" />
                      </div>
                      <div className="space-y-1">
                         <p className="text-xs font-black text-primary uppercase tracking-widest">Global Admission</p>
                         <h4 className="font-bold text-slate-900 truncate max-w-[180px]">{event.artist}</h4>
                         <div className="flex items-center gap-1.5 text-slate-400 italic text-[10px]">
                            <MapPin size={10} />
                            <span>{event.location}</span>
                         </div>
                      </div>
                   </div>

                   <div className="space-y-4 pt-4 border-t border-slate-50">
                      <div className="flex justify-between items-center px-1">
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Selected Allocation</span>
                         <span className="text-[10px] font-bold text-slate-900">{selectedSeats.length} Tickets</span>
                      </div>
                      <div className="flex flex-wrap gap-2 min-h-10">
                         {selectedSeats.length > 0 ? (
                            selectedSeats.map(s => (
                               <span key={s} className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-black text-slate-900">{s}</span>
                            ))
                         ) : (
                            <span className="text-[10px] text-slate-300 italic px-1">Waiting for selection...</span>
                         )}
                      </div>
                   </div>

                   <div className="space-y-3 pt-6 border-t border-slate-50">
                      <div className="flex justify-between text-xs font-bold">
                         <span className="text-slate-400 uppercase tracking-widest">Base Value</span>
                         <span className="text-slate-900 font-mono">${(event.price * selectedSeats.length).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-xs font-bold">
                         <span className="text-slate-400 uppercase tracking-widest">Tech Service</span>
                         <span className="text-slate-900 font-mono">${(selectedSeats.length > 0 ? 12.50 : 0).toFixed(2)}</span>
                      </div>
                      <div className="pt-6 flex flex-col items-center">
                         <div className="w-full h-px bg-slate-100 mb-6" />
                         <div className="w-full flex justify-between items-end">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Impact</span>
                            <span className="text-4xl font-black text-primary tracking-tighter">${totalAmount.toFixed(2)}</span>
                         </div>
                      </div>
                   </div>

                   <button 
                     disabled={selectedSeats.length === 0}
                     onClick={handleNext}
                     className="w-full btn-primary flex items-center justify-center gap-2 group"
                   >
                     <span>{step === 3 ? 'Confirm Order' : 'Continue Sequence'}</span>
                     <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                   </button>
                </div>
             </div>
             
             <div className="flex items-center justify-center gap-3 text-slate-300">
                <Shield size={16} />
                <span className="text-[9px] font-black uppercase tracking-[0.3em]">Encrypted Booking Protocol</span>
             </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Booking;
