import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
    const [showFloatingCTA, setShowFloatingCTA] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show floating CTA when scrolled past the hero section (approx 800px)
            // and hide when near the footer (to avoid overlap or redundancy)
            const scrollY = window.scrollY;
            const footerOffset = document.getElementById('footer')?.offsetTop || Infinity;
            const windowHeight = window.innerHeight;

            if (scrollY > 800 && scrollY < footerOffset - windowHeight) {
                setShowFloatingCTA(true);
            } else {
                setShowFloatingCTA(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <footer id="footer" className="bg-gray-900 text-gray-300 py-16">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                        {/* Brand */}
                        <div>
                            <a href="#" className="text-2xl font-bold text-white tracking-tighter mb-6 block">
                                GYN<span className="text-blue-500">.</span>
                            </a>
                            <p className="text-gray-400 leading-relaxed mb-6">
                                We help you understand your body so you can stay independent for life. Integrated Nutrition, Rehab, and Training.
                            </p>
                            <div className="flex gap-4">
                                <a href="#" className="hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
                                <a href="#" className="hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                                <a href="#" className="hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-white font-bold mb-6">Quick Links</h4>
                            <ul className="space-y-3">
                                {['Home', 'How It Works', 'Nutrition', 'Rehab', 'Training', 'Success Stories'].map(link => (
                                    <li key={link}>
                                        <a href="#" className="hover:text-blue-400 transition-colors">{link}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <h4 className="text-white font-bold mb-6">Contact Us</h4>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-blue-500 flex-shrink-0 mt-1" />
                                    <span>123 Wellness Blvd, Suite 100<br />New York, NY 10001</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone className="w-5 h-5 text-blue-500 flex-shrink-0" />
                                    <span>(555) 123-4567</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Mail className="w-5 h-5 text-blue-500 flex-shrink-0" />
                                    <span>hello@gyn.com</span>
                                </li>
                            </ul>
                        </div>

                        {/* Newsletter */}
                        <div>
                            <h4 className="text-white font-bold mb-6">Stay Updated</h4>
                            <p className="text-sm mb-4">Get the latest tips on recovery and performance.</p>
                            <form className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 w-full"
                                />
                                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                        <p>&copy; {new Date().getFullYear()} GYN. All rights reserved.</p>
                        <div className="flex gap-6 mt-4 md:mt-0">
                            <a href="#" className="hover:text-white">Privacy Policy</a>
                            <a href="#" className="hover:text-white">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* Floating CTA */}
            <AnimatePresence>
                {showFloatingCTA && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        className="fixed bottom-6 right-6 z-40 hidden md:block"
                    >
                        <button className="bg-blue-600 text-white px-6 py-4 rounded-full shadow-2xl hover:bg-blue-700 transition-all flex items-center gap-3 font-bold group">
                            <span>Not sure where to start?</span>
                            <span className="bg-white/20 px-3 py-1 rounded-full text-sm group-hover:bg-white/30">Book Free Call</span>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
