"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { Mail, Phone, MapPin, Send, Facebook, Linkedin, Youtube, ExternalLink, ArrowRight, User, MessageSquare } from "lucide-react";
import { Button } from "@/components/common/Button";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactPage() {
    return (
        <PageLayout>
            <div className="bg-slate-50 min-h-screen font-sans">

                {/* 1. Hero Section */}
                <div className="relative h-[50vh] min-h-[450px] w-full overflow-hidden flex items-center justify-center">
                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/assets/faculty-banner.jpg"
                            alt="Contact Hero"
                            fill
                            className="object-cover"
                            priority
                        />
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-50" />
                    </div>

                    {/* Hero Content */}
                    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto -mt-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 drop-shadow-2xl tracking-tight leading-tight">
                                Get in Touch & <br />
                                <span
                                    className="text-transparent bg-clip-text bg-cover bg-center bg-no-repeat font-extrabold"
                                    style={{ backgroundImage: "url('/assets/faculty-banner.jpg')", WebkitBackgroundClip: "text" }}
                                >
                                    Start a Conversation
                                </span>
                            </h1>
                            <p className="text-slate-200 text-lg font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                                We are here to help you turn your ideas into reality. Reach out to us anytime.
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* 2. Main Content Section */}
                <div className="container mx-auto px-4 relative z-20 -mt-24 pb-20">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">

                        {/* Left Column: Contact Details (40% width) */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="w-full lg:w-[40%] space-y-6"
                        >
                            <InfoCard
                                icon={<MapPin className="w-6 h-6 text-emerald-600" />}
                                bgClass="bg-emerald-50"
                                title="Visit Our Hub"
                                description="Daffodil Smart City, Ashulia, Dhaka, Bangladesh."
                                highlight=""
                            />
                            <InfoCard
                                icon={<Mail className="w-6 h-6 text-blue-600" />}
                                bgClass="bg-blue-50"
                                title="Email Us"
                                description="For official inquiries & partnerships"
                                highlight="diudec@diu.edu.bd"
                                href="mailto:diudec@diu.edu.bd"
                            />
                            <InfoCard
                                icon={<Phone className="w-6 h-6 text-orange-600" />}
                                bgClass="bg-orange-50"
                                title="Call Us"
                                description="Sunday-Thursday, 9am - 6pm"
                                highlight="+8801767-937890"
                                href="tel:+8801767937890"
                                delay={0.3}
                            />

                            {/* Social Connect */}
                            <div className="pt-6">
                                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-5 ml-1">Connect With Us</h3>
                                <div className="flex gap-4">
                                    <SocialLink href="https://www.facebook.com/daffodilentrepreneursclub/" icon={<Facebook className="w-5 h-5" />} color="bg-[#1877F2]" />
                                    <SocialLink href="https://www.linkedin.com/company/daffodil-entrepreneurs-club/" icon={<Linkedin className="w-5 h-5" />} color="bg-[#0A66C2]" />
                                    <SocialLink href="https://www.youtube.com/@DaffodilEntrepreneursClub" icon={<Youtube className="w-5 h-5" />} color="bg-[#FF0000]" />
                                </div>
                            </div>
                        </motion.div>

                        {/* Right Column: Contact Form (60% width) */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="w-full lg:w-[60%]"
                        >
                            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#ffc107]/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>

                                <div className="mb-8">
                                    <h2 className="text-3xl font-bold text-slate-900 mb-2">Send a Message</h2>
                                    <p className="text-slate-500">Fill out the form below and we'll get back to you shortly.</p>
                                </div>

                                <form className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                                            <div className="relative">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                                <input
                                                    type="text"
                                                    placeholder="John Doe"
                                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ffc107]/50 focus:border-[#ffc107] transition-all font-medium text-slate-900"
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                                            <div className="relative">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                                <input
                                                    type="email"
                                                    placeholder="you@example.com"
                                                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ffc107]/50 focus:border-[#ffc107] transition-all font-medium text-slate-900"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
                                        <div className="relative">
                                            <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                            <input
                                                type="text"
                                                placeholder="Partnership / Inquiry / Idea"
                                                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ffc107]/50 focus:border-[#ffc107] transition-all font-medium text-slate-900"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 ml-1">Your Message</label>
                                        <textarea
                                            rows={4}
                                            placeholder="Write your message simply..."
                                            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ffc107]/50 focus:border-[#ffc107] transition-all font-medium text-slate-900 resize-none"
                                        ></textarea>
                                    </div>

                                    <div className="pt-2">
                                        <Button className="w-full py-4 text-lg font-bold shadow-xl shadow-[#ffc107]/20 hover:shadow-[#ffc107]/40 bg-slate-900 text-[#ffc107] hover:bg-slate-800 transition-all rounded-xl">
                                            Send Message <Send className="w-5 h-5 ml-2" />
                                        </Button>
                                    </div>

                                    <div className="text-center">
                                        <p className="text-xs text-slate-400 font-medium">
                                            Prefer Google Forms? <a href="https://forms.gle/placeholderUrl" target="_blank" className="text-[#ffc107] hover:underline font-bold">Open Official Form</a>
                                        </p>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}

function InfoCard({ icon, bgClass, title, description, highlight, href, delay = 0 }) {
    const CardContent = (
        <div className="flex items-start gap-5 p-1">
            <div className={`w-14 h-14 ${bgClass} rounded-2xl flex items-center justify-center shrink-0 shadow-sm`}>
                {icon}
            </div>
            <div>
                <h3 className="font-bold text-slate-900 text-lg mb-1">{title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{description}</p>
                {highlight && <p className="font-bold text-slate-800 text-lg mt-1">{highlight}</p>}
            </div>
        </div>
    );

    const containerClass = "block p-5 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-[#ffc107]/30 transition-all duration-300 group";

    if (href) {
        return (
            <motion.a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                className={containerClass}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay }}
            >
                {CardContent}
            </motion.a>
        );
    }

    return (
        <motion.div
            className={containerClass}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay }}
        >
            {CardContent}
        </motion.div>
    );
}

function SocialLink({ href, icon, color }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-12 h-12 flex items-center justify-center rounded-full text-white shadow-lg hover:shadow-xl hover:-translate-y-1 hover:scale-110 transition-all duration-300 ${color}`}
        >
            {icon}
        </a>
    );
}
