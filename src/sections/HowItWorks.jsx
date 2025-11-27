import React from 'react';
import { motion } from 'framer-motion';
import { Scan, GitMerge, UserCheck, Zap } from 'lucide-react';

const steps = [
    {
        id: 1,
        title: 'Advanced Assessment',
        description: 'We start with a 3D movement screen, lifestyle analysis, and injury history to understand your starting point.',
        icon: Scan,
        color: 'bg-blue-100 text-blue-600',
        timeline: 'Day 1'
    },
    {
        id: 2,
        title: 'Integrated Plan',
        description: 'Your coach designs a plan combining Nutrition, Rehab, and Training into one seamless pathway.',
        icon: GitMerge,
        color: 'bg-purple-100 text-purple-600',
        timeline: 'Day 2-3'
    },
    {
        id: 3,
        title: 'Guided Coaching',
        description: 'Execute your plan with supervised sessions and regular check-ins to ensure perfect form and progress.',
        icon: UserCheck,
        color: 'bg-green-100 text-green-600',
        timeline: 'Ongoing'
    },
    {
        id: 4,
        title: 'Independent For Life',
        description: 'Learn to manage your own body. Our goal is to make you independent, not dependent on us forever.',
        icon: Zap,
        color: 'bg-orange-100 text-orange-600',
        timeline: 'Goal'
    }
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-gray-50">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        How Your Transformation Flows
                    </motion.h2>
                </div>

                <div className="max-w-4xl mx-auto relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform md:-translate-x-1/2" />

                    <div className="space-y-12 md:space-y-24">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.id}
                                className={`relative flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                    }`}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6 }}
                            >
                                {/* Timeline Node */}
                                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-white border-4 border-blue-500 rounded-full transform -translate-x-1/2 mt-6 z-10" />

                                {/* Content Card */}
                                <div className="flex-1 ml-16 md:ml-0">
                                    <div className={`bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'
                                        }`}>
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={`w-12 h-12 rounded-xl ${step.color} flex items-center justify-center`}>
                                                <step.icon className="w-6 h-6" />
                                            </div>
                                            <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">{step.timeline}</span>
                                        </div>
                                        <h3 className="text-xl font-bold mb-3">Step {step.id}: {step.title}</h3>
                                        <p className="text-gray-600 leading-relaxed">{step.description}</p>
                                    </div>
                                </div>

                                {/* Empty space for the other side of the timeline on desktop */}
                                <div className="flex-1 hidden md:block" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
