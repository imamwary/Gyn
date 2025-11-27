import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const stories = [
    {
        id: 1,
        name: 'Sarah Jenkins',
        role: 'Desk Worker',
        quote: "I thought my back pain was just 'part of aging'. After 3 months of the integrated plan, I'm pain-free and stronger than I was in my 20s.",
        stats: [
            { label: 'Pain Score', value: '8/10 → 0/10' },
            { label: 'Mobility', value: '+45% ROM' }
        ],
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
        id: 2,
        name: 'Michael Chen',
        role: 'Amateur Runner',
        quote: "The rehab team didn't just treat my knee; they fixed my running mechanics. I just set a PR in my 10k.",
        stats: [
            { label: '10k Time', value: '-4 mins' },
            { label: 'Strength', value: '+20% Leg Press' }
        ],
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    },
    {
        id: 3,
        name: 'Elena Rodriguez',
        role: 'Post-Partum Mom',
        quote: "I was afraid to lift heavy after having my baby. The coaches guided me safely back to strength. I feel capable again.",
        stats: [
            { label: 'Core Strength', value: 'Restored' },
            { label: 'Energy', value: 'All Day' }
        ],
        image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'
    }
];

export default function SuccessStories() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextStory = () => {
        setCurrentIndex((prev) => (prev + 1) % stories.length);
    };

    const prevStory = () => {
        setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);
    };

    return (
        <section id="success" className="py-24 bg-gray-900 text-white overflow-hidden">
            <div className="container">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    {/* Left: Image / Visual */}
                    <div className="w-full md:w-1/2 relative">
                        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={stories[currentIndex].image}
                                    src={stories[currentIndex].image}
                                    alt={stories[currentIndex].name}
                                    className="w-full h-full object-cover"
                                    initial={{ opacity: 0, scale: 1.1 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.5 }}
                                />
                            </AnimatePresence>
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80" />

                            <div className="absolute bottom-8 left-8 right-8">
                                <div className="flex gap-4 mb-4">
                                    {stories[currentIndex].stats.map((stat, idx) => (
                                        <div key={idx} className="bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/10 flex-1">
                                            <div className="text-xs text-gray-300 uppercase tracking-wider mb-1">{stat.label}</div>
                                            <div className="text-lg font-bold text-white">{stat.value}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Navigation Buttons */}
                        <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-4 pointer-events-none">
                            <button
                                onClick={prevStory}
                                className="pointer-events-auto p-3 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors text-white"
                            >
                                <ChevronLeft className="w-6 h-6" />
                            </button>
                            <button
                                onClick={nextStory}
                                className="pointer-events-auto p-3 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors text-white"
                            >
                                <ChevronRight className="w-6 h-6" />
                            </button>
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="w-full md:w-1/2">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="flex items-center gap-2 text-yellow-400 mb-6">
                                <Star className="w-5 h-5 fill-current" />
                                <Star className="w-5 h-5 fill-current" />
                                <Star className="w-5 h-5 fill-current" />
                                <Star className="w-5 h-5 fill-current" />
                                <Star className="w-5 h-5 fill-current" />
                            </div>

                            <Quote className="w-12 h-12 text-blue-500 mb-6 opacity-50" />

                            <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-8">
                                "{stories[currentIndex].quote}"
                            </h3>

                            <div>
                                <div className="text-xl font-bold">{stories[currentIndex].name}</div>
                                <div className="text-blue-400">{stories[currentIndex].role}</div>
                            </div>
                        </motion.div>

                        <div className="flex gap-2 mt-12">
                            {stories.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-12 bg-blue-500' : 'w-4 bg-gray-700 hover:bg-gray-600'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
