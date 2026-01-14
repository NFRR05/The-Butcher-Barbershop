
import React from 'react';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-center">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-6xl flex items-center justify-between px-6 py-3 bg-white/70 backdrop-blur-xl border border-white/20 rounded-2xl shadow-sm"
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-xl italic">B</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900">THE BUTCHER</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#services" className="hover:text-black transition-colors">Services</a>
          <a href="#about" className="hover:text-black transition-colors">Experience</a>
          <a href="#testimonials" className="hover:text-black transition-colors">Reviews</a>
        </div>

        <button className="px-5 py-2.5 bg-black text-white text-sm font-semibold rounded-xl hover:bg-gray-800 transition-all active:scale-95">
          Book Appointment
        </button>
      </motion.div>
    </nav>
  );
};
