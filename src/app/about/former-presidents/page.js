"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { motion } from "framer-motion";
import { Crown, Calendar, Quote, Linkedin, Facebook } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const formerPresidents = [
    {
        year: "2026",
        name: "Imran Hossain",
        title: "President",
        quote: "Leading with vision for a sustainable future.",
        image: "/assets/presidents/imran_hossain.jpg",
        linkedin: "https://www.linkedin.com/in/imran-hossen-28a37b253/",
        facebook: "https://www.facebook.com/imran1494"
    },
    {
        year: "2025",
        name: "Bayezid Chowdhury",
        title: "President",
        quote: "Innovation is the key to unlocking potential.",
        image: "/assets/presidents/bayezid_chowdhury.png",
        linkedin: "https://www.linkedin.com/in/bayezidchy/",
        facebook: "https://www.facebook.com/bayezidchy"
    },
    {
        year: "2024",
        name: "Pial Hasan",
        title: "President",
        quote: "Empowering the next generation of leaders.",
        image: "/assets/presidents/pial_hasan.png",
        linkedin: "https://www.linkedin.com/in/pial-hasan-shadhin/",
        facebook: "https://www.facebook.com/pialshadhin"
    },
    {
        year: "2024",
        name: "Alid Hasan Akash",
        title: "Acting President",
        roleDetails: "(On Pial Hasan's Study Leave)",
        quote: "Serve with dedication and integrity.",
        image: "/assets/presidents/alid_hasan_akash.jpeg",
        linkedin: "https://www.linkedin.com/in/alidhasanakash/Alid",
        facebook: "https://www.facebook.com/alidhasanakash0/"
    },
    {
        year: "2023",
        name: "Md. Rasel Sheikh",
        title: "President",
        quote: "Building bridges between ideas and reality.",
        image: "/assets/presidents/rasel_sheikh.png",
        linkedin: "https://www.linkedin.com/in/raselshiekh765/",
        facebook: "https://www.facebook.com/profile.php?id=100076937825553"
    },
    {
        year: "2022",
        name: "Shakhawat Ullah Badhon",
        title: "President",
        quote: "Legacy is not what we leave for people, but in people.",
        image: "/assets/presidents/shakhawat_ullah.jpg",
        linkedin: "https://www.linkedin.com/in/barian/",
        facebook: "https://www.facebook.com/barian.badhon"
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            type: "spring",
            stiffness: 100,
            damping: 12
        }
    }
};

export default function FormerPresidentsPage() {
    return (
        <PageLayout>
            <div className="min-h-screen bg-neutral-50 relative overflow-hidden">
                {/* Background Decorative Elements - Multi-colored Light Effects */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    {/* Global Logo Background Watermark */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03] z-0 pointer-events-none">
                        <Image src="/assets/logo.png" alt="DEC Logo" fill className="object-contain" />
                    </div>

                    {/* Yellow / Brand Color Glow */}
                    <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px] opacity-60"></div>
                    {/* Secondary Blue/Purple Glow for contrast */}
                    <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] opacity-50"></div>
                    {/* Soft Warm Center Glow */}
                    <div className="absolute top-[40%] left-[30%] w-[400px] h-[400px] bg-orange-400/10 rounded-full blur-[80px] opacity-40"></div>
                </div>

                <div className="container mx-auto px-4 py-20 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-20"
                    >
                        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white border border-primary/30 text-primary font-bold text-sm mb-6 shadow-sm backdrop-blur-md">
                            <div className="w-5 h-5 relative">
                                <Image src="/assets/logo.png" alt="Logo" fill className="object-contain" />
                            </div>
                            <span className="text-yellow-700 uppercase tracking-widest">Hall of Leadership</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-700 to-yellow-500 mb-6 drop-shadow-sm p-2">
                            Leadership Legacy
                        </h1>
                        <p className="text-lg text-neutral-600 max-w-2xl mx-auto leading-relaxed">
                            Honoring the visionaries who have guided the Daffodil Entrepreneurs Club through the years, setting milestones and inspiring generations.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="max-w-5xl mx-auto relative"
                    >
                        {/* Center Line for Desktop - Yellow Theme */}
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-yellow-400/50 via-yellow-200/30 to-transparent rounded-full md:-translate-x-1/2"></div>

                        {formerPresidents.map((pres, i) => (
                            <motion.div
                                key={i}
                                variants={cardVariants}
                                className={`flex flex-col md:flex-row items-center gap-8 mb-16 relative ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Timeline Node */}
                                <div className="absolute left-4 md:left-1/2 w-5 h-5 bg-yellow-500 border-4 border-white rounded-full shadow-[0_0_15px_rgba(234,179,8,0.6)] z-20 md:-translate-x-1/2 mt-1.5 md:mt-0"></div>

                                {/* Date Label (Desktop) */}
                                <div className={`hidden md:block w-1/2 px-8 text-${i % 2 === 0 ? 'left' : 'right'}`}>
                                    <div className="inline-flex items-center gap-2 text-3xl font-bold text-yellow-600/40">
                                        <Calendar className="w-6 h-6" />
                                        {pres.year}
                                    </div>
                                </div>

                                {/* Card */}
                                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                                    <div className="group relative bg-white/80 backdrop-blur-xl border border-yellow-500/20 p-1 rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-yellow-500/10 transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                                        {/* Glowing gradient border effect on hover */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                        <div className="relative bg-white rounded-xl p-6 h-full z-10 flex flex-col gap-4">
                                            <div className="flex items-start justify-between">
                                                <div className="flex items-center gap-4 w-full">
                                                    {/* Profile Image */}
                                                    <div className="min-w-[4.5rem] w-[4.5rem] h-[4.5rem] relative rounded-full p-0.5 bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-md">
                                                        <img
                                                            src={pres.image}
                                                            alt={pres.name}
                                                            className="w-full h-full object-cover rounded-full border-2 border-white"
                                                        />
                                                    </div>

                                                    <div className="flex-1">
                                                        <h3 className="text-xl font-bold text-neutral-800 group-hover:text-yellow-700 transition-colors">{pres.name}</h3>
                                                        <p className="text-sm font-semibold text-yellow-600">{pres.title}</p>
                                                        {pres.roleDetails && <p className="text-xs text-muted-foreground mt-0.5">{pres.roleDetails}</p>}

                                                        <div className="md:hidden mt-1 text-sm font-bold text-yellow-600/40 flex items-center gap-1">
                                                            <Calendar className="w-3 h-3" /> {pres.year}
                                                        </div>
                                                    </div>

                                                    {/* Social Links */}
                                                    <div className="flex flex-col gap-2">
                                                        {pres.linkedin && (
                                                            <Link href={pres.linkedin} target="_blank" className="p-1.5 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors">
                                                                <Linkedin size={16} />
                                                            </Link>
                                                        )}
                                                        {pres.facebook && (
                                                            <Link href={pres.facebook} target="_blank" className="p-1.5 rounded-full bg-blue-50 text-blue-800 hover:bg-blue-800 hover:text-white transition-colors">
                                                                <Facebook size={16} />
                                                            </Link>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="relative bg-yellow-50/50 rounded-lg p-3 mt-2 border border-yellow-100">
                                                <Quote className="absolute top-2 left-2 w-4 h-4 text-yellow-600/20 rotate-180" />
                                                <p className="text-sm text-neutral-600 italic text-center px-4 py-1">
                                                    "{pres.quote}"
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                </div>
            </div>
        </PageLayout>
    );
}
