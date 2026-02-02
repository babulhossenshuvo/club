"use client";

import { motion } from "framer-motion";
import { Award, Star, Trophy, Zap, Target } from "lucide-react";
import Image from "next/image";

// Mock Data
const BADGES = [
    { id: 1, name: "Early Adopter", icon: Star, color: "text-amber-500", bg: "bg-amber-100", description: "Joined during the beta phase" },
    { id: 2, name: "Event Enthusiast", icon: Calendar, color: "text-blue-500", bg: "bg-blue-100", description: "Attended 5+ events" },
    { id: 3, name: "Idea Generator", icon: Zap, color: "text-purple-500", bg: "bg-purple-100", description: "Submitted 3+ startup ideas" },
    { id: 4, name: "Hackathon Winner", icon: Trophy, color: "text-yellow-500", bg: "bg-yellow-100", description: "Won 1st place in Startup Weekend" },
];

import { Calendar } from "lucide-react"; // Fix import

export default function AchievementsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold">My Achievements</h1>
                <p className="text-muted-foreground">Track your progress, earn badges, and climb the leaderboard.</p>
            </div>

            {/* Level Progress */}
            <div className="bg-gradient-to-r from-primary/80 to-primary-dark rounded-xl p-8 text-white relative overflow-hidden shadow-lg">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                    <div className="w-24 h-24 rounded-full border-4 border-white/30 flex items-center justify-center bg-white/10 backdrop-blur-sm">
                        <Trophy className="w-10 h-10 text-white" />
                    </div>

                    <div className="flex-1 w-full text-center md:text-left space-y-2">
                        <div className="flex justify-between items-end">
                            <h2 className="text-2xl font-bold">Level 7</h2>
                            <span className="font-medium opacity-90">1,250 / 1,500 XP</span>
                        </div>
                        <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full bg-white rounded-full w-[80%] shadow-glow" />
                        </div>
                        <p className="text-sm opacity-80">250 XP needed for Level 8 (Platinum Member)</p>
                    </div>
                </div>
            </div>

            {/* Badges Grid */}
            <h3 className="font-semibold text-xl pt-4">Earned Badges</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {BADGES.map((badge, i) => (
                    <motion.div
                        key={badge.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white dark:bg-zinc-900 border border-border/50 rounded-xl p-6 flex flex-col items-center text-center gap-3 hover:shadow-md transition-shadow group"
                    >
                        <div className={`w-16 h-16 rounded-full ${badge.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                            <badge.icon className={`w-8 h-8 ${badge.color}`} />
                        </div>
                        <div>
                            <h4 className="font-bold text-sm">{badge.name}</h4>
                            <p className="text-xs text-muted-foreground mt-1">{badge.description}</p>
                        </div>
                    </motion.div>
                ))}

                {/* Locked Badge */}
                <div className="bg-secondary/5 border border-border/50 border-dashed rounded-xl p-6 flex flex-col items-center text-center gap-3 opacity-60">
                    <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center">
                        <Target className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm text-muted-foreground">Community Leader</h4>
                        <p className="text-xs text-muted-foreground mt-1">Organize 1 event to unlock</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
