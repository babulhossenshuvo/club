"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Info, Target, Eye, X } from "lucide-react";

export function DiscoverStory() {
    const [activeTab, setActiveTab] = useState("about");

    const tabs = [
        { id: "about", label: "About", icon: Info },
        { id: "mission", label: "Mission", icon: Target },
        { id: "vision", label: "Vision", icon: Eye },
    ];

    const content = {
        about: {
            title: "About Us",
            subtitle: "Get to know our club",
            description: "Daffodil Entrepreneurs' Club (DEC) is a student-driven platform at Daffodil International University dedicated to empowering aspiring entrepreneurs. Through hands-on learning, practical exposure, and a strong network of mentors and peers, DEC cultivates innovation, leadership, and a growth mindset. We organize startup competitions, workshops, and real-world business initiatives to inspire action."
        },
        mission: {
            title: "Our Mission",
            subtitle: "What drives us forward",
            description: "To cultivate a thriving ecosystem of innovation where students are empowered to transform ideas into sustainable business ventures. We strive to bridge the gap between academic theory and practical business application through mentorship, skill development, and real-world entrepreneurial experiences."
        },
        vision: {
            title: "Our Vision",
            subtitle: "The future we are building",
            description: "To be the premier student-led entrepreneurial hub in Bangladesh, recognized globally for producing ethical, innovative, and socially responsible business leaders who contribute significantly to the national and global economy."
        }
    };

    return (
        <section className="py-12 lg:py-20 mb-10 bg-white relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-yellow-400/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />

            <div className="container mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <div className="inline-block bg-gradient-to-r from-[#ffc107] to-[#ff9800] text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg shadow-yellow-500/20">
                        About Daffodil Entrepreneurs' Club
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
                        <span className="text-[#ff9800]">Discover</span> Our Story
                    </h2>
                    <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                        Explore our mission, vision, and the journey that defines who we are
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
                    {/* Left Side - Video Area (Embedded directly) */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative rounded-3xl overflow-hidden shadow-2xl bg-black border border-slate-100 w-full aspect-video"
                    >
                        <iframe
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/jXOIS10QwaY?autoplay=1&mute=0&loop=1&playlist=jXOIS10QwaY&controls=1&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&fs=0"
                            title="DEC Story"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen={false}
                            className="absolute inset-0 w-full h-full"
                        ></iframe>
                    </motion.div>

                    {/* Right Side - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col h-full space-y-6"
                    >
                        {/* Tabs */}
                        <div className="flex flex-wrap gap-4 bg-slate-50 p-2 rounded-2xl w-fit">
                            {tabs.map((tab) => {
                                const isActive = activeTab === tab.id;
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${isActive
                                            ? "bg-gradient-to-r from-[#ffc107] to-[#ff9800] text-white shadow-lg shadow-yellow-500/20"
                                            : "text-slate-500 hover:text-slate-800 hover:bg-white"
                                            }`}
                                    >
                                        <Icon size={18} />
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Tab Content */}
                        <div className="bg-white rounded-3xl p-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-slate-100 flex-1 flex flex-col justify-center">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                    className="space-y-4"
                                >
                                    <div className="w-12 h-12 bg-yellow-50 rounded-2xl flex items-center justify-center text-[#ff9800] mb-6">
                                        {activeTab === 'about' && <Info size={24} />}
                                        {activeTab === 'mission' && <Target size={24} />}
                                        {activeTab === 'vision' && <Eye size={24} />}
                                    </div>

                                    <div>
                                        <h3 className="text-2xl font-bold text-slate-900">{content[activeTab].title}</h3>
                                        <p className="text-sm text-slate-500 font-semibold mb-4">{content[activeTab].subtitle}</p>
                                    </div>

                                    <p className="text-slate-600 leading-relaxed text-[15px]">
                                        {content[activeTab].description}
                                    </p>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
