"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const memories = [
    { id: 1, src: "/assets/GEW_2025/gew_1.jpg", alt: "Global Entrepreneurship Week 2025" },
    { id: 2, src: "/assets/486670610_1071599498343052_1888330629765212462_n.jpg", alt: "Club Meetup Moments" },
    { id: 3, src: "/assets/GEW_2025/gew_2.jpg", alt: "GEW Celebration" },
    { id: 4, src: "/assets/486959948_1071599525009716_7744494800565695251_n.jpg", alt: "Workshop Highlights" },
    { id: 5, src: "/assets/GEW_2025/gew_3.jpg", alt: "GEW Event Highlights" },
];

export function MemoryLane() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4">

                {/* Header Title */}
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-gray-900"
                    >
                        Explore The <span className="text-orange-500">Club Albums & Moments</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mt-6 text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed"
                    >
                        Join us on this virtual journey and explore how we bridge innovation, creativity, and entrepreneurship under one roof to develop the leaders of tomorrow.
                    </motion.p>
                </div>

                {/* Curved Panoramic Gallery */}
                <div className="relative w-full max-w-[1400px] mx-auto mb-20">
                    <div className="flex justify-center items-center h-[500px] perspective-[2000px] gap-3">
                        {memories.map((item, index) => {
                            const isCenter = index === 2;
                            const isMid = index === 1 || index === 3;
                            const isOuter = index === 0 || index === 4;

                            // Height: Center Tallest, Outer Shortest
                            const height = isCenter ? "h-[440px]" : isMid ? "h-[380px]" : "h-[320px]";

                            // Rotation: Left faces Right, Right faces Left (Concave Curve)
                            // Positive angle rotates Y axis clockwise (Looking from top)
                            // We want Left side to rotate inwards towards center? Or outwards?
                            // Let's emulate the 'concave screen' look:
                            // Left-most: RotateY(25deg) -> Right edge goes back? No, Right edge comes forward?
                            // Standard CSS: rotateY(90deg) hides it. rotateY(20deg) shows left side closer?
                            // Actually, let's just stick to the visual: Center Flat, Sides Angled.
                            const rotateY = index === 0 ? "20deg" : index === 1 ? "10deg" : index === 2 ? "0deg" : index === 3 ? "-10deg" : "-20deg";

                            const zIndex = isCenter ? 30 : isMid ? 20 : 10;

                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    style={{
                                        transform: `perspective(2000px) rotateY(${rotateY})`,
                                        zIndex: zIndex
                                    }}
                                    className={`relative flex-1 min-w-0 transition-all duration-500 hover:z-50 hover:scale-110 ease-out shadow-2xl overflow-hidden bg-gray-100 ${height}`}
                                >
                                    <div className="relative w-full h-full">
                                        <Image
                                            src={item.src}
                                            alt={item.alt}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 20vw"
                                        />
                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-40 hover:opacity-0 transition-opacity duration-300" />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Dark Banner CTA */}
                <div className="relative w-full max-w-7xl mx-auto rounded-[32px] overflow-hidden bg-[#0a0b1e] text-center px-6 py-20 shadow-2xl isolate">
                    {/* Abstract Doodles */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2 -z-10" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2 -z-10" />

                    <div className="relative z-10 space-y-8">
                        <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
                            Club Albums & Moments
                        </h3>
                        <p className="text-slate-400 font-medium tracking-[0.2em] text-sm uppercase">
                            Be A Part of Our Growing Team
                        </p>

                        <div className="pt-4">
                            <Link href="/gallery">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="bg-white text-[#0a0b1e] px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all shadow-xl shadow-white/5"
                                >
                                    Explore Full Gallery
                                </motion.button>
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
