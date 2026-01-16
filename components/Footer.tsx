
import React from 'react';

export const Footer: React.FC<{ onOpenPrivacy: () => void; onOpenTerms: () => void }> = ({ onOpenPrivacy, onOpenTerms }) => {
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
            Via Varese, 49, 21050 Marnate VA, Italia.
          </p>
        </div>

        <div className="flex gap-12 text-sm font-medium text-gray-600">
          <div className="flex flex-col gap-2">
            <span className="text-gray-900 font-bold">Contatti</span>
            <a href="tel:+3903311443226" className="hover:text-black">0331 1443226</a>
            <a href="mailto:thebutcherbarbershop@gmail.com" className="hover:text-black">Scrivici</a>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-gray-900 font-bold">Seguici</span>
            <a href="https://www.instagram.com/thebutcher_milan/" target="_blank" rel="noopener noreferrer" className="hover:text-black">Instagram</a>
            <a href="https://www.facebook.com/people/The-Butcher-Barbershop/100063546765792/" target="_blank" rel="noopener noreferrer" className="hover:text-black">Facebook</a>
          </div>
        </div>

        <div className="text-right text-xs text-gray-400">
          <p className="mb-2">© {new Date().getFullYear()} The Butcher Barbershop.</p>
          <div className="flex justify-end gap-2">
            <button onClick={onOpenPrivacy} className="hover:text-black hover:underline">Privacy Policy</button>
            <span>•</span>
            <button onClick={onOpenTerms} className="hover:text-black hover:underline">Termini di Servizio</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
