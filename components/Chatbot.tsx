
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send } from 'lucide-react';

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end">
      {/* Mock Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 20, scale: 0.95, filter: 'blur(10px)' }}
            className="mb-4 w-[350px] sm:w-[400px] h-[500px] bg-white/80 backdrop-blur-2xl border border-white/40 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center">
                  <span className="text-white font-black text-xs">B</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">The Butcher Assistant</h3>
                  <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Online</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-gradient-to-b from-transparent to-gray-50/50">
              <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-none shadow-sm max-w-[85%]">
                <p className="text-sm text-gray-600 leading-relaxed">
                  Ciao! Sono l'assistente virtuale di The Butcher. Come posso aiutarti oggi?
                </p>
              </div>
              <div className="bg-black text-white p-4 rounded-2xl rounded-tr-none shadow-sm max-w-[85%] ml-auto">
                <p className="text-sm leading-relaxed">
                  Vorrei sapere la disponibilità per un taglio oggi.
                </p>
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white/50 backdrop-blur-md border-t border-gray-100/50">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  placeholder="Scrivi un messaggio..."
                  className="w-full pl-5 pr-12 py-3 bg-white border border-gray-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5 transition-all"
                />
                <button className="absolute right-2 p-2 bg-black text-white rounded-xl hover:scale-105 active:scale-95 transition-all">
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button (FAB) */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover="hover"
        initial="initial"
        animate={isOpen ? "open" : "initial"}
        variants={{
          initial: { width: "64px", borderRadius: "32px" },
          hover: { width: "160px", borderRadius: "32px", y: -2 },
          open: { width: "64px", borderRadius: "32px" }
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="group relative h-16 flex items-center justify-center overflow-hidden"
      >
        {/* Layered Glass/Reflective Effects */}
        <div className="absolute inset-0 bg-black shadow-[0_20px_40px_-12px_rgba(0,0,0,0.4)]" />
        
        {/* Top Reflective Highlight */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
        
        {/* Internal Glow */}
        <div className="absolute inset-[1px] border border-white/10 rounded-full pointer-events-none" />
        
        {/* Glass Reflection Flare */}
        <motion.div 
          animate={{ x: [-150, 250] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent w-full skew-x-12"
        />

        {/* Content Wrapper */}
        <motion.div 
          variants={{
            initial: { paddingLeft: "0px", paddingRight: "0px" },
            hover: { paddingLeft: "20px", paddingRight: "20px" },
            open: { paddingLeft: "0px", paddingRight: "0px" }
          }}
          className="relative z-10 flex items-center justify-center gap-3 w-full"
        >
          <div className="text-white flex-shrink-0 flex items-center justify-center">
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                >
                  <X size={28} strokeWidth={2} />
                </motion.div>
              ) : (
                <motion.div
                  key="chat"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.5 }}
                >
                  <MessageSquare size={26} strokeWidth={2} fill="currentColor" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {!isOpen && (
              <motion.span
                variants={{
                  initial: { opacity: 0, x: -10, width: 0, display: "none" },
                  hover: { opacity: 1, x: 0, width: "auto", display: "block" }
                }}
                className="text-white font-bold tracking-tight text-lg whitespace-nowrap overflow-hidden"
              >
                Prenota
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Proximity Glow Ring */}
        <div className="absolute inset-0 rounded-full group-hover:ring-4 ring-black/5 transition-all duration-500" />
      </motion.button>
    </div>
  );
};
