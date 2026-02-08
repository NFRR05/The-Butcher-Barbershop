
import React, { useRef, useState, useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import carousel1 from '../assets/images/AndreaDambrosio_08120.jpg';
import carousel2 from '../assets/images/AndreaDambrosio_08090.jpg';
import carousel3 from '../assets/images/AndreaDambrosio_07906.jpg';
import carousel5 from '../assets/images/carousel5.jpeg';
import carousel6 from '../assets/images/carousel6.jpeg';
import carousel7 from '../assets/images/carousel7.jpeg';
import carousel8 from '../assets/images/carousel8.jpeg';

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
    <section id="chi-siamo" className="py-24 px-6 overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] tracking-tighter mb-10">
              Più di un taglio. <br />
              <span className="text-gray-500">Un momento dedicato a te.</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed font-medium">
              Nel cuore di Marnate abbiamo creato uno spazio dove la precisione incontra la tranquillità. Qui non c’è fretta: solo barbieri esperti che dedicano il tempo necessario per comprendere il tuo stile.
            </p>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed font-medium">
              Utilizziamo esclusivamente prodotti italiani di alta qualità e tecniche artigianali per garantire che ogni visita sia un momento di autentica rigenerazione.
            </p>

            {/* Rating/avatars removed per request */}
          </motion.div>

          <motion.div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            <ImageCarousel
              images={[carousel1, carousel2, carousel3, carousel5, carousel6, carousel7, carousel8]}
            />

            <motion.div
              style={{ x: shape1X, y: shape1Y }}
              className="absolute -top-12 -right-12 w-64 h-64 bg-white/10 rounded-full mix-blend-screen filter blur-3xl opacity-50"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

type CarouselProps = { images: string[] };

const ImageCarousel: React.FC<CarouselProps> = ({ images }) => {
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 4000);
    return () => clearInterval(t);
  }, [images.length]);

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      next();
    } else if (isRightSwipe) {
      prev();
    }

    setTouchStart(0);
    setTouchEnd(0);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setTouchStart(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (touchStart) {
      setTouchEnd(e.clientX);
    }
  };

  const handleMouseUp = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      next();
    } else if (isRightSwipe) {
      prev();
    }

    setTouchStart(0);
    setTouchEnd(0);
  };

  return (
    <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(255,255,255,0.05)] relative z-10">
      <div
        className="w-full h-full relative cursor-grab active:cursor-grabbing"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          setTouchStart(0);
          setTouchEnd(0);
        }}
      >
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`slide-${i}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'} pointer-events-none select-none`}
          />
        ))}

        <button
          onClick={prev}
          aria-label="Prev"
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full w-10 h-10 items-center justify-center hover:bg-black/60 z-10"
        >
          ‹
        </button>
        <button
          onClick={next}
          aria-label="Next"
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full w-10 h-10 items-center justify-center hover:bg-black/60 z-10"
        >
          ›
        </button>

        <div className="absolute left-1/2 -translate-x-1/2 bottom-4 flex gap-2 z-10">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2 h-2 rounded-full ${i === index ? 'bg-white' : 'bg-white/40'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
