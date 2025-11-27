import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Heart, Zap, ArrowRight } from 'lucide-react';

const options = [
    {
        id: 'pain',
        title: 'I’m in pain or recovering',
        icon: Activity,
        color: 'blue',
        description: 'Our Rehab pillar takes the lead here. We start with a clinical assessment to identify the root cause, then build a corrective plan that integrates safe movement and anti-inflammatory nutrition.',
        recommendation: 'Rehab-Focused Plan'
    },
    {
        id: 'fatloss',
        title: 'I want fat loss & health',
        icon: Heart,
        color: 'green',
        description: 'Nutrition is your foundation. We combine metabolic testing with a sustainable eating plan, supported by strength training to boost your metabolism and keep the weight off.',
        recommendation: 'Metabolic Reset Plan'
    },
    {
        id: 'performance',
        title: 'I want to perform like an athlete',
        icon: Zap,
        color: 'orange',
        description: 'The Training pillar drives your progress. We use advanced periodization and performance metrics to push your limits, while nutrition fuels your intensity and rehab keeps you injury-free.',
        recommendation: 'Performance Elite Plan'
    }
];

export default function IsThisForYou() {
    const [selectedOption, setSelectedOption] = useState(null);

    return (
        <section id="is-this-for-you" className="py-24 bg-white">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Is This Program Right For You?</h2>
                    <p className="text-xl text-gray-600">
                        Select the statement that best describes your current situation.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
                    {options.map((option) => (
                        <button
                            key={option.id}
                            onClick={() => setSelectedOption(option)}
                            className={`p-8 rounded-2xl border-2 text-left transition-all duration-300 hover:shadow-lg group ${selectedOption?.id === option.id
                                    ? `border-${option.color}-500 bg-${option.color}-50 ring-4 ring-${option.color}-100`
                                    : 'border-gray-100 bg-white hover:border-gray-200'
                                }`}
                        >
                            <div className={`w-12 h-12 rounded-xl mb-6 flex items-center justify-center transition-colors ${selectedOption?.id === option.id ? `bg-${option.color}-100 text-${option.color}-600` : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
                                }`}>
                                <option.icon className="w-6 h-6" />
                            </div>
                            <h3 className={`text-xl font-bold mb-2 ${selectedOption?.id === option.id ? `text-${option.color}-700` : 'text-gray-900'}`}>
                                {option.title}
                            </h3>
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {selectedOption && (
                        <motion.div
                            key={selectedOption.id}
                            initial={{ opacity: 0, y: 20, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: 20, height: 0 }}
                            className="max-w-3xl mx-auto overflow-hidden"
                        >
                            <div className={`bg-${selectedOption.color}-50 rounded-3xl p-8 md:p-12 border border-${selectedOption.color}-100`}>
                                <h3 className="text-2xl font-bold mb-4">How we help you</h3>
                                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                                    {selectedOption.description}
                                </p>

                                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-white rounded-xl p-6 shadow-sm">
                                    <div>
                                        <div className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-1">Recommended Path</div>
                                        <div className={`text-xl font-bold text-${selectedOption.color}-600`}>{selectedOption.recommendation}</div>
                                    </div>
                                    <button className={`btn bg-${selectedOption.color}-500 text-white hover:bg-${selectedOption.color}-600 whitespace-nowrap`}>
                                        See Plan Details <ArrowRight className="w-4 h-4 ml-2" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
