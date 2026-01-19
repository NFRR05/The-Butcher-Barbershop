
import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Sparkles, Users, Baby, Smile, Star } from 'lucide-react';

interface Service {
    name: string;
    description: string;
    price: string;
    duration: string;
    icon: React.ReactNode;
}

const services: Service[] = [
    {
        name: 'Butcher Experience',
        description: 'Immergiti in un momento di relax straordinario con rituali di skincare.',
        price: 'da €28.00',
        duration: '30 Min',
        icon: <Star className="w-6 h-6" />,
    },
    {
        name: 'Detoxify Treatment',
        description: 'Detersione profonda con azione purificante del cuoio capelluto.',
        price: 'da €9.00',
        duration: '10 Min',
        icon: <Sparkles className="w-6 h-6" />,
    },
    {
        name: 'Haircut and shampoo',
        description: 'Trattamento completo di taglio e shampoo e consulenza personalizzata.',
        price: 'da €20.00',
        duration: '30 Min',
        icon: <Scissors className="w-6 h-6" />,
    },
    {
        name: 'Boys Cut',
        description: 'Servizio dedicato ai ragazzi con fascia d\'età 11/16 anni.',
        price: 'da €17.00',
        duration: '30 Min',
        icon: <Users className="w-6 h-6" />,
    },
    {
        name: 'Kid Haircut',
        description: 'Servizio dedicato ai più piccoli con fascia d\'età 0/10anni.',
        price: 'da €14.00',
        duration: '30 Min',
        icon: <Baby className="w-6 h-6" />,
    },
    {
        name: 'Beard Work',
        description: 'Trattamento di rimodellamento o rasatura barba con panno caldo e freddo.',
        price: 'da €16.00',
        duration: '30 Min',
        icon: <Smile className="w-6 h-6" />,
    },
    {
        name: 'All In',
        description: 'Trattamento completo di taglio, shampoo e barba.',
        price: 'da €32.00',
        duration: '60 Min',
        icon: <Star className="w-6 h-6" />,
    },
];

export const Services: React.FC = () => {
    return (
        <section id="servizi" className="py-24 px-6 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight">
                        I Nostri Servizi
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Scopri la nostra gamma completa di servizi professionali per la cura dei tuoi capelli e della tua barba.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -8, transition: { duration: 0.2 } }}
                            className="group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100"
                        >
                            {/* Icon */}
                            <div className="mb-6 inline-flex items-center justify-center w-14 h-14 bg-black text-white rounded-2xl group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>

                            {/* Service Name */}
                            <h3 className="text-2xl font-bold text-gray-900 mb-3 tracking-tight">
                                {service.name}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                {service.description}
                            </p>

                            {/* Price and Duration */}
                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                <span className="text-2xl font-bold text-gray-900">{service.price}</span>
                                <span className="text-sm text-gray-500 font-medium">{service.duration}</span>
                            </div>

                            {/* Hover effect decoration */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gray-900/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>

                {/* CTA Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center mt-16"
                >
                    <a
                        href="https://www.my-booking-app.com/booking/home/GKRxSpDgpxP7yQznD7UwsVXuUkEuV7ks"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-10 py-5 bg-black text-white text-lg font-bold rounded-2xl shadow-xl hover:bg-gray-800 transition-all hover:-translate-y-1 active:scale-95"
                        aria-label="Prenota un appuntamento (si apre in una nuova finestra)"
                    >
                        Prenota il Tuo Servizio
                    </a>
                </motion.div>
            </div>
        </section>
    );
};
