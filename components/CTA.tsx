
import React from 'react';
import { motion } from 'framer-motion';

export const CTA: React.FC = () => {
  return (
    <section className="pt-12 pb-32 px-6 bg-black">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-white rounded-[3rem] p-12 md:p-20 text-center overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(0,0,0,0.3),transparent)]" />
          </div>

          <h2 className="text-4xl md:text-7xl font-extrabold text-black mb-8 tracking-tighter leading-none relative z-10">
            Pronto per un <br className="md:hidden" /> nuovo stile?
          </h2>


          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
            <a
              href="https://www.my-booking-app.com/booking/home/GKRxSpDgpxP7yQznD7UwsVXuUkEuV7ks"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-5 bg-black text-white text-xl font-bold rounded-2xl hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 shadow-2xl whitespace-nowrap inline-flex justify-center items-center"
              aria-label="Prenota un appuntamento (si apre in una nuova finestra)"
            >
              <span className="sm:hidden">Prenota Ora</span>
              <span className="hidden sm:inline">Prenota Appuntamento</span>
            </a>
            <div className="text-gray-500 flex flex-col items-center sm:items-start">
              <span className="font-bold text-black">Orari di Apertura</span>
              <span className="text-sm">Mar - Sab: 09:00 - 19:30</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
