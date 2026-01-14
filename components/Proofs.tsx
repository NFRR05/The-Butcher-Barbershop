
import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const REVIEWS = [
  {
    name: "Matteo G.",
    role: "Cliente Verificato",
    content: "La migliore sfumatura della zona di Varese. La precisione qui è un'ossessione, non un optional. Un vero professionista.",
    avatar: "https://i.pravatar.cc/150?u=matteo"
  },
  {
    name: "Simone V.",
    role: "Cliente Verificato",
    content: "Atmosfera incredibile. Ti senti a casa mentre ricevi un servizio di altissimo livello. Il caffè poi è la ciliegina sulla torta.",
    avatar: "https://i.pravatar.cc/150?u=simone"
  },
  {
    name: "Federico L.",
    role: "Cliente Verificato",
    content: "The Butcher è la gemma nascosta di Marnate. Sanno esattamente come gestire ogni tipo di capello. Mai più senza.",
    avatar: "https://i.pravatar.cc/150?u=federico"
  },
  {
    name: "Gianluca M.",
    role: "Cliente Verificato",
    content: "Qualità costante. Vengo qui da 3 anni e non sono mai uscito deluso. Puntualità e pulizia al top.",
    avatar: "https://i.pravatar.cc/150?u=gianluca"
  },
  {
    name: "Alessandro P.",
    role: "Cliente Verificato",
    content: "Prodotti premium e una mano ferma. È più di un taglio di capelli, è un momento di relax totale nel caos quotidiano.",
    avatar: "https://i.pravatar.cc/150?u=alessandro"
  },
  {
    name: "Roberto F.",
    role: "Cliente Verificato",
    content: "Davide e il team sono veri artisti. Professionalità millimetrica e ottimi consigli sullo stile più adatto a te.",
    avatar: "https://i.pravatar.cc/150?u=roberto"
  }
];

const ScrollingRow = ({ items, direction = 1, speed = 40 }: { items: typeof REVIEWS, direction?: 1 | -1, speed?: number }) => {
  return (
    <div className="flex overflow-hidden group select-none">
      <motion.div
        animate={{
          x: direction === 1 ? [0, -1920] : [-1920, 0],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: speed,
            ease: "linear",
          },
        }}
        className="flex gap-6 py-4 pr-6"
      >
        {[...items, ...items, ...items].map((review, idx) => (
          <div
            key={idx}
            className="w-[350px] md:w-[450px] flex-shrink-0 bg-white border border-gray-100/80 rounded-[2.5rem] p-10 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_60px_-10px_rgba(0,0,0,0.06)] hover:border-gray-200 transition-all duration-500"
          >
            <div className="mb-6">
              <Quote className="text-black w-8 h-8 opacity-80" strokeWidth={1.5} />
            </div>
            <p className="text-gray-900 text-lg md:text-xl font-medium leading-relaxed mb-8 tracking-tight">
              "{review.content}"
            </p>
            <div className="flex items-center gap-4">
              <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h4 className="font-bold text-gray-900 text-base">{review.name}</h4>
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{review.role}</p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export const Proofs: React.FC = () => {
  return (
    <section id="testimonials" className="py-32 bg-[#fafafa] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center bg-black rounded-full pl-1 pr-6 py-1.5 shadow-xl mb-12 hover:scale-105 transition-transform cursor-pointer"
          >
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center mr-3">
              <span className="text-white text-xs">★</span>
            </div>
            <span className="text-white text-[13px] font-bold tracking-tight">Valutato 4.9/5 da oltre 500 persone</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-gray-900 tracking-[-0.04em] leading-[0.9] max-w-4xl"
          >
            Cosa dicono di noi <br />
            <span className="text-gray-300">i nostri clienti.</span>
          </motion.h2>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <ScrollingRow items={REVIEWS.slice(0, 3)} direction={1} speed={50} />
        <ScrollingRow items={REVIEWS.slice(3, 6)} direction={-1} speed={60} />
      </div>
    </section>
  );
};
