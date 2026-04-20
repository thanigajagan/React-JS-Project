import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Ticket, ChevronRight, Info, Users, Shield, Clock, Flame, ArrowLeft } from 'lucide-react';
import { eventService } from '../services/eventService';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      const data = await eventService.getEventById(id);
      setEvent(data);
      setLoading(false);
    };
    fetchEvent();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-bg-main">
        <div className="w-10 h-10 border-4 border-slate-100 border-t-primary rounded-full animate-spin" />
    </div>
  );

  if (!event) return null;

  return (
    <div className="min-h-screen bg-bg-main pb-32">
      {/* Cinematic Hero Header */}
      <div className="relative h-[70vh] w-full overflow-hidden bg-slate-900 border-b border-white/5 shadow-2xl">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2 }}
          src={event.image} 
          className="w-full h-full object-cover opacity-60" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-main via-slate-900/40 to-transparent" />
        
        <div className="section-container absolute inset-0 flex flex-col justify-end pb-20">
           <button 
             onClick={() => navigate(-1)}
             className="absolute top-32 left-8 md:bg-white/10 p-3 rounded-full text-white backdrop-blur-md hover:bg-white/20 transition-all border border-white/10"
           >
              <ArrowLeft size={18} />
           </button>

           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             className="space-y-6 max-w-4xl"
           >
              <div className="flex items-center gap-3">
                 <div className="bg-primary/20 backdrop-blur-md border border-primary/30 px-4 py-1.5 rounded-full flex items-center gap-2">
                    <Flame size={14} className="text-primary fill-primary" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-light">High Demand Experience</span>
                 </div>
                 <span className="text-white/60 text-[10px] font-black uppercase tracking-widest">{event.category}</span>
              </div>
              <h1 className="text-7xl md:text-9xl font-black text-white leading-none tracking-tighter drop-shadow-2xl">
                {event.artist}
              </h1>
              <p className="text-2xl text-white/60 font-medium italic">{event.title}</p>
           </motion.div>
        </div>
      </div>

      <div className="section-container -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Detailed Narrative */}
          <div className="lg:col-span-8 space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-12 rounded-[40px] shadow-premium border border-slate-100"
            >
               <h3 className="text-2xl font-black text-slate-900 mb-8 border-b border-slate-50 pb-6">Phase Insights</h3>
               <div className="prose prose-slate max-w-none text-slate-500 leading-relaxed font-medium">
                  {event.description || `Prepare for an unprecedented sonic experience as ${event.artist} takes the stage for their ${event.title}. This performance represents a shift in contemporary music distribution, focusing on high-fidelity live audio and cinematic visual engineering.`}
               </div>

               <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 pt-12 border-t border-slate-50">
                  {[
                    { label: 'Duration', val: '180 Minutes' },
                    { label: 'Language', val: 'Global' },
                    { label: 'Rating', val: '16+ Admission' },
                    { label: 'Format', val: 'Live Action' }
                  ].map(item => (
                    <div key={item.label} className="space-y-1">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</p>
                       <p className="text-sm font-bold text-slate-900">{item.val}</p>
                    </div>
                  ))}
               </div>
            </motion.div>

            <div className="bg-slate-900 p-12 rounded-[40px] text-white overflow-hidden relative group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-1000" />
               <h3 className="text-2xl font-black relative z-10 mb-8">Venue Transmission</h3>
               <div className="flex gap-10 relative z-10">
                  <div className="flex-1 space-y-4">
                     <div className="flex items-center gap-3">
                        <MapPin size={20} className="text-primary" />
                        <span className="text-lg font-bold">{event.venue || 'Global Experience Hub'}</span>
                     </div>
                     <p className="text-white/40 text-sm leading-relaxed">{event.location}</p>
                  </div>
                  <div className="w-32 h-32 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center">
                     <MapPin className="text-white/20" size={48} />
                  </div>
               </div>
            </div>
          </div>

          {/* Precision Booking Card */}
          <aside className="lg:col-span-4">
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.5 }}
               className="bg-white rounded-[44px] shadow-premium border border-slate-100 p-8 space-y-10 sticky top-32"
             >
                <div className="space-y-6">
                   <div className="flex justify-between items-start">
                      <div className="space-y-1">
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Base Pass Value</span>
                         <h4 className="text-3xl font-black text-slate-900">${event.price}</h4>
                      </div>
                      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100">
                         <Ticket className="text-primary" size={24} />
                      </div>
                   </div>

                   <div className="space-y-4">
                      <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-[24px] border border-slate-100">
                         <Calendar className="text-primary" size={18} />
                         <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-sans">Scheduled Event</p>
                            <p className="text-sm font-bold text-slate-900">{event.date}</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-[24px] border border-slate-100">
                         <Clock className="text-primary" size={18} />
                         <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest font-sans">Door Sequence</p>
                            <p className="text-sm font-bold text-slate-900">19:30 Activation</p>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="space-y-4">
                   <button 
                     onClick={() => navigate(`/book/${id}`)}
                     className="w-full btn-primary !py-5 !rounded-3xl flex items-center justify-center gap-3"
                   >
                      Secure Exposure <ChevronRight size={18} />
                   </button>
                   <p className="text-center text-[9px] font-black text-slate-300 uppercase tracking-widest">Secure Handshake Protocol Active</p>
                </div>

                <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                   <div className="flex -space-x-3">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden">
                           <img src={`https://i.pravatar.cc/100?u=${i+10}`} alt="user" />
                        </div>
                      ))}
                   </div>
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">+{event.viewers} Active Viewing</span>
                </div>
             </motion.div>
          </aside>

        </div>
      </div>
    </div>
  );
};

export default EventDetails;