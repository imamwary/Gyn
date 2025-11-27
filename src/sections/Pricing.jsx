import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const plans = [
    {
        id: 'assessment',
        title: 'Assessment & Plan',
        description: 'Perfect for self-starters who need a roadmap.',
        price: { monthly: 199, package: 199 },
        features: [
            'Full 3D Movement Screen',
            'Nutrition & Lifestyle Audit',
            'Custom 4-Week Integrated Plan',
            '1-Hour Strategy Session',
            'No ongoing coaching'
        ],
        highlight: false,
        color: 'gray'
    },
    {
        id: 'starter',
        title: 'Integrated Starter',
        description: 'The best balance of guidance and independence.',
        price: { monthly: 349, package: 999 },
        features: [
            'Everything in Assessment',
            'Weekly Check-ins',
            'Nutrition Adjustments',
            'Rehab Protocol Updates',
            'App Access for Workouts'
        ],
        highlight: true,
        color: 'blue'
    },
    {
        id: 'premium',
        title: 'Premium Private',
        description: 'Maximum accountability and hands-on coaching.',
        price: { monthly: 899, package: 2499 },
        features: [
            'Everything in Starter',
            '2x Private Sessions / Week',
            'Daily Support via WhatsApp',
            'Advanced Bloodwork Analysis',
            'Grocery Shopping Guide'
        ],
        highlight: false,
        color: 'gray'
    }
];

export default function Pricing() {
    const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' or 'package'

    return (
        <section id="pricing" className="py-24 bg-gray-50">
            <div className="container">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Choose How You Want to Start</h2>
                    <p className="text-xl text-gray-600 mb-8">
                        Transparent pricing. No hidden fees. Cancel anytime.
                    </p>

                    {/* Toggle */}
                    <div className="inline-flex bg-white p-1 rounded-full border border-gray-200 shadow-sm">
                        <button
                            onClick={() => setBillingCycle('monthly')}
                            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${billingCycle === 'monthly'
                                    ? 'bg-blue-600 text-white shadow-md'
                                    : 'text-gray-500 hover:text-gray-900'
                                }`}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setBillingCycle('package')}
                            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${billingCycle === 'package'
                                    ? 'bg-blue-600 text-white shadow-md'
                                    : 'text-gray-500 hover:text-gray-900'
                                }`}
                        >
                            3-Month Package
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.id}
                            className={`relative bg-white rounded-3xl p-8 border-2 transition-all duration-300 ${plan.highlight
                                    ? 'border-blue-500 shadow-xl scale-105 z-10'
                                    : 'border-gray-100 hover:border-blue-200 hover:shadow-lg'
                                }`}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-2xl font-bold mb-2">{plan.title}</h3>
                            <p className="text-gray-500 text-sm mb-6">{plan.description}</p>

                            <div className="mb-8">
                                <span className="text-4xl font-bold text-gray-900">
                                    ${billingCycle === 'monthly' ? plan.price.monthly : plan.price.package}
                                </span>
                                <span className="text-gray-500 font-medium">
                                    {billingCycle === 'monthly' ? '/mo' : '/3-mo'}
                                </span>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-3 rounded-xl font-bold transition-all duration-300 ${plan.highlight
                                    ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30'
                                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                                }`}>
                                Choose Plan
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
