
import React from 'react';
import { motion } from 'framer-motion';

const TESTIMONIALS = [
  {
    name: "Marco Rossi",
    role: "Local Architect",
    content: "The best fade I've ever had. The attention to detail is just unmatched in this area. Highly recommend!",
    avatar: "https://i.pravatar.cc/150?u=marco"
  },
  {
    name: "Andrea Bianchi",
    role: "Entrepreneur",
    content: "I love the vibe. It's my 45 minutes of complete relaxation every month. Plus, the coffee is great.",
    avatar: "https://i.pravatar.cc/150?u=andrea"
  },
  {
    name: "Luca Verdi",
    role: "Creative Director",
    content: "Minimalist, clean, and professional. The Butcher is what every modern man needs for his grooming.",
    avatar: "https://i.pravatar.cc/150?u=luca"
  }
];

export const Proofs: React.FC = () => {
  return (
    <section id="testimonials" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-bold shadow-xl mb-6"
          >
            <span className="text-lg">★</span> Rated 5/5 by 200+ clients
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
            Words of praise from <br className="hidden md:block" /> our community.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-white border border-gray-100 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="text-blue-600 text-6xl font-serif absolute -top-2 left-6 opacity-5 select-none">“</div>
              <p className="text-gray-600 mb-8 relative z-10 leading-relaxed text-lg italic">
                "{t.content}"
              </p>
              <div className="flex items-center gap-4 relative z-10">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border border-gray-100" />
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
