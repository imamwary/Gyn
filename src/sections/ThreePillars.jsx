import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Activity, Dumbbell, ArrowRight } from 'lucide-react';

const pillars = [
    {
        id: 'nutrition',
        title: 'Nutrition',
        subtitle: 'Fuel your recovery and performance',
        icon: Utensils,
        color: 'bg-green-500',
        lightColor: 'bg-green-50',
        textColor: 'text-green-600',
        description: 'Personalized plans for real life, not bodybuilders.',
        bullets: [
            'Bloodwork & lifestyle-aware recommendations',
            'No crash diets—sustainable habits',
            'Macro targets adapted to your training'
        ]
    },
    {
        id: 'rehab',
        title: 'Rehab',
        subtitle: 'Fix the root cause, not just the pain',
        icon: Activity,
        color: 'bg-blue-500',
        lightColor: 'bg-blue-50',
        textColor: 'text-blue-600',
        description: 'Advanced movement & posture assessment to find the why.',
        bullets: [
            'Corrective exercise programming',
            'Focus on injury prevention',
            'Pain management strategies'
        ]
    },
    {
        id: 'training',
        title: 'Training',
        subtitle: 'Train for real-life strength',
        icon: Dumbbell,
        color: 'bg-orange-500',
        lightColor: 'bg-orange-50',
        textColor: 'text-orange-600',
        description: 'Private training adapted to your current level and goals.',
        bullets: [
            'Progressive plans focused on function',
            'Measurable performance metrics',
            'Strength, mobility, and balance'
        ]
    }
];

export default function ThreePillars() {
    const [activeTab, setActiveTab] = useState('nutrition');

    return (
        <section id="three-pillars" className="py-24 bg-white overflow-hidden">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        One System. Three Pillars.
                    </motion.h2>
                    <motion.p
                        className="text-xl text-gray-600"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        We don't guess. We assess, then tailor your Nutrition, Rehab, and Training so they work together—not against each other.
                    </motion.p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center mb-12">
                    <div className="inline-flex bg-gray-100 p-1 rounded-full">
                        {pillars.map((pillar) => (
                            <button
                                key={pillar.id}
                                onClick={() => setActiveTab(pillar.id)}
                                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === pillar.id
                                        ? 'bg-white text-gray-900 shadow-sm'
                                        : 'text-gray-500 hover:text-gray-900'
                                    }`}
                            >
                                {pillar.title}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Cards - Desktop Grid / Mobile Stack */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {pillars.map((pillar, index) => {
                        const isActive = activeTab === pillar.id;
                        return (
                            <motion.div
                                key={pillar.id}
                                className={`relative rounded-3xl p-8 border transition-all duration-500 ${isActive
                                        ? `border-${pillar.color.split('-')[1]}-200 shadow-xl scale-105 z-10 bg-white`
                                        : 'border-gray-100 bg-gray-50 hover:bg-white hover:shadow-lg'
                                    }`}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                onClick={() => setActiveTab(pillar.id)}
                            >
                                {/* Icon */}
                                <div className={`w-14 h-14 rounded-2xl ${pillar.lightColor} flex items-center justify-center mb-6`}>
                                    <pillar.icon className={`w-7 h-7 ${pillar.textColor}`} />
                                </div>

                                <h3 className="text-2xl font-bold mb-2">{pillar.title}</h3>
                                <p className={`font-medium mb-4 ${pillar.textColor}`}>{pillar.subtitle}</p>
                                <p className="text-gray-600 mb-6">{pillar.description}</p>

                                <ul className="space-y-3 mb-8">
                                    {pillar.bullets.map((bullet, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                                            <div className={`w-1.5 h-1.5 rounded-full mt-1.5 ${pillar.color}`} />
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>

                                <div className={`absolute bottom-0 left-0 right-0 h-1 ${pillar.color} transform origin-left transition-transform duration-500 ${isActive ? 'scale-x-100' : 'scale-x-0'}`} />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
