import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import Booking from './pages/Booking';
import Success from './pages/Success';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const location = useLocation();

  const pageVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={
              <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <Home />
              </motion.div>
            } />
            <Route path="/login" element={
              <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <Login />
              </motion.div>
            } />
            <Route path="/signup" element={
              <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <Signup />
              </motion.div>
            } />
            <Route path="/event/:id" element={
              <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <EventDetails />
              </motion.div>
            } />
            <Route path="/book/:id" element={
              <ProtectedRoute>
                <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                  <Booking />
                </motion.div>
              </ProtectedRoute>
            } />
            <Route path="/success" element={
              <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
                <Success />
              </motion.div>
            } />
          </Routes>
        </AnimatePresence>
      </main>
      
      <footer className="py-20 border-t border-slate-100 bg-white">
        <div className="section-container text-center space-y-4">
          <div className="flex justify-center items-center gap-2 mb-4">
             <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
                <span className="font-serif font-black text-sm">C</span>
             </div>
             <span className="font-serif text-xl tracking-tight text-slate-900">Concertzz Premium</span>
          </div>
          <p className="text-slate-400 text-sm">&copy; 2024 Concertzz Experiences. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
