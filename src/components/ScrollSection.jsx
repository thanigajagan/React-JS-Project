import React from 'react';
import { ChevronRight } from 'lucide-react';

const ScrollSection = ({ title, subtitle, children }) => {
  return (
    <section className="py-20 first:pt-10 overflow-hidden">
      <div className="section-container relative">
        <div className="section-heading">
          <h2>{title}</h2>
          {subtitle && (
            <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] font-sans">
              Discover {subtitle}
            </p>
          )}
        </div>
        
        <div className="relative group/scroll px-1">
           <div className="scroll-row">
             {children}
             {/* Dynamic Spacer for Peek Effect */}
             <div className="flex-shrink-0 w-24 h-full" />
           </div>
           
           {/* Visual Depth Indicators */}
           <div className="absolute right-0 top-0 bottom-12 w-48 bg-gradient-to-l from-bg-main via-bg-main/20 to-transparent pointer-events-none z-10" />
           <div className="absolute left-0 top-0 bottom-12 w-12 bg-gradient-to-r from-bg-main/40 to-transparent pointer-events-none z-10" />
        </div>
      </div>
    </section>
  );
};

export default ScrollSection;
