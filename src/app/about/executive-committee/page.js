"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { committeeData } from "./data";
import { motion } from "framer-motion";
import { Shield, Users } from "lucide-react";
import Image from "next/image";

export default function CommitteePage() {
    // Filter ONLY Executive Committee members (everyone in the list except those with "Member" position)
    const executiveMembers = committeeData.filter(member =>
        member.Position !== "Member" &&
        member.Position !== "Executive member"
    );

    // Sort: President first, then VPs, then others
    const sortedMembers = [...executiveMembers].sort((a, b) => {
        if (a.Position === "President") return -1;
        if (b.Position === "President") return 1;
        if (a.Position === "Vice President" && b.Position !== "Vice President") return -1;
        if (b.Position === "Vice President" && a.Position !== "Vice President") return 1;
        return 0;
    });

    return (
        <PageLayout>
            <div className="bg-slate-50 min-h-screen py-16">
                <div className="container mx-auto px-4">

                    {/* Header */}
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-block bg-white p-3 rounded-full shadow-md mb-6"
                        >
                            <Shield className="w-10 h-10 text-primary" />
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-bold text-slate-800 mb-6 tracking-tight"
                        >
                            Executive Committee <span className="text-primary block mt-2 text-3xl md:text-5xl">2025-2026</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-lg text-slate-600 leading-relaxed"
                        >
                            Meet the visionary leadership team steering the Daffodil Entrepreneurs' Club towards excellence.
                        </motion.p>
                    </div>

                    {/* Leadership Hierarchy Section */}
                    <div className="mb-24">
                        {/* Top 3 Leaders (President & VPs) in one row */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16 px-4">
                            {/* President - Center or First? Let's keep logic but adjust grid */}
                            {sortedMembers.filter(m => m.Position === "President").map((member) => (
                                <div key="pres-container" className="order-1 md:order-2">
                                    <LeadershipCard member={member} isTop={true} />
                                </div>
                            ))}

                            {/* Vice Presidents - Sides */}
                            {sortedMembers.filter(m => m.Position === "Vice President").map((member, index) => (
                                <div key={`vp-container-${index}`} className={index === 0 ? "order-2 md:order-1" : "order-3"}>
                                    <LeadershipCard member={member} />
                                </div>
                            ))}
                        </div>

                        <div className="text-center mb-16">
                            <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent w-3/4 mx-auto mb-10"></div>
                            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-widest">Executive Officers</h2>
                        </div>
                    </div>

                    {/* Other Executive Officers Grid */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                    >
                        {sortedMembers
                            .filter(m => m.Position !== "President" && m.Position !== "Vice President")
                            .map((member, index) => (
                                <MemberCard key={index} member={member} index={index} />
                            ))}
                    </motion.div>

                    {/* Stats Footer */}
                    <div className="mt-24 text-center border-t border-slate-200 pt-10">
                        <p className="text-slate-500 font-medium">
                            Total Executive Committee Members: <span className="text-primary font-bold">{sortedMembers.length}</span>
                        </p>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}

// Utility Component for Leadership Cards
function LeadershipCard({ member, isTop = false }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full h-full"
        >
            <div className={`
                bg-white rounded-[2.5rem] p-1.5 transition-all duration-500 relative overflow-hidden group h-full
                ${isTop ? "shadow-[0_15px_40px_rgba(249,115,22,0.12)] border-2 border-primary/20" : "shadow-lg border border-slate-100 hover:border-primary/20"}
            `}>
                <div className="p-6">
                    {/* Profile Image */}
                    <div className={`relative ${isTop ? "w-44 h-44" : "w-36 h-36"} mx-auto mb-6`}>
                        <div className={`absolute -inset-3 rounded-full bg-gradient-to-tr ${isTop ? "from-primary via-orange-400 to-yellow-300" : "from-slate-100 to-slate-50 group-hover:from-primary/20 group-hover:to-orange-100"} blur-xl opacity-20 group-hover:opacity-50 transition-opacity duration-700`}></div>

                        <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-xl bg-slate-50">
                            {member.Image ? (
                                <Image
                                    src={member.Image}
                                    alt={member.Name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-200 text-4xl font-black">
                                    {member.Name.charAt(0)}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="text-center">
                        <div className="inline-block px-3 py-1 rounded-full bg-primary/5 text-primary text-[8px] font-black uppercase tracking-[0.2em] mb-3">
                            {isTop ? "President" : "Vice President"}
                        </div>

                        <h3 className={`${isTop ? "text-xl" : "text-lg"} font-black text-slate-900 mb-1 tracking-tight leading-tight`}>
                            {member.Name}
                        </h3>
                        <p className={`text-xs font-bold tracking-widest uppercase ${isTop ? "text-primary" : "text-slate-500"}`}>
                            {member.Position}
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

// Utility Component for Standard Executive Cards
function MemberCard({ member, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="h-full"
        >
            <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-500 group h-full text-center">
                <div className="relative w-24 h-24 mx-auto mb-6">
                    <div className="absolute -inset-2 rounded-full bg-slate-100 group-hover:bg-primary/10 transition-colors"></div>
                    <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-md bg-slate-50">
                        {member.Image ? (
                            <Image
                                src={member.Image}
                                alt={member.Name}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-300 font-black text-xl">
                                {member.Name.charAt(0)}
                            </div>
                        )}
                    </div>
                </div>

                <h3 className="font-bold text-slate-900 leading-snug group-hover:text-primary transition-colors mb-1">
                    {member.Name}
                </h3>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    {member.Position}
                </p>
            </div>
        </motion.div>
    );
}
