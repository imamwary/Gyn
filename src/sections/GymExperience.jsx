import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

const zones = [
    {
        id: 1,
        title: 'Private Training Zones',
        description: 'Dedicated space for focused work without distractions.',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
        id: 2,
        title: 'Rehab & Recovery Corner',
        description: 'Specialized equipment for injury rehabilitation and mobility.',
        image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
        id: 3,
        title: 'Assessment Lab',
        description: 'High-tech screening tools to measure your baseline.',
        image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    }
];

export default function GymExperience() {
    const [activeZone, setActiveZone] = useState(0);

    const nextZone = () => {
        setActiveZone((prev) => (prev + 1) % zones.length);
    };

    const prevZone = () => {
        setActiveZone((prev) => (prev - 1 + zones.length) % zones.length);
    };

    return (
        <section id="gym-experience" className="relative py-24 bg-gray-900 text-white overflow-hidden">
            {/* Background Video Placeholder */}
            <div className="absolute inset-0 opacity-30">
                <img
                    src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
                    alt="Gym Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
            </div>

            <div className="container relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between mb-16">
                    <div className="max-w-xl mb-8 md:mb-0">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                            A Space Built for <span className="text-blue-500">Progress</span>
                        </h2>
                        <p className="text-xl text-gray-300">
                            Not your typical crowded gym. Our facility is designed for private, focused training and advanced rehabilitation.
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <button
                            onClick={prevZone}
                            className="p-3 rounded-full border border-gray-600 hover:bg-white hover:text-gray-900 transition-colors"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={nextZone}
                            className="p-3 rounded-full border border-gray-600 hover:bg-white hover:text-gray-900 transition-colors"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Carousel */}
                <div className="relative h-[500px] w-full">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeZone}
                            className="absolute inset-0 flex flex-col md:flex-row bg-gray-800 rounded-3xl overflow-hidden shadow-2xl"
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="md:w-2/3 h-64 md:h-full relative">
                                <img
                                    src={zones[activeZone].image}
                                    alt={zones[activeZone].title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-transparent md:hidden" />
                            </div>

                            <div className="md:w-1/3 p-8 md:p-12 flex flex-col justify-center">
                                <div className="flex items-center gap-2 text-blue-400 mb-4">
                                    <MapPin className="w-5 h-5" />
                                    <span className="text-sm font-bold tracking-wider uppercase">Zone {activeZone + 1}</span>
                                </div>
                                <h3 className="text-3xl font-bold mb-4 text-white">{zones[activeZone].title}</h3>
                                <p className="text-gray-400 leading-relaxed mb-8">
                                    {zones[activeZone].description}
                                </p>
                                <div className="flex gap-2">
                                    {zones.map((_, idx) => (
                                        <div
                                            key={idx}
                                            className={`h-1 rounded-full transition-all duration-300 ${idx === activeZone ? 'w-8 bg-blue-500' : 'w-2 bg-gray-600'
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
