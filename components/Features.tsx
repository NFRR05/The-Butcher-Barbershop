
import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Coffee, Clock } from 'lucide-react';

const FEATURE_ITEMS = [
  {
    title: "Master Craftsmanship",
    description: "Our barbers are specialists in both classic scissor cuts and modern fade techniques.",
    icon: Scissors,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Relaxed Atmosphere",
    description: "Enjoy a complimentary espresso or craft beer while we work our magic in a calm setting.",
    icon: Coffee,
    color: "bg-amber-50 text-amber-600"
  },
  {
    title: "Seamless Booking",
    description: "Book your chair in seconds via our app or web portal. No waiting, no hassle.",
    icon: Clock,
    color: "bg-emerald-50 text-emerald-600"
  }
];

export const Features: React.FC = () => {
  return (
    <section id="services" className="py-24 px-6 bg-slate-50/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {FEATURE_ITEMS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-10 bg-white rounded-[2.5rem] border border-gray-50 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-500"
            >
              <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                <item.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-black transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
