
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const BackgroundDecorations: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);
  const y3 = useTransform(scrollY, [0, 1000], [0, 100]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none hidden md:block">
      <motion.div
        style={{ y: y1 }}
        className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full bg-gray-100/50 blur-shape"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute top-[30%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-slate-50/60 blur-shape"
      />
      <motion.div
        style={{ y: y3 }}
        className="absolute bottom-[-10%] left-[10%] w-[50vw] h-[50vw] rounded-full bg-slate-100/40 blur-shape"
      />
      <div className="absolute inset-0 bg-white/40" />
    </div>
  );
};
