import React from 'react';
import { motion } from 'framer-motion';

export const EventSkeleton = () => (
  <motion.div 
    initial={{ opacity: 0.6 }}
    animate={{ opacity: [0.6, 0.8, 0.6] }}
    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    className="flex-shrink-0 w-[300px] aspect-[2/3] rounded-[32px] bg-slate-100 shimmer-wrapper relative overflow-hidden border border-slate-50"
  >
    <div className="shimmer-bg absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-shimmer" />
    
    <div className="absolute bottom-0 left-0 right-0 h-1/3 p-10 space-y-6">
      <motion.div 
        animate={{ width: ["60%", "75%", "60%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="h-6 bg-slate-200/60 rounded-full" 
      />
      <motion.div 
        animate={{ width: ["40%", "50%", "40%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        className="h-4 bg-slate-200/40 rounded-full" 
      />
    </div>
    
    <div className="absolute top-8 right-8 w-12 h-12 rounded-2xl bg-slate-200/30" />
  </motion.div>
);

export const HeroSkeleton = () => (
  <div className="h-screen min-h-[750px] w-full bg-slate-50 shimmer-wrapper relative overflow-hidden">
    <div className="shimmer-bg absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shimmer-slow" />
    
    <div className="section-container relative h-full flex items-center">
      <div className="max-w-4xl space-y-12">
        <motion.div 
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="h-10 w-48 bg-slate-200/40 rounded-full" 
        />
        <div className="space-y-8">
          <div className="h-32 w-full bg-slate-200/60 rounded-3xl" />
          <div className="h-8 w-1/2 bg-slate-200/40 rounded-full" />
        </div>
        
        <div className="flex gap-6 pt-8">
           <div className="h-16 w-48 bg-slate-200/50 rounded-2xl" />
           <div className="h-16 w-16 bg-slate-200/30 rounded-full" />
        </div>
      </div>
    </div>
  </div>
);
