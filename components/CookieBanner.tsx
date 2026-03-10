import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, ShieldCheck, ShieldAlert, X } from 'lucide-react';

interface CookieBannerProps {
    onOpenPrivacy: () => void;
    onConsentChange: (hasConsented: boolean) => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenPrivacy, onConsentChange }) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if user has already made a choice
        const cookieConsent = localStorage.getItem('cookie-consent');
        if (cookieConsent === null) {
            // Show banner after a small delay for better UX
            const timer = setTimeout(() => setIsVisible(true), 1500);
            return () => clearTimeout(timer);
        } else {
            onConsentChange(cookieConsent === 'true');
        }
    }, [onConsentChange]);

    const handleAccept = () => {
        localStorage.setItem('cookie-consent', 'true');
        onConsentChange(true);
        setIsVisible(false);
    };

    const handleReject = () => {
        localStorage.setItem('cookie-consent', 'false');
        onConsentChange(false);
        setIsVisible(false);
    }

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:w-[400px] z-[90] pointer-events-none"
                >
                    <div className="pointer-events-auto bg-white border border-gray-100 p-5 rounded-2xl shadow-[0_20px_40px_-5px_rgba(0,0,0,0.1)] flex flex-col gap-4 relative overflow-hidden group">

                        <div className="flex items-start gap-4 relative z-10">
                            <div className="bg-black/90 p-3 rounded-xl text-white shadow-lg">
                                <Cookie size={20} />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-bold text-gray-900 text-sm mb-1">Rispetto della tua Privacy</h4>
                                <p className="text-xs text-gray-600 leading-relaxed">
                                    Utilizziamo i cookie per migliorare la tua esperienza. Cliccando su "Accetta tutto", acconsenti al nostro utilizzo dei tracker come descritto nella nostra
                                    <span
                                        onClick={onOpenPrivacy}
                                        className="font-bold text-gray-900 cursor-pointer underline underline-offset-2 hover:text-gray-700 transition-colors ml-1"
                                    >
                                        Privacy Policy
                                    </span>. Se scegli "Rifiuta tutto", utilizzeremo solo i cookie strettamente necessari.
                                </p>
                            </div>
                            <button
                                onClick={handleReject}
                                className="text-gray-400 hover:text-gray-900 transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="flex flex-col gap-2 relative z-10">
                            <button
                                onClick={handleAccept}
                                className="w-full py-2.5 bg-black text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition-colors shadow-lg flex items-center justify-center gap-2 group-hover:scale-[1.02] active:scale-[0.98] duration-200"
                            >
                                <ShieldCheck size={14} />
                                Accetta tutto
                            </button>
                            <button
                                onClick={handleReject}
                                className="w-full py-2.5 bg-white text-gray-800 border border-gray-200 text-xs font-bold rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 group-hover:scale-[1.02] active:scale-[0.98] duration-200"
                            >
                                <ShieldAlert size={14} />
                                Rifiuta tutto (Solo necessari)
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
