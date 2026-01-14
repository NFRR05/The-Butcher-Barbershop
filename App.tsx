
import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ValueProposition } from './components/ValueProposition';
import { Features } from './components/Features';
import { Proofs } from './components/Proofs';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { BackgroundDecorations } from './components/BackgroundDecorations';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      <BackgroundDecorations />
      <Navbar />
      <main>
        <Hero />
        <ValueProposition />
        <Features />
        <Proofs />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default App;
