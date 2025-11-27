import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle, Activity } from 'lucide-react';

const stats = [
    { label: 'Clients regaining full ROM', value: 87, suffix: '' },
    { label: 'Avg days to improvement', value: 10, suffix: ' days' },
];

const quizOptions = [
    { id: 'pain', label: 'Move pain-free' },
    { id: 'fat', label: 'Lose fat' },
    { id: 'strength', label: 'Build strength' },
    { id: 'all', label: 'All of the above' },
];

export default function Hero() {
    const [activeQuizOption, setActiveQuizOption] = useState(null);

    return (
        <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Background Abstract Shapes */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute -top-20 -right-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"
                    animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute top-1/2 -left-20 w-72 h-72 bg-green-100 rounded-full blur-3xl opacity-50"
                    animate={{ scale: [1, 1.2, 1], x: [0, 20, 0] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
                        Regain Command <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-500">
                            Over Your Body.
                        </span>
                    </h1>

                    <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                        Our integrated Nutrition, Rehab, and Training system helps you move pain-free, perform better, and stay independent for life.
                    </p>

                    <ul className="space-y-3 mb-8">
                        {[
                            "Advanced assessment for faster results",
                            "Private training tailored to your body",
                            "One-stop center: nutrition, rehab & exercise"
                        ].map((item, index) => (
                            <motion.li
                                key={index}
                                className="flex items-center gap-3 text-gray-700 font-medium"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                            >
                                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                {item}
                            </motion.li>
                        ))}
                    </ul>

                    <div className="flex flex-col sm:flex-row gap-4 mb-10">
                        <motion.button
                            className="btn btn-primary text-lg px-8 py-4 shadow-lg shadow-blue-500/20"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Start With a 3D Body Assessment
                        </motion.button>
                        <motion.button
                            className="btn bg-white text-gray-800 border border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Play className="w-4 h-4 mr-2 fill-current" />
                            Watch 60-Second Overview
                        </motion.button>
                    </div>

                    {/* Micro Quiz */}
                    <div className="border-t border-gray-200 pt-6">
                        <p className="text-sm font-semibold text-gray-500 mb-3 uppercase tracking-wide">What's your main goal?</p>
                        <div className="flex flex-wrap gap-2">
                            {quizOptions.map((option) => (
                                <button
                                    key={option.id}
                                    onClick={() => setActiveQuizOption(option.id)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${activeQuizOption === option.id
                                            ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                                            : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400 hover:text-blue-600'
                                        }`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Right Content - Visuals */}
                <motion.div
                    className="relative"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {/* Main Visual Placeholder (Video/Image) */}
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gray-900 aspect-[4/5] md:aspect-square">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                        <img
                            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Athlete training"
                            className="w-full h-full object-cover opacity-90"
                        />

                        {/* Overlay UI Elements */}
                        <div className="absolute bottom-6 left-6 right-6 z-20">
                            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 text-white">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                    <span className="text-xs font-medium tracking-wider uppercase">Live Gym Stats</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    {stats.map((stat, idx) => (
                                        <div key={idx}>
                                            <div className="text-2xl font-bold">{stat.value}{stat.suffix}</div>
                                            <div className="text-xs text-gray-300">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating Elements */}
                    <motion.div
                        className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100 hidden md:block"
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                <Activity className="w-5 h-5" />
                            </div>
                            <div>
                                <div className="text-sm font-bold text-gray-900">Recovery Mode</div>
                                <div className="text-xs text-gray-500">Active Regeneration</div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
