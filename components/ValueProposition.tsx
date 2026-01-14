
import React, { useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

export const ValueProposition: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useSpring(0, { stiffness: 100, damping: 30 });
  const mouseY = useSpring(0, { stiffness: 100, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set((e.clientX - centerX) / 10);
    mouseY.set((e.clientY - centerY) / 10);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const shape1X = useTransform(mouseX, (v) => v * 1.5);
  const shape1Y = useTransform(mouseY, (v) => v * 1.5);

  return (
    <section id="about" className="py-24 px-6 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-[1.1] tracking-tighter mb-10">
              Più di un taglio. <br />
              <span className="text-gray-300">Un rituale di cura.</span>
            </h2>
            <p className="text-xl text-gray-500 mb-8 leading-relaxed font-medium">
              Nel cuore di Marnate, abbiamo creato uno spazio dove la precisione incontra la tranquillità. Nessuna fretta, solo barbieri esperti che dedicano il tempo necessario per comprendere il tuo stile.
            </p>
            <p className="text-xl text-gray-500 mb-12 leading-relaxed font-medium">
              Utilizziamo esclusivamente prodotti italiani di alta gamma e tecniche artigianali per garantire che ogni visita sia un momento di autentica rigenerazione.
            </p>
            
            <div className="flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-14 h-14 rounded-full border-4 border-white overflow-hidden bg-gray-100 shadow-sm">
                    <img src={`https://i.pravatar.cc/150?u=user${i}`} alt="cliente" className="grayscale" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900 tracking-tight">Valutato 4.9/5 stelle</p>
                <p className="text-sm text-gray-400 font-medium">da oltre 500 clienti a Marnate</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative cursor-none group"
          >
            <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] relative z-10 transition-transform duration-700 ease-out group-hover:scale-[1.01]">
              <img 
                src="https://images.unsplash.com/photo-1622286332307-0c73a9b71554?auto=format&fit=crop&q=80&w=1200" 
                alt="Il Rituale" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            
            <motion.div 
              style={{ x: shape1X, y: shape1Y }}
              className="absolute -top-12 -right-12 w-64 h-64 bg-gray-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"
            />
            
            <motion.div 
              style={{ x: useTransform(mouseX, (v) => v * 3), y: useTransform(mouseY, (v) => v * 3) }}
              className="absolute inset-0 pointer-events-none z-20 hidden group-hover:flex items-center justify-center"
            >
              <div className="px-6 py-3 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 text-black font-bold text-sm tracking-tight">
                VIVI IL RITUALE
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
