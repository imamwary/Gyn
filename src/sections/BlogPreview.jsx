import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const articles = [
    {
        id: 1,
        title: "Why You Don't Need a Perfect Diet to Get Stronger",
        category: 'Nutrition',
        image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        color: 'green'
    },
    {
        id: 2,
        title: "5 Red Flags Your Pain Is Not Just 'Getting Old'",
        category: 'Rehab',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        color: 'blue'
    },
    {
        id: 3,
        title: "How to Train for Independence, Not Just Looks",
        category: 'Training',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        color: 'orange'
    },
    {
        id: 4,
        title: "The Truth About Inflammation and Recovery",
        category: 'Rehab',
        image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        color: 'blue'
    },
    {
        id: 5,
        title: "Protein Timing: Does It Really Matter?",
        category: 'Nutrition',
        image: 'https://images.unsplash.com/photo-1493770348161-369560ae357d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        color: 'green'
    },
    {
        id: 6,
        title: "Building Core Stability for Lower Back Health",
        category: 'Training',
        image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        color: 'orange'
    }
];

export default function BlogPreview() {
    const [filter, setFilter] = useState('All');

    const filteredArticles = filter === 'All'
        ? articles
        : articles.filter(article => article.category === filter);

    return (
        <section id="blog" className="py-24 bg-gray-50">
            <div className="container">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="max-w-xl mb-8 md:mb-0">
                        <h2 className="text-4xl font-bold mb-4">Learn How Your Body Really Works</h2>
                        <p className="text-gray-600">Expert insights on integrating nutrition, rehab, and training.</p>
                    </div>

                    {/* Filters */}
                    <div className="flex gap-2 flex-wrap">
                        {['All', 'Nutrition', 'Rehab', 'Training'].map(category => (
                            <button
                                key={category}
                                onClick={() => setFilter(category)}
                                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${filter === category
                                        ? 'bg-gray-900 text-white'
                                        : 'bg-white text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredArticles.map((article) => (
                            <motion.div
                                layout
                                key={article.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="group cursor-pointer"
                            >
                                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[4/3]">
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                                    <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-white text-${article.color}-600 uppercase tracking-wider`}>
                                        {article.category}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors flex items-start gap-2">
                                    {article.title}
                                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </h3>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
