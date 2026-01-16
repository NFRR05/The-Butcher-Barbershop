import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface LegalModalProps {
    isOpen: boolean;
    onClose: () => void;
    type: 'privacy' | 'terms' | null;
}

export const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onClose, type }) => {
    if (!isOpen || !type) return null;

    const content = {
        privacy: {
            title: "Privacy Policy",
            text: (
                <>
                    <h3 className="text-lg font-bold mt-4 mb-2">Informativa sulla Privacy</h3>
                    <p className="mb-4">Ultimo aggiornamento: Gennaio 2026</p>

                    <p className="mb-4">
                        La presente informativa descrive le modalità di gestione del sito web "The Butcher Barbershop" in riferimento al trattamento dei dati personali degli utenti che lo consultano.
                        Si tratta di un'informativa resa ai sensi del Regolamento (UE) 2016/679 (GDPR).
                    </p>

                    <h4 className="font-bold mt-4 mb-1">1. Titolare del Trattamento</h4>
                    <p className="mb-4">
                        Il Titolare del trattamento è <strong>The Butcher Barbershop</strong>, con sede in Via Varese, 49, 21050 Marnate VA, Italia.
                        Email di contatto: thebutcherbarbershop@gmail.com
                    </p>

                    <h4 className="font-bold mt-4 mb-1">2. Tipologia di Dati Raccolti</h4>
                    <p className="mb-4">
                        Durante la navigazione, possono essere raccolti i seguenti dati:<br />
                        - <strong>Dati di navigazione:</strong> I sistemi informatici acquisiscono, nel corso del loro normale esercizio, alcuni dati personali la cui trasmissione è implicita nell'uso dei protocolli di comunicazione di Internet (es. indirizzi IP).<br />
                        - <strong>Dati comunicati dall'utente:</strong> L'invio facoltativo, esplicito e volontario di messaggi agli indirizzi di contatto o tramite l'assistente virtuale comporta l'acquisizione dei dati di contatto del mittente, necessari per rispondere, nonché di tutti i dati personali inclusi nelle comunicazioni.
                    </p>

                    <h4 className="font-bold mt-4 mb-1">3. Chatbot e Intelligenza Artificiale</h4>
                    <p className="mb-4">
                        Questo sito utilizza un assistente virtuale basato su tecnologia OpenAI. Le conversazioni potrebbero essere temporaneamente processate da terze parti (OpenAI) al solo fine di generare una risposta. Si raccomanda di non condividere dati sensibili (dati sanitari, bancari, ecc.) nella chat.
                    </p>

                    <h4 className="font-bold mt-4 mb-1">4. Finalità del Trattamento</h4>
                    <p className="mb-4">
                        I dati sono trattati per:<br />
                        - Permettere la navigazione e la consultazione del sito web.<br />
                        - Rispondere a richieste di informazioni o assistenza.<br />
                        - Difesa in giudizio in caso di abusi.
                    </p>

                    <h4 className="font-bold mt-4 mb-1">5. Link a Terze Parti</h4>
                    <p className="mb-4">
                        Il sito contiene link a piattaforme esterne per la prenotazione (es. My Booking App / Fresha) e social media. Il Titolare non è responsabile per le politiche privacy di questi siti terzi.
                    </p>
                </>
            )
        },
        terms: {
            title: "Termini e Condizioni",
            text: (
                <>
                    <h3 className="text-lg font-bold mt-4 mb-2">Termini di Servizio</h3>
                    <p className="mb-4">Ultimo aggiornamento: Gennaio 2026</p>

                    <p className="mb-4">
                        Benvenuti sul sito di The Butcher Barbershop. Utilizzando questo sito, l'utente accetta i presenti termini e condizioni.
                    </p>

                    <h4 className="font-bold mt-4 mb-1">1. Servizi Offerti</h4>
                    <p className="mb-4">
                        Il sito ha scopo puramente informativo e divulgativo riguardo i servizi di barberia offerti da The Butcher Barbershop.
                    </p>

                    <h4 className="font-bold mt-4 mb-1">2. Prenotazioni</h4>
                    <p className="mb-4">
                        Il servizio di prenotazione è gestito da una piattaforma esterna. The Butcher Barbershop non è responsabile per eventuali malfunzionamenti tecnici della piattaforma di terze parti o per errori nella gestione autonoma della prenotazione da parte dell'utente.
                    </p>

                    <h4 className="font-bold mt-4 mb-1">3. Proprietà Intellettuale</h4>
                    <p className="mb-4">
                        Tutti i contenuti del sito (testi, immagini, logo) sono proprietà di The Butcher Barbershop o utilizzati con licenza/autorizzazione. È vietata la riproduzione non autorizzata.
                    </p>

                    <h4 className="font-bold mt-4 mb-1">4. Limitazione di Responsabilità</h4>
                    <p className="mb-4">
                        Il Titolare non potrà essere ritenuto responsabile per danni di qualsiasi natura causati direttamente o indirettamente dall'accesso al sito, dall'incapacità o impossibilità di accedervi.
                    </p>
                </>
            )
        }
    };

    const activeContent = content[type];

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-2xl max-h-[85vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col"
                >
                    <div className="flex items-center justify-between p-6 border-b border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-900">{activeContent.title}</h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                            aria-label="Chiudi finestra modale"
                        >
                            <X className="w-6 h-6 text-gray-500" />
                        </button>
                    </div>

                    <div className="p-6 overflow-y-auto text-gray-600 leading-relaxed text-sm md:text-base">
                        {activeContent.text}
                    </div>

                    <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end">
                        <button
                            onClick={onClose}
                            className="px-6 py-2 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition-colors"
                        >
                            Chiudi
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};
