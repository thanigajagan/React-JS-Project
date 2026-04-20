import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const PosterCard = ({ event }) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="scroll-item poster-container group cursor-pointer"
      onClick={() => navigate(`/event/${event.id}`)}
    >
      <img src={event.image} alt={event.artist} />
      <div className="poster-overlay">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-primary px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Selling Fast</span>
            <div className="flex items-center gap-1 text-yellow-400 text-xs">
              <Star size={10} fill="currentColor" />
              <span>4.9</span>
            </div>
          </div>
          <h3 className="text-xl font-serif line-clamp-1">{event.artist}</h3>
          <p className="text-xs text-text-secondary line-clamp-1 opacity-70 mb-2">{event.title}</p>
          
          <div className="space-y-1.5 border-t border-white/10 pt-3">
            <div className="flex items-center gap-2 text-[10px] text-text-secondary uppercase tracking-widest">
              <Calendar size={12} className="text-primary" />
              <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-text-secondary uppercase tracking-widest">
              <MapPin size={12} className="text-secondary" />
              <span>{event.location}</span>
            </div>
          </div>
          
          <div className="pt-3 flex items-center justify-between">
             <span className="text-lg font-bold">${event.price}</span>
             <button className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                +
             </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PosterCard;
