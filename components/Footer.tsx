import React, { useState } from 'react';
import { Instagram, Facebook, Phone, Mail, MapPin, ExternalLink, Map } from 'lucide-react';
import logo from '../TheButcher_Vector Logotype A_Nero.svg';

export const Footer: React.FC<{ onOpenPrivacy: () => void; onOpenTerms: () => void }> = ({ onOpenPrivacy, onOpenTerms }) => {
  const [showMap, setShowMap] = useState(false);

  return (
    <footer id="contatti" className="py-16 px-6 bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <img src={logo} alt="The Butcher Logo" className="h-12 mb-6 logo-invert" />
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              Barberia Professionale dal 2021. <br />
              Via Varese, 49, 21050 Marnate VA, Italia.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/thebutcher_milano/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/people/The-Butcher-Barbershop/100063546765792/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Orari di Apertura</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex justify-between">
                <span className="font-medium">Lunedì</span>
                <span>15:00 - 20:00</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Mar - Ven</span>
                <span>9:00 - 13:00, 15:00 - 20:00</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Sabato</span>
                <span>9:00 - 19:00</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Domenica</span>
                <span className="text-red-400">Chiuso</span>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contatti</h3>
            <div className="space-y-3">
              <a href="tel:+3903311443226" className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                <span>0331 1443226</span>
              </a>
              <a href="mailto:thebutcherbarbershop@gmail.com" className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                <span>thebutcherbarbershop@gmail.com</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Via Varese, 49<br />21050 Marnate VA</span>
              </div>
            </div>
          </div>

          {/* Google Map */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-bold text-lg mb-4">Dove Siamo</h3>
            <div className="w-full h-48 rounded-2xl overflow-hidden shadow-lg border border-gray-800 bg-gray-900 relative flex items-center justify-center">
              {!showMap ? (
                <div className="text-center p-4">
                  <Map className="w-8 h-8 text-gray-500 mx-auto mb-3" />
                  <p className="text-xs text-gray-400 mb-3">
                    La mappa è disabilitata per tutelare la tua privacy.
                  </p>
                  <button
                    onClick={() => setShowMap(true)}
                    className="px-4 py-2 bg-white text-black text-xs font-bold rounded-lg hover:bg-gray-200 transition-colors inline-flex items-center gap-2"
                  >
                    <ExternalLink size={14} />
                    Mostra Mappa Google
                  </button>
                </div>
              ) : (
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d348.7544329217039!2d8.900787554646945!3d45.63002388488525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47868dfe75ec3605%3A0xb2a489f58fb6cf54!2sThe%20Butcher%20Barbershop!5e0!3m2!1sen!2sit!4v1770552768343!5m2!1sen!2sit"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="The Butcher Barbershop Location"
                  className="absolute inset-0"
                />
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <div className="text-center md:text-left">
              <p>© {new Date().getFullYear()} The Butcher Barbershop. Tutti i diritti riservati.</p>
              <p>Partita IVA 03842290128</p>
            </div>
            <div className="flex gap-4 items-center flex-wrap justify-center">
              <button
                onClick={() => {
                  localStorage.removeItem('cookie-consent');
                  window.location.reload();
                }}
                className="hover:text-white hover:underline transition-colors"
                title="Rivedi le tue preferenze sui cookie"
              >
                Preferenze Cookie
              </button>
              <span>•</span>
              <button onClick={onOpenPrivacy} className="hover:text-white hover:underline transition-colors">
                Privacy Policy
              </button>
              <span>•</span>
              <button onClick={onOpenTerms} className="hover:text-white hover:underline transition-colors">
                Termini di Servizio
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
