
import React from 'react';
import { motion } from 'framer-motion';

export const ValueProposition: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-8">
              More than just a haircut. <br />
              <span className="text-blue-600">A grooming ritual.</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              In the heart of Marnate, we've created a space where precision meets peace. No rush, no noise—just expert barbers who take the time to understand your style and skin.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We use only premium Italian products and time-honored techniques to ensure every visit leaves you feeling recharged and looking your absolute best.
            </p>
            
            <div className="flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-gray-200 shadow-sm">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="user" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Rated 4.9/5 stars</p>
                <p className="text-xs text-gray-500">by 500+ locals in Marnate</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://picsum.photos/seed/shop/1200/1500" 
                alt="Inside The Butcher" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Soft decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-1000"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
