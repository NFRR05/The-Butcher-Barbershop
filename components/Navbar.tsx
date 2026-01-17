
import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  /**
   * Detect scroll direction to toggle navbar visibility.
   * On mobile, this behavior is critical for saving vertical space.
   */
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    // We hide the navbar only after scrolling down past a threshold (150px)
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: -120 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-6 flex justify-center"
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-6xl flex items-center justify-between px-4 md:px-8 py-3 bg-white/90 md:bg-white/70 backdrop-blur-md md:backdrop-blur-xl border border-white/20 rounded-2xl shadow-sm"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg md:text-xl font-bold tracking-tight text-gray-900 uppercase">THE BUTCHER</span>
        </div>

        <a
          href="https://www.my-booking-app.com/booking/home/GKRxSpDgpxP7yQznD7UwsVXuUkEuV7ks"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 md:px-6 md:py-3 bg-black text-white text-[10px] sm:text-xs md:text-sm font-semibold rounded-xl hover:bg-gray-800 transition-all active:scale-95 whitespace-nowrap"
          aria-label="Prenota un appuntamento (si apre in una nuova finestra)"
        >
          Prenota Ora
        </a>
      </motion.div>
    </motion.nav>
  );
};
