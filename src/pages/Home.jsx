import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroCarousel from '../components/HeroCarousel';
import EventPoster from '../components/EventPoster';
import { EventSkeleton } from '../components/Skeleton';
import { eventService } from '../services/eventService';

const Home = () => {
  const [data, setData] = useState({ trending: [], upcoming: [], recommended: [] });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const homeData = await eventService.getHomeData();
      setData(homeData);
      setLoading(false);
    };
    loadData();
  }, []);

  const categories = ['All', 'Concerts', 'Theater', 'Sports', 'Standup'];

  const filteredEvents = (events) => {
    if (!events) return [];
    if (filter === 'All') return events;
    return events.filter(e => e.category.toLowerCase().includes(filter.toLowerCase()));
  };

  return (
    <div className="min-h-screen pb-32">
      <HeroCarousel events={data.recommended.slice(0, 3)} />

      {/* Category Pills - Modern Navigation */}
      <div className="section-container -mt-10 mb-20 relative z-30">
        <div className="bg-white/70 backdrop-blur-xl border border-white/40 p-3 rounded-[32px] shadow-2xl flex flex-wrap gap-2 lg:w-fit">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3.5 rounded-[22px] text-xs font-black uppercase tracking-widest transition-all duration-500 ${
                filter === cat 
                ? 'bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg shadow-primary/30' 
                : 'bg-white/50 text-slate-400 hover:bg-white hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <main className="space-y-4">
        {/* Trending Section */}
        <section className="py-20">
          <div className="section-container">
            <div className="section-heading">
              <p>Viral Right Now</p>
              <h2>Trending Worldwide</h2>
            </div>
            <div className="scroll-row">
              <AnimatePresence mode="wait">
                {loading ? (
                  Array.from({length: 4}).map((_, i) => <EventSkeleton key={i} />)
                ) : (
                  filteredEvents(data.trending).map(event => (
                    <EventPoster key={event.id} event={event} />
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Banner Break - Commercial Style */}
        <div className="section-container">
           <div className="w-full h-[250px] rounded-[48px] bg-slate-900 relative overflow-hidden group">
              <img 
                src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?q=80&w=2000&auto=format&fit=crop" 
                className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000" 
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10 space-y-4">
                 <h3 className="text-3xl md:text-4xl text-white font-black tracking-tight">Stay ahead of the pulse.</h3>
                 <p className="text-white/60 text-sm font-medium">Join 50,000+ fans getting early access to global world tours.</p>
                 <button className="btn-primary !px-12 !py-4">Join The Club</button>
              </div>
           </div>
        </div>

        {/* Recommended Section */}
        <section className="py-20">
          <div className="section-container">
            <div className="section-heading">
              <p>Handpicked For You</p>
              <h2>Recommended Exposure</h2>
            </div>
            <div className="scroll-row">
              <AnimatePresence mode="wait">
                {loading ? (
                  Array.from({length: 4}).map((_, i) => <EventSkeleton key={i} />)
                ) : (
                  filteredEvents(data.recommended).map(event => (
                    <EventPoster key={event.id} event={event} />
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Upcoming Section */}
        <section className="py-20">
          <div className="section-container">
            <div className="section-heading">
               <p>Mark Your Calender</p>
               <h2>Upcoming Performances</h2>
            </div>
            <div className="scroll-row">
              {loading ? (
                Array.from({length: 4}).map((_, i) => <EventSkeleton key={i} />)
              ) : (
                filteredEvents(data.upcoming).map(event => (
                  <EventPoster key={event.id} event={event} />
                ))
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
