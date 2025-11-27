import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, ArrowLeft } from 'lucide-react';

const steps = [
    { id: 1, title: 'Goal & Pain Points' },
    { id: 2, title: 'Pillar Preference' },
    { id: 3, title: 'Commitment' },
    { id: 4, title: 'Contact' }
];

export default function LeadCapture() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        goals: [],
        painLevel: 5,
        nutrition: 50,
        rehab: 50,
        training: 50,
        daysPerWeek: 3,
        name: '',
        email: '',
        phone: '',
        call: false
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleNext = () => {
        if (currentStep < steps.length) {
            setCurrentStep(currentStep + 1);
        } else {
            setIsSubmitted(true);
        }
    };

    const handlePrev = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const toggleGoal = (goal) => {
        setFormData(prev => ({
            ...prev,
            goals: prev.goals.includes(goal)
                ? prev.goals.filter(g => g !== goal)
                : [...prev.goals, goal]
        }));
    };

    return (
        <section id="lead-capture" className="py-24 bg-white">
            <div className="container max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">Build Your Plan in 60 Seconds</h2>
                    <p className="text-gray-600">Let's customize a program that fits your life.</p>
                </div>

                {/* Progress Bar */}
                <div className="mb-12">
                    <div className="flex justify-between mb-2">
                        {steps.map((step) => (
                            <div
                                key={step.id}
                                className={`text-xs font-bold uppercase tracking-wider ${step.id <= currentStep ? 'text-blue-600' : 'text-gray-300'
                                    }`}
                            >
                                {step.title}
                            </div>
                        ))}
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-blue-600"
                            initial={{ width: 0 }}
                            animate={{ width: `${(currentStep / steps.length) * 100}%` }}
                            transition={{ duration: 0.3 }}
                        />
                    </div>
                </div>

                {/* Form Content */}
                <div className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm min-h-[400px] flex flex-col justify-between">
                    <AnimatePresence mode="wait">
                        {!isSubmitted ? (
                            <motion.div
                                key={currentStep}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="flex-1"
                            >
                                {currentStep === 1 && (
                                    <div className="space-y-8">
                                        <div>
                                            <label className="block text-lg font-bold mb-4">What are your main goals?</label>
                                            <div className="flex flex-wrap gap-3">
                                                {['Pain Relief', 'Fat Loss', 'Strength', 'Mobility', 'Energy'].map(goal => (
                                                    <button
                                                        key={goal}
                                                        onClick={() => toggleGoal(goal)}
                                                        className={`px-4 py-2 rounded-full border transition-all ${formData.goals.includes(goal)
                                                                ? 'bg-blue-600 text-white border-blue-600'
                                                                : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
                                                            }`}
                                                    >
                                                        {goal}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-lg font-bold mb-4">Current pain or limitation (0-10)</label>
                                            <input
                                                type="range"
                                                min="0"
                                                max="10"
                                                value={formData.painLevel}
                                                onChange={(e) => setFormData({ ...formData, painLevel: parseInt(e.target.value) })}
                                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                            />
                                            <div className="flex justify-between text-sm text-gray-500 mt-2">
                                                <span>No Pain</span>
                                                <span>Severe Pain</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {currentStep === 2 && (
                                    <div className="space-y-8">
                                        <p className="text-gray-600 mb-6">Adjust the sliders to indicate how much support you need in each pillar.</p>
                                        {[
                                            { key: 'nutrition', label: 'Nutrition Support', color: 'green' },
                                            { key: 'rehab', label: 'Rehab Support', color: 'blue' },
                                            { key: 'training', label: 'Training Intensity', color: 'orange' }
                                        ].map(item => (
                                            <div key={item.key}>
                                                <div className="flex justify-between mb-2">
                                                    <label className="font-bold">{item.label}</label>
                                                    <span className={`text-${item.color}-600 font-bold`}>{formData[item.key]}%</span>
                                                </div>
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max="100"
                                                    value={formData[item.key]}
                                                    onChange={(e) => setFormData({ ...formData, [item.key]: parseInt(e.target.value) })}
                                                    className={`w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-${item.color}-500`}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {currentStep === 3 && (
                                    <div className="space-y-8">
                                        <div>
                                            <label className="block text-lg font-bold mb-4">How many days per week can you commit?</label>
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                {[2, 3, 4, 5].map(days => (
                                                    <button
                                                        key={days}
                                                        onClick={() => setFormData({ ...formData, daysPerWeek: days })}
                                                        className={`p-4 rounded-xl border text-center transition-all ${formData.daysPerWeek === days
                                                                ? 'bg-blue-600 text-white border-blue-600'
                                                                : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
                                                            }`}
                                                    >
                                                        <div className="text-2xl font-bold">{days}</div>
                                                        <div className="text-xs opacity-80">Days/Week</div>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {currentStep === 4 && (
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-bold mb-2">Name</label>
                                                <input
                                                    type="text"
                                                    className="w-full p-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                                                    placeholder="Your Name"
                                                    value={formData.name}
                                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold mb-2">Email</label>
                                                <input
                                                    type="email"
                                                    className="w-full p-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                                                    placeholder="your@email.com"
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold mb-2">Phone</label>
                                            <input
                                                type="tel"
                                                className="w-full p-3 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                                                placeholder="(555) 123-4567"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            />
                                        </div>
                                        <label className="flex items-center gap-3 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={formData.call}
                                                onChange={(e) => setFormData({ ...formData, call: e.target.checked })}
                                                className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                            />
                                            <span className="text-gray-700">I want a free 15-minute call to discuss my assessment.</span>
                                        </label>
                                    </div>
                                )}
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center h-full text-center"
                            >
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                                    <Check className="w-10 h-10" />
                                </div>
                                <h3 className="text-3xl font-bold mb-4">Plan Generated!</h3>
                                <p className="text-gray-600 mb-8 max-w-md">
                                    Based on your answers, we'll likely emphasize a mix of
                                    <span className="font-bold text-blue-600"> Rehab</span> and
                                    <span className="font-bold text-orange-600"> Training</span>.
                                    Expect a call within 24 hours.
                                </p>
                                <button className="btn btn-primary">Back to Home</button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    {!isSubmitted && (
                        <div className="flex justify-between mt-8 pt-8 border-t border-gray-200">
                            <button
                                onClick={handlePrev}
                                disabled={currentStep === 1}
                                className={`flex items-center gap-2 font-semibold ${currentStep === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                <ArrowLeft className="w-4 h-4" /> Back
                            </button>
                            <button
                                onClick={handleNext}
                                className="btn btn-primary flex items-center gap-2"
                            >
                                {currentStep === steps.length ? 'Get My Plan' : 'Next Step'} <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
