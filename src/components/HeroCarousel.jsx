import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar, MapPin, Ticket, Flame } from 'lucide-react';

const HeroCarousel = ({ events = [] }) => {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % events.length);
  }, [events.length]);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + events.length) % events.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  if (events.length === 0) return null;

  const currentEvent = events[current];

  return (
    <div className="relative h-[85vh] min-h-[600px] w-full overflow-hidden bg-slate-900 group">
      {/* Background Images */}
      <AnimatePresence mode='wait'>
        <motion.div
           key={current}
           initial={{ opacity: 0, scale: 1.1 }}
           animate={{ opacity: 1, scale: 1 }}
           exit={{ opacity: 0, scale: 1.05 }}
           transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
           className="absolute inset-0"
        >
           <img src={currentEvent.image} alt={currentEvent.artist} className="w-full h-full object-cover" />
           {/* Sophisticated Overlays */}
           <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent z-10" />
           <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg-main to-transparent z-10" />
        </motion.div>
      </AnimatePresence>

      <div className="section-container relative h-full flex items-center z-20">
        <div className="max-w-3xl text-white">
          <motion.div 
             key={`content-${current}`}
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1, delay: 0.2 }}
             className="space-y-8"
          >
            {/* Artistic Badge */}
            <div className="flex items-center gap-3">
               <div className="bg-primary/20 backdrop-blur-md border border-primary/30 px-4 py-1.5 rounded-full flex items-center gap-2">
                  <Flame size={14} className="text-primary fill-primary" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-light">Featured Event</span>
               </div>
               <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">{currentEvent.category}</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-7xl md:text-8xl font-black leading-[0.9] tracking-tighter">
                {currentEvent.artist}
              </h1>
              <p className="text-xl md:text-2xl font-medium text-white/60 italic max-w-xl">
                {currentEvent.title}
              </p>
            </div>

            <div className="flex items-center gap-8 pt-6">
               <div className="flex items-center gap-3">
                  <Calendar size={18} className="text-primary" />
                  <span className="text-sm font-bold">{currentEvent.date}</span>
               </div>
               <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-primary" />
                  <span className="text-sm font-bold">{currentEvent.location}</span>
               </div>
            </div>

            <div className="pt-10">
               <button 
                 onClick={() => navigate(`/event/${currentEvent.id}`)}
                 className="btn-primary !px-12 !py-6 !text-sm !rounded-2xl"
               >
                 Book Your Experience
               </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Modern Controls */}
      <div className="absolute bottom-12 left-0 right-0 z-30">
        <div className="section-container flex items-center justify-between">
           <div className="flex items-center gap-6">
              <button 
                onClick={prevSlide}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={nextSlide}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
              >
                <ChevronRight size={20} />
              </button>
           </div>

           <div className="flex gap-3">
              {events.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`carousel-indicator ${current === i ? 'carousel-indicator-active' : ''}`}
                />
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default HeroCarousel;
