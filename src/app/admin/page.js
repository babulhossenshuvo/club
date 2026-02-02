"use client";

import {
    Users,
    Building2,
    Calendar,
    AlertCircle,
    TrendingUp,
    Activity
} from "lucide-react";

const InfoCard = ({ title, value, subtext, icon: Icon, trend }) => (
    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 p-6 flex flex-col justify-between hover:shadow-sm transition-shadow">
        <div className="flex justify-between items-start mb-4">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Icon className="w-5 h-5" />
            </div>
            {trend && (
                <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> {trend}
                </span>
            )}
        </div>
        <div>
            <h3 className="text-3xl font-bold tracking-tight">{value}</h3>
            <p className="text-sm font-medium text-muted-foreground mt-1">{title}</p>
        </div>
        {subtext && <p className="text-xs text-muted-foreground mt-4 pt-4 border-t border-border/50">{subtext}</p>}
    </div>
);

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Admin Overview</h1>
                <p className="text-muted-foreground">System health, pending approvals, and key metrics.</p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <InfoCard
                    title="Total Members"
                    value="1,245"
                    subtext="+120 new this month"
                    icon={Users}
                    trend="+12%"
                />
                <InfoCard
                    title="Active Businesses"
                    value="86"
                    subtext="4 pending approval"
                    icon={Building2}
                    trend="+5%"
                />
                <InfoCard
                    title="Upcoming Events"
                    value="12"
                    subtext="Next: Startup Weekend"
                    icon={Calendar}
                />
                <InfoCard
                    title="Pending Requests"
                    value="9"
                    subtext="Needs attention"
                    icon={AlertCircle}
                    trend="High"
                />
            </div>

            {/* Pending Approvals Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 overflow-hidden">
                    <div className="p-6 border-b border-border/50 flex justify-between items-center">
                        <h3 className="font-semibold flex items-center gap-2">
                            <Users className="w-4 h-4 text-primary" />
                            New Member Requests
                        </h3>
                        <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full font-medium">5 Pending</span>
                    </div>
                    <div className="p-0">
                        {[1, 2, 3, 4, 5].map((item) => (
                            <div key={item} className="flex items-center justify-between p-4 border-b border-border/50 last:border-0 hover:bg-secondary/5 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-muted-foreground text-xs font-bold">
                                        SD
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">Student Name {item}</p>
                                        <p className="text-xs text-muted-foreground">CSE • Batch 59</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="px-3 py-1.5 text-xs font-medium bg-green-100 text-green-700 hover:bg-green-200 rounded-md transition-colors">Approve</button>
                                    <button className="px-3 py-1.5 text-xs font-medium bg-red-50 text-red-600 hover:bg-red-100 rounded-md transition-colors">Decline</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 overflow-hidden">
                    <div className="p-6 border-b border-border/50 flex justify-between items-center">
                        <h3 className="font-semibold flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-primary" />
                            Business Verification
                        </h3>
                        <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full font-medium">4 Pending</span>
                    </div>
                    <div className="p-0">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="flex items-center justify-between p-4 border-b border-border/50 last:border-0 hover:bg-secondary/5 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 text-xs font-bold">
                                        BZ
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">Tech Startup {item}</p>
                                        <p className="text-xs text-muted-foreground">Submitted by John Doe</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="px-3 py-1.5 text-xs font-medium border border-input hover:bg-secondary/10 rounded-md transition-colors">View Details</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
