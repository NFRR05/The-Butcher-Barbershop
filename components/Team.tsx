
import React from 'react';
import { motion } from 'framer-motion';

const BARBERS = [
  {
    name: "The Butcher",
    specialty: "Maestro Artigiano",
    image: "https://images.unsplash.com/photo-1517832207067-4db24a2ae47c?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Davide",
    specialty: "Specialista Modern Fades",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
  }
];

export const Team: React.FC = () => {
  return (
    <section id="team" className="pt-32 pb-12 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gray-900 font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Gli Artigiani
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tighter"
          >
            Incontra i Barbieri
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {BARBERS.map((barber, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8, ease: [0.21, 1.02, 0.47, 0.98] }}
              className="group relative flex flex-col items-center"
            >
              <div className="relative aspect-[4/5] w-full rounded-[3.5rem] overflow-hidden mb-8 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.1)] group-hover:shadow-[0_30px_60px_-10px_rgba(0,0,0,0.15)] transition-all duration-500">
                <img 
                  src={barber.image} 
                  alt={barber.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-10 pointer-events-none transition-opacity duration-300"
                >
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-gray-300 font-bold text-xs tracking-widest uppercase mb-1 block">Specializzazione</span>
                    <p className="text-white text-2xl font-bold tracking-tight">{barber.specialty}</p>
                  </div>
                </motion.div>
              </div>

              <div className="px-4 text-center">
                <h3 className="text-3xl font-extrabold text-gray-900 tracking-tight group-hover:text-black transition-colors">
                  {barber.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
