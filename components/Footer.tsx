
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-gray-100">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
              <span className="text-white font-black text-xs italic">B</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-gray-900 uppercase">The Butcher</span>
          </div>
          <p className="text-sm text-gray-500">
            Barberia Professionale dal 2018. <br />
            Marnate (VA), Italia.
          </p>
        </div>
        
        <div className="flex gap-12 text-sm font-medium text-gray-600">
          <div className="flex flex-col gap-2">
            <span className="text-gray-900 font-bold">Contatti</span>
            <a href="tel:+390000000" className="hover:text-black">Chiamaci</a>
            <a href="mailto:info@thebutcher.it" className="hover:text-black">Scrivici</a>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-gray-900 font-bold">Seguici</span>
            <a href="#" className="hover:text-black">Instagram</a>
            <a href="#" className="hover:text-black">Facebook</a>
          </div>
        </div>

        <div className="text-right text-xs text-gray-400">
          <p>© 2024 The Butcher Barbershop.</p>
          <p>Privacy Policy • Termini di Servizio</p>
        </div>
      </div>
    </footer>
  );
};
