
import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Coffee, Clock, Sparkles } from 'lucide-react';

const FEATURE_GRID = [
  {
    title: "Efficienza",
    description: "Tecniche esperte che rispettano il tuo tempo senza mai compromettere la precisione.",
    icon: Clock,
  },
  {
    title: "Artigianalità",
    description: "Decenni di esperienza in ogni tocco, dai tagli classici alle sfumature più moderne.",
    icon: Scissors,
  },
  {
    title: "Prodotti Premium",
    description: "Utilizziamo solo i migliori prodotti italiani per un risultato eccellente e duraturo.",
    icon: Sparkles,
  },
  {
    title: "Comfort Totale",
    description: "Rilassati sulle nostre poltrone di lusso con una selezione di bevande di cortesia.",
    icon: Coffee,
  }
];

export const Features: React.FC = () => {
  return (
    <section id="services" className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.21, 1.02, 0.47, 0.98] }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[4/5] rounded-t-[10rem] rounded-b-[4rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] bg-gray-50">
              <img 
                src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=1200" 
                alt="Maestria della precisione" 
                className="w-full h-full object-cover"
              />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-black rounded-2xl rotate-12 flex items-center justify-center shadow-xl">
                 <Scissors className="text-white w-10 h-10" />
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-4 bg-black rounded-sm" />
                <span className="text-black font-bold tracking-[0.2em] uppercase text-xs">Perché Sceglierci?</span>
              </div>
              
              <h2 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tighter leading-[1.1] mb-8">
                Quando cerchi <span className="inline-block px-4 bg-gray-100 text-black rounded-xl">l'eccellenza</span> <br />
                Scegli <span className="inline-block px-4 bg-gray-100 text-black rounded-xl">The Butcher</span>
              </h2>

              <p className="text-xl text-gray-500 font-medium leading-relaxed max-w-xl">
                Non ci limitiamo a tagliare i capelli; curiamo la tua identità attraverso l'uso di strumenti d'avanguardia in un'atmosfera leggendaria.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-12">
              {FEATURE_GRID.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                  className="group"
                >
                  <div className="flex items-start gap-5 mb-4">
                    <div className="p-3 bg-gray-50 rounded-xl group-hover:bg-black group-hover:text-white transition-all duration-300">
                      <item.icon size={24} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 tracking-tight">{item.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed font-medium">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
