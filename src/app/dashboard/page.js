"use client";

import { motion } from "framer-motion";
import {
    Trophy,
    Users,
    Calendar,
    Briefcase,
    TrendingUp,
    ArrowRight
} from "lucide-react";
import Link from "next/link";

const StatsCard = ({ title, value, label, icon: Icon, color }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-border/50 shadow-sm hover:shadow-md transition-shadow"
    >
        <div className="flex items-start justify-between">
            <div>
                <p className="text-sm font-medium text-muted-foreground">{title}</p>
                <h3 className="text-2xl font-bold mt-2">{value}</h3>
                <p className="text-xs text-muted-foreground mt-1">{label}</p>
            </div>
            <div className={`p-3 rounded-lg ${color} bg-opacity-10 dark:bg-opacity-20`}>
                <Icon className={`w-5 h-5 ${color.replace('bg-', 'text-')}`} />
            </div>
        </div>
    </motion.div>
);

const ActivityItem = ({ icon: Icon, title, time, type }) => (
    <div className="flex items-start gap-4 p-4 hover:bg-secondary/5 rounded-lg transition-colors">
        <div className="p-2 rounded-full bg-secondary/10 text-primary mt-1">
            <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1">
            <p className="text-sm font-medium">{title}</p>
            <p className="text-xs text-muted-foreground mt-1">{time}</p>
        </div>
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-secondary/10 text-muted-foreground">
            {type}
        </span>
    </div>
);

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">Welcome back, John! 👋</h1>
                    <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your startups and club activities.</p>
                </div>
                <Link
                    href="/dashboard/events"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary-dark transition-colors text-sm shadow-glow"
                >
                    <Calendar className="w-4 h-4" />
                    Browse Events
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatsCard
                    title="Total Points"
                    value="1,250"
                    label="+150 this month"
                    icon={Trophy}
                    color="bg-primary"
                />
                <StatsCard
                    title="Current Rank"
                    value="Gold"
                    label="Top 15% of members"
                    icon={TrendingUp}
                    color="bg-purple-500"
                />
                <StatsCard
                    title="Events Attended"
                    value="12"
                    label="2 upcoming registered"
                    icon={Calendar}
                    color="bg-blue-500"
                />
                <StatsCard
                    title="Businesses"
                    value="1"
                    label="TechStart Solutions"
                    icon={Briefcase}
                    color="bg-green-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2">
                    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 overflow-hidden">
                        <div className="p-6 border-b border-border/50 flex items-center justify-between">
                            <h3 className="font-semibold">Recent Activity</h3>
                            <button className="text-sm text-primary hover:underline">View All</button>
                        </div>
                        <div className="p-2">
                            <ActivityItem
                                icon={Calendar}
                                title="Registered for 'Startup Weekend 2024'"
                                time="2 hours ago"
                                type="Event"
                            />
                            <ActivityItem
                                icon={Trophy}
                                title="Earned 'Early Adopter' Badge"
                                time="Yesterday"
                                type="Achievement"
                            />
                            <ActivityItem
                                icon={Briefcase}
                                title="Updated business profile for 'TechStart'"
                                time="2 days ago"
                                type="Business"
                            />
                            <ActivityItem
                                icon={Users}
                                title="Joined 'Marketing Committee'"
                                time="3 days ago"
                                type="Community"
                            />
                        </div>
                    </div>
                </div>

                {/* Upcoming Events */}
                <div className="lg:col-span-1">
                    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 overflow-hidden h-full">
                        <div className="p-6 border-b border-border/50">
                            <h3 className="font-semibold">Upcoming Events</h3>
                        </div>
                        <div className="p-6 space-y-6">
                            {[
                                { title: "Startup Weekend", date: "Feb 15, 10:00 AM", tag: "Workshop" },
                                { title: "Founder's Talk", date: "Feb 20, 3:00 PM", tag: "Seminar" }
                            ].map((event, i) => (
                                <div key={i} className="flex gap-4 group cursor-pointer">
                                    <div className="flex flex-col items-center justify-center w-12 h-12 bg-secondary/5 rounded-lg border border-border/50 group-hover:border-primary/50 transition-colors">
                                        <span className="text-xs font-bold text-primary">{event.date.split(' ')[0]}</span>
                                        <span className="text-lg font-bold text-foreground">{event.date.split(' ')[1].replace(',', '')}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-medium group-hover:text-primary transition-colors">{event.title}</h4>
                                        <p className="text-xs text-muted-foreground">{event.date.split(',')[1]}</p>
                                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary/10 text-muted-foreground mt-1 inline-block">
                                            {event.tag}
                                        </span>
                                    </div>
                                </div>
                            ))}

                            <Link
                                href="/dashboard/events"
                                className="w-full flex items-center justify-center gap-2 py-2 text-sm text-muted-foreground hover:text-primary transition-colors border-t border-border/50 pt-4"
                            >
                                View Calendar <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
