import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Flame } from 'lucide-react';

const EventPoster = ({ event }) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="cursor-pointer poster-card group"
      onClick={() => navigate(`/event/${event.id}`)}
    >
      <div className="bg-white rounded-[32px] overflow-hidden shadow-premium transition-all duration-700 group-hover:shadow-premium-hover group-hover:-translate-y-2 border border-slate-100">
        {/* Image Container with Hover Reveal */}
        <div className="relative aspect-[4/5] overflow-hidden">
          <img 
            src={event.image} 
            alt={event.artist} 
            className="w-full h-full object-cover transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-110"
          />
          
          {/* Status Badges */}
          <div className="absolute z-20 flex flex-col gap-2 top-4 left-4">
             <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[9px] font-black text-white uppercase tracking-widest">{event.viewers} Viewers</span>
             </div>
             {event.sellingFast && (
               <div className="flex items-center gap-1.5 bg-primary/20 backdrop-blur-md border border-primary/30 px-3 py-1.5 rounded-full">
                  <Flame size={10} className="text-primary fill-primary" />
                  <span className="text-[9px] font-black text-primary-light uppercase tracking-widest">Selling fast</span>
               </div>
             )}
          </div>

          {/* Book Now Overlay - Reveal on Hover */}
          <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
             <motion.button 
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               className="bg-white text-primary font-black text-[10px] uppercase tracking-[0.2em] px-8 py-4 rounded-2xl shadow-2xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100"
             >
                Book Tickets
             </motion.button>
          </div>
        </div>

        {/* Content Section - Clear & Modern */}
        <div className="p-6 space-y-4">
           <div className="space-y-1">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.1em]">{event.category}</span>
              <h3 className="text-xl font-extrabold leading-tight transition-colors text-slate-900 group-hover:text-primary">{event.artist}</h3>
           </div>

           <div className="flex flex-col gap-2 text-xs italic font-medium text-slate-400">
              <div className="flex items-center gap-2">
                 <Calendar size={12} className="text-slate-300" />
                 <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2">
                 <MapPin size={12} className="text-slate-300" />
                 <span>{event.location}</span>
              </div>
           </div>

           <div className="flex items-baseline justify-between pt-2">
              <div className="flex flex-col">
                 <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">Admission from</span>
                 <span className="text-2xl font-black text-slate-900">${event.price}</span>
              </div>
              <span className="text-[10px] font-black text-green-500 uppercase tracking-widest bg-green-50 px-2 py-1 rounded-md">Live Now</span>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EventPoster;
