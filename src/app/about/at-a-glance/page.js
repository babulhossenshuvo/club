"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { motion, AnimatePresence } from "framer-motion";
import {
    Play, Rocket, Target, Heart, Zap, Award, Users, Calendar,
    Lightbulb, Coffee, Share2, TrendingUp, GraduationCap,
    Briefcase, Handshake, BookOpen, Repeat, Globe,
    Building2, Sparkles, BrainCircuit, Star
} from "lucide-react";
import Image from "next/image";

export default function AtAGlancePage() {
    const stats = [
        { label: "Active Members", value: "800+", icon: <Users className="w-5 h-5" /> },
        { label: "Events Organized", value: "50+", icon: <Calendar className="w-5 h-5" /> },
        { label: "Workshops & Seminars", value: "10+", icon: <Zap className="w-5 h-5" /> },
        { label: "Competitions", value: "5+", icon: <Award className="w-5 h-5" /> },
    ];

    const ecosystemPillars = [
        {
            title: "Expert Mentorship",
            desc: "One-on-one sessions with industry giants and serial entrepreneurs who guide your vision from raw idea to market reality.",
            icon: <Handshake className="w-8 h-8 text-blue-500" />,
            bg: "bg-blue-50"
        },
        {
            title: "Investment Access",
            desc: "Direct bridge to angel investors and venture capitalists. We help you pitch, secure funding, and scale your startup.",
            icon: <TrendingUp className="w-8 h-8 text-emerald-500" />,
            bg: "bg-emerald-50"
        },
        {
            title: "Strong Alumni Network",
            desc: "A powerful global community of former DEC members who now lead major corporations and successful startups.",
            icon: <GraduationCap className="w-8 h-8 text-purple-500" />,
            bg: "bg-purple-50"
        },
        {
            title: "Business Case Studies",
            desc: "Deep-dive analysis of real-world business triumphs and failures to sharpen your strategic decision-making skills.",
            icon: <BookOpen className="w-8 h-8 text-amber-500" />,
            bg: "bg-amber-50"
        },
        {
            title: "Life Sessions & Reunions",
            desc: "Transformative workshops focusing on personal growth, mindset, and networking through legendary club reunions.",
            icon: <Repeat className="w-8 h-8 text-rose-500" />,
            bg: "bg-rose-50"
        },
        {
            title: "Mindset Forge",
            desc: "Fostering a 'Strong Entrepreneur Mindset' where failure is a lesson and persistence is the only path to success.",
            icon: <BrainCircuit className="w-8 h-8 text-primary" />,
            bg: "bg-orange-50"
        }
    ];

    return (
        <PageLayout>
            <div className="relative min-h-screen bg-white overflow-hidden font-inter">
                {/* Decorative Light Background Effects */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10" />
                <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] -z-10" />
                <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px] -z-10" />

                <div className="container mx-auto px-4 py-12 md:py-20 space-y-20 md:space-y-32">
                    {/* Hero Header */}
                    <div className="text-center max-w-4xl mx-auto space-y-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-[10px] md:text-xs uppercase tracking-widest mb-4"
                        >
                            The Entrepreneurial Forge
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-7xl font-black text-slate-900 tracking-tight leading-tight"
                        >
                            Powerful <span className="text-primary italic">Mindset</span>, <br className="hidden md:block" /> Global <span className="text-secondary italic">Impact</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-base md:text-xl text-slate-500 leading-relaxed font-medium px-4"
                        >
                            Cultivating the next generation of business icons through the synergy of <span className="text-primary font-bold">Daffodil Entrepreneurs' Club</span>.
                        </motion.p>
                    </div>

                    {/* Primary Highlight Video Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative max-w-5xl mx-auto group px-2 md:px-0"
                    >
                        <div className="absolute -inset-2 md:-inset-4 bg-gradient-to-r from-primary/20 via-orange-400/10 to-secondary/20 rounded-[1.5rem] md:rounded-[2.5rem] blur-xl md:blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />

                        <div className="relative rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border-4 md:border-8 border-white shadow-2xl bg-slate-900 aspect-video">
                            <video
                                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                                controls
                                loop
                                playsInline
                            >
                                <source src="/assets/intro.mp4" type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />
                            <div className="absolute top-4 left-4 md:top-6 md:left-6 px-3 py-1 md:px-4 md:py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg md:rounded-xl text-white text-[10px] md:text-xs font-bold uppercase tracking-widest">
                                Club Introduction
                            </div>
                        </div>
                    </motion.div>

                    {/* The Visual Journey - Responsive Bento Grid */}
                    <div className="space-y-12 md:space-y-16">
                        <div className="text-center space-y-4 px-4">
                            <h2 className="text-3xl md:text-6xl font-black text-slate-900 tracking-tight">The <span className="text-primary font-inter">DEC</span> Experience</h2>
                            <p className="text-sm md:text-lg text-slate-500 max-w-2xl mx-auto">A visual record of our vibrant culture, intense collaboration, and lasting legacy.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 px-2 md:px-0 auto-rows-max md:auto-rows-fr">
                            {/* Entrepreneurship Culture - MAIN ANIMATED HIGHLIGHT */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="md:col-span-8 md:row-span-1 relative rounded-[2rem] md:rounded-[3rem] overflow-hidden group shadow-2xl h-[350px] md:h-[450px]"
                            >
                                {/* Pulsating Light Effect */}
                                <div className="absolute inset-0 z-10 pointer-events-none">
                                    <motion.div
                                        animate={{
                                            opacity: [0.2, 0.5, 0.2],
                                            scale: [1, 1.1, 1]
                                        }}
                                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                        className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary/20 rounded-full blur-[120px]"
                                    />
                                    <motion.div
                                        animate={{
                                            opacity: [0.1, 0.3, 0.1],
                                            scale: [1, 1.2, 1]
                                        }}
                                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                        className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-secondary/20 rounded-full blur-[120px]"
                                    />
                                </div>

                                <Image
                                    src="/assets/as.jpg"
                                    alt="Entrepreneurship Culture"
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-110 motion-safe:group-hover:translate-y-[-10px]"
                                />

                                {/* Overlay Visualization elements */}
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent p-6 md:p-12 flex items-end z-20">
                                    <div className="space-y-4 w-full">
                                        <motion.div
                                            initial={{ x: -20, opacity: 0 }}
                                            whileInView={{ x: 0, opacity: 1 }}
                                            className="flex items-center gap-2"
                                        >
                                            <div className="h-[2px] w-12 bg-primary" />
                                            <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] md:text-xs">Live Culture</span>
                                        </motion.div>
                                        <div className="space-y-2">
                                            <h3 className="text-white text-2xl md:text-5xl font-black tracking-tight leading-tight flex items-center gap-3">
                                                Entrepreneurship <span className="text-primary italic">Culture</span>
                                                <motion.div
                                                    animate={{ rotate: 360 }}
                                                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                                >
                                                    <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-primary opacity-50" />
                                                </motion.div>
                                            </h3>
                                            <p className="text-slate-200 text-sm md:text-xl max-w-xl font-medium leading-relaxed">
                                                Intense brainstorming sessions where failure is the first step toward a breakthrough. We build more than companies; we build innovators.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Visual Floating Badge */}
                                <motion.div
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute top-6 right-6 z-30 bg-white/10 backdrop-blur-xl border border-white/20 px-4 py-2 rounded-2xl hidden md:flex items-center gap-3 text-white"
                                >
                                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Active Mindset Forge</span>
                                </motion.div>
                            </motion.div>

                            {/* Legacy/Reunion Shot */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="md:col-span-4 md:row-span-1 relative rounded-[2rem] md:rounded-[3rem] overflow-hidden group shadow-lg h-[250px] md:h-[450px]"
                            >
                                <Image src="/assets/486523976_1079570677536885_5608719447778899938_n.jpg" alt="Alumni Reunion" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-transparent to-transparent p-6 md:p-8 flex items-end">
                                    <div>
                                        <h3 className="text-white text-xl md:text-2xl font-black leading-tight">Global Alumni Network</h3>
                                        <p className="text-white/70 text-[10px] md:text-sm italic">Generations of leaders reunited.</p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Workshop Session */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="md:col-span-4 md:row-span-1 relative rounded-[2rem] md:rounded-[3rem] overflow-hidden group shadow-lg h-[250px] md:h-[400px]"
                            >
                                <Image src="/assets/486959948_1071599525009716_7744494800565695251_n.jpg" alt="Workshop" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent p-6 md:p-8 flex items-end">
                                    <h3 className="text-white text-lg md:text-xl font-bold leading-tight">Ideation Marathons</h3>
                                </div>
                            </motion.div>

                            {/* Grand Celebration */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="md:col-span-8 md:row-span-1 relative rounded-[2rem] md:rounded-[3rem] overflow-hidden group shadow-xl h-[300px] md:h-[400px]"
                            >
                                <Image src="/assets/486603328_1079570690870217_7627842727578445731_n.jpg" alt="Awards Ceremony" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent p-6 md:p-12 flex items-end">
                                    <div className="space-y-1 md:space-y-2">
                                        <h3 className="text-white text-xl md:text-3xl font-black leading-tight">Celebrating Milestones</h3>
                                        <p className="text-slate-300 text-[10px] md:text-base font-medium">Recognition for those who dare to dream big and execute even bigger.</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Ecosystem Pillars - Responsive Grid */}
                    <div className="space-y-12 md:space-y-16">
                        <div className="text-center space-y-4 px-4">
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">The <span className="text-primary italic">Pillars</span> of Excellence</h2>
                            <p className="text-sm md:text-lg text-slate-500 max-w-2xl mx-auto">Core values that shape the next generation of business leaders.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-2 md:px-0">
                            {ecosystemPillars.map((pillar, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className={`p-6 md:p-10 rounded-[1.5rem] md:rounded-[2rem] ${pillar.bg} border border-white shadow-sm hover:shadow-xl transition-all group`}
                                >
                                    <div className="bg-white w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center shadow-md mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                                        {pillar.icon}
                                    </div>
                                    <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-3">{pillar.title}</h3>
                                    <p className="text-slate-600 text-[13px] md:text-sm leading-relaxed">{pillar.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Stats Grid - Responsive */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 px-2 md:px-0">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="relative p-6 md:p-8 bg-white rounded-[1.5rem] md:rounded-3xl border border-slate-100 shadow-lg hover:shadow-primary/5 transition-all text-center group overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity hidden md:block">
                                    {stat.icon}
                                </div>
                                <div className="text-2xl md:text-4xl font-black text-slate-900 mb-1">{stat.value}</div>
                                <div className="text-[9px] md:text-xs font-bold text-slate-400 uppercase tracking-widest group-hover:text-primary transition-colors">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Mission & Vision Section - Responsive */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 relative px-2 md:px-0 pb-12 md:pb-24">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="group p-8 md:p-10 bg-slate-900 rounded-[2rem] md:rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all" />
                            <Rocket className="w-8 h-8 md:w-12 md:h-12 text-primary mb-6" />
                            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 leading-tight">Our Mission</h2>
                            <p className="text-slate-300 leading-relaxed text-sm md:text-lg font-medium">
                                To inspire, educate, and empower students through global networks and real-world execution, turning raw mindset into successful entrepreneurial legacy.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="group p-8 md:p-10 bg-primary rounded-[2rem] md:rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all" />
                            <Target className="w-8 h-8 md:w-12 md:h-12 text-white mb-6" />
                            <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 leading-tight text-white">Our Vision</h2>
                            <p className="text-primary-foreground/90 leading-relaxed text-sm md:text-lg font-medium">
                                To create the most robust ecosystem for innovation, where every student can pursue their dreams backed by investment, mentorship, and a global alumni network.
                            </p>
                        </motion.div>
                    </div>

                    {/* Values Footer - Responsive Visualization */}
                    <div className="text-center space-y-12 pb-12 md:pb-20">
                        <div className="space-y-4 px-4">
                            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-widest leading-tight">Our Core Values</h2>
                            <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
                        </div>

                        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 px-4 max-w-5xl mx-auto">
                            {[
                                { name: "Mindset", icon: <BrainCircuit className="w-4 h-4" /> },
                                { name: "Innovation", icon: <Lightbulb className="w-4 h-4" /> },
                                { name: "Legacy", icon: <Star className="w-4 h-4" />, highlight: true },
                                { name: "Investment", icon: <TrendingUp className="w-4 h-4" /> },
                                { name: "Growth", icon: <Rocket className="w-4 h-4" /> }
                            ].map((val, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -5, scale: 1.05 }}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className={`
                                        px-6 md:px-10 py-3 md:py-4 rounded-full border transition-all duration-300 cursor-default flex items-center gap-3
                                        ${val.highlight
                                            ? "bg-amber-50 border-amber-200 text-amber-600 shadow-md ring-4 ring-amber-50/50"
                                            : "bg-white border-slate-100 text-slate-600 shadow-sm hover:border-primary/20 hover:text-primary hover:shadow-md"
                                        }
                                    `}
                                >
                                    <span className={val.highlight ? "text-amber-500" : "text-slate-400 group-hover:text-primary"}>
                                        {val.icon}
                                    </span>
                                    <span className="font-bold text-sm md:text-base tracking-wide">{val.name}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
