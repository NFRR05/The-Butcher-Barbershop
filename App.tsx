
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { ValueProposition } from './components/ValueProposition';
import { Features } from './components/Features';
import { Proofs } from './components/Proofs';
import { Team } from './components/Team';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { BackgroundDecorations } from './components/BackgroundDecorations';
import { Chatbot } from './components/Chatbot';
import { LegalModal } from './components/LegalModal';
import { CookieBanner } from './components/CookieBanner';

import { Analytics } from '@vercel/analytics/react';

const App: React.FC = () => {
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalType, setLegalType] = useState<'privacy' | 'terms'>('privacy');
  const [hasConsented, setHasConsented] = useState<boolean | null>(null);

  const openLegal = (type: 'privacy' | 'terms') => {
    setLegalType(type);
    setLegalModalOpen(true);
  };

  return (
    <div className="relative min-h-screen">
      <BackgroundDecorations />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <ValueProposition />
        <Features />
        <Proofs />
        <Team />
        <CTA />
      </main>
      <Footer
        onOpenPrivacy={() => openLegal('privacy')}
        onOpenTerms={() => openLegal('terms')}
      />
      <Chatbot />
      <CookieBanner
        onOpenPrivacy={() => openLegal('privacy')}
        onConsentChange={(consent) => setHasConsented(consent)}
      />
      <LegalModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        type={legalType}
      />
      {hasConsented && <Analytics />}
    </div>
  );
};

export default App;
