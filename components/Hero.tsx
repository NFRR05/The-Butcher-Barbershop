
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import heroPrecision from '../assets/images/hero-tools.jpg';
import heroRitual from '../assets/images/hero-ritual.jpg';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Parallax effects for different elements
  const textY = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  // Proximity mouse effect
  const mouseX = useSpring(0, { stiffness: 150, damping: 30 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX / innerWidth - 0.5) * 40);
    mouseY.set((clientY / innerHeight - 0.5) * 40);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 px-6 overflow-hidden bg-white"
    >
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 text-center max-w-4xl"
      >
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-6xl md:text-8xl lg:text-9xl font-extrabold text-gray-900 leading-[0.9] tracking-[-0.05em] mb-10"
        >
          Taglio d'eccellenza, <br />
          <span className="text-gray-300">stile senza tempo.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed font-medium"
        >
          Eleva la tua esperienza di grooming presso The Butcher. Uniamo l'artigianato tradizionale a un'atmosfera moderna e sofisticata.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <a
            href="https://www.my-booking-app.com/booking/home/GKRxSpDgpxP7yQznD7UwsVXuUkEuV7ks"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-10 py-5 bg-black text-white text-lg font-bold rounded-2xl shadow-xl hover:bg-gray-800 transition-all hover:-translate-y-1 active:scale-95 whitespace-nowrap inline-flex justify-center items-center"
            aria-label="Prenota un appuntamento (si apre in una nuova finestra)"
          >
            <span className="sm:hidden">Prenota Ora</span>
            <span className="hidden sm:inline">Prenota un Appuntamento</span>
          </a>
          <button className="w-full sm:w-auto px-10 py-5 bg-white text-black text-lg font-bold rounded-2xl border border-gray-100 shadow-sm hover:bg-gray-50 transition-all active:scale-95">
            Scopri i Servizi
          </button>
        </motion.div>
      </motion.div>

      {/* Floating images */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
        whileInView={{ opacity: 1, scale: 1, rotate: -12 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        style={{ x: mouseX, y: mouseY }}
        className="absolute bottom-20 left-10 md:left-20 w-56 h-72 md:w-72 md:h-96 bg-gray-100 rounded-[3rem] overflow-hidden shadow-2xl hidden lg:block"
      >
        <img
          src={heroPrecision}
          alt="Precisione nel taglio"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 8 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        style={{ x: useTransform(mouseX, (v) => -v), y: useTransform(mouseY, (v) => -v) }}
        className="absolute top-40 right-10 md:right-20 w-56 h-72 md:w-72 md:h-96 bg-gray-100 rounded-[3rem] overflow-hidden shadow-2xl hidden lg:block"
      >
        <img
          src={heroRitual}
          alt="Rituale di benessere"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </section>
  );
};

