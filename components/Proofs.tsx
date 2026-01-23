
import React from 'react';
import { motion } from 'framer-motion';
import { Quote, User } from 'lucide-react';

const REVIEWS = [
  {
    name: "Sergio G.",
    role: "Cliente Google",
    content: "Bravissimi e simpatici ,consigliato per tutte le età . Il locale e accogliente c'è musica di sottofondo."
  },
  {
    name: "Leo",
    role: "Cliente Google",
    content: "Ho avuto un'ottima esperienza al The Butcher, la barberia gestita da Gioacchino e Simone. Sono sempre puntuali e molto accurati nel loro lavoro... Consiglio vivamente!"
  },
  {
    name: "Gabriele M.",
    role: "Cliente Google",
    content: "Dopo anni alla ricerca del taglio perfetto, ho trovato un luogo dove ogni taglio riesce a stupirmi e valorizzarmi. Sempre disponibili, professionali e precisi."
  },
  {
    name: "Matteo B.",
    role: "Cliente Google",
    content: "Ormai una certezza, in poco tempo ti fanno un bel taglio e proprio come lo vuoi tu."
  },
  {
    name: "Marco T.",
    role: "Cliente Google",
    content: "Dopo svariati tentativi falliti da altre parti finalmente una rasatura barba professionale. Gioacchino professionale preparato e cordiale."
  },
  {
    name: "Riccardo L.",
    role: "Cliente Google",
    content: "Studio nuovo con un barbiere di molta esperienza! Ottimo rapporto qualità prezzo per il servizio offerto!"
  },
  {
    name: "Luca M.",
    role: "Cliente Google",
    content: "The Butcher è una barberia di prim'ordine: attrezzatissima, con professionisti esperti che sanno esattamente il fatto loro. Ogni taglio è preciso."
  },
  {
    name: "Gianmarco G.",
    role: "Cliente Google",
    content: "Ogni volta è una garanzia, da Gio servizio serietà e qualità da 5 stelle💪🏻"
  },
  {
    name: "Tiziano M.",
    role: "Cliente Google",
    content: "Ottimo servizio e personale molto professionale oltre a grande simpatia e cordialità....il servizio è veramente valido."
  },
  {
    name: "Gabriele F.",
    role: "Cliente Google",
    content: "Professionalità e simpatia caratterizzano questo splendido posto. Consigliatissimo per chi cerca un taglio di alta qualità."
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
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                <User className="w-6 h-6 text-gray-400" />
              </div>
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
    <section id="testimonials" className="py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center bg-white rounded-full pl-1 pr-6 py-1.5 shadow-xl mb-12 hover:scale-105 transition-transform cursor-pointer"
          >
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mr-3">
              <span className="text-black text-xs font-bold">G</span>
            </div>
            <span className="text-black text-[13px] font-bold tracking-tight">Valutato 4.9/5 su 100 recensioni</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-[-0.04em] leading-[0.9] max-w-4xl"
          >
            Cosa dicono di noi <br />
            <span className="text-gray-500">i nostri clienti.</span>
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
