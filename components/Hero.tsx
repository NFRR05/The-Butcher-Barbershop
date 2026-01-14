
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // Parallax effects for different elements
  const textY = useTransform(scrollY, [0, 500], [0, 150]);
  const imageY = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  // Proximity mouse effect
  const mouseX = useSpring(0);
  const mouseY = useSpring(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX / innerWidth - 0.5) * 40);
    mouseY.set((clientY / innerHeight - 0.5) * 40);
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 px-6 overflow-hidden"
    >
      <motion.div 
        style={{ y: textY, opacity }}
        className="relative z-10 text-center max-w-4xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-wider uppercase mb-6"
        >
          Barbershop • Marnate, Italy
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-6xl md:text-8xl font-extrabold text-gray-900 leading-[1.1] tracking-tighter mb-8"
        >
          Sharp cuts, <br /> 
          <span className="text-gray-400">relaxed vibes.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Elevate your grooming experience at The Butcher. We blend traditional craftsmanship with a modern, laid-back atmosphere.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="w-full sm:w-auto px-8 py-4 bg-black text-white text-lg font-bold rounded-2xl shadow-2xl hover:bg-gray-800 hover:shadow-gray-200 transition-all hover:-translate-y-1">
            Book Now
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-black text-lg font-bold rounded-2xl border border-gray-100 shadow-sm hover:bg-gray-50 transition-all">
            View Services
          </button>
        </motion.div>
      </motion.div>

      {/* Floating images - Parallax Proximity */}
      <motion.div 
        style={{ x: mouseX, y: mouseY }}
        className="absolute bottom-20 left-10 md:left-20 w-48 h-64 md:w-64 md:h-80 bg-gray-200 rounded-[2.5rem] overflow-hidden shadow-2xl hidden lg:block rotate-[-12deg]"
      >
        <img 
          src="https://picsum.photos/seed/barber1/600/800" 
          alt="Barber at work" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      <motion.div 
        style={{ x: mouseX, y: useTransform(mouseY, (v) => -v) }}
        className="absolute top-40 right-10 md:right-20 w-48 h-64 md:w-64 md:h-80 bg-gray-200 rounded-[2.5rem] overflow-hidden shadow-2xl hidden lg:block rotate-[8deg]"
      >
        <img 
          src="https://picsum.photos/seed/barber2/600/800" 
          alt="Barber chair" 
          className="w-full h-full object-cover"
        />
      </motion.div>
    </section>
  );
};
