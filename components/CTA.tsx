
import React from 'react';
import { motion } from 'framer-motion';

export const CTA: React.FC = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-black rounded-[3rem] p-12 md:p-20 text-center overflow-hidden"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.4),transparent)]" />
          </div>

          <h2 className="text-4xl md:text-7xl font-extrabold text-white mb-8 tracking-tighter leading-none relative z-10">
            Ready for a <br className="md:hidden" /> fresh look?
          </h2>
          <p className="text-gray-400 text-xl md:text-2xl mb-12 max-w-2xl mx-auto relative z-10">
            Join the elite club of well-groomed men in Marnate. Your best haircut is just a click away.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
            <button className="w-full sm:w-auto px-10 py-5 bg-white text-black text-xl font-bold rounded-2xl hover:bg-gray-100 transition-all hover:scale-105 active:scale-95 shadow-2xl">
              Book Appointment
            </button>
            <div className="text-white/50 flex flex-col items-center sm:items-start">
               <span className="font-bold text-white">Opening Hours</span>
               <span className="text-sm">Tue - Sat: 9:00 - 19:30</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
