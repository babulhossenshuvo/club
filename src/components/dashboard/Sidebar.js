"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    User,
    Building2,
    Calendar,
    Award,
    Settings,
    LogOut,
    X,
    Menu
} from "lucide-react";
import { cn } from "@/components/common/Button";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

const SidebarItem = ({ icon: Icon, label, href, isActive, onClick, isCollapsed }) => {
    return (
        <Link
            href={href}
            onClick={onClick}
            className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative",
                isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:bg-secondary/5 hover:text-foreground"
            )}
        >
            <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
            {!isCollapsed && (
                <span className="whitespace-nowrap">{label}</span>
            )}
            {isActive && !isCollapsed && (
                <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
                />
            )}
        </Link>
    );
};

export default function DashboardSidebar({ isOpen, setIsOpen }) {
    const pathname = usePathname();
    const { logout } = useAuth();

    const links = [
        { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
        { icon: User, label: "My Profile", href: "/dashboard/profile" },
        { icon: Building2, label: "My Businesses", href: "/dashboard/businesses" },
        { icon: Calendar, label: "My Events", href: "/dashboard/events" },
        { icon: Award, label: "My Achievements", href: "/dashboard/achievements" },
        { icon: Settings, label: "Settings", href: "/dashboard/settings" },
    ];

    return (
        <>
            {/* Mobile Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar Container */}
            <motion.aside
                className={cn(
                    "fixed top-0 left-0 z-50 h-screen bg-background border-r border-border transition-all duration-300 ease-in-out lg:translate-x-0 w-64",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="h-16 flex items-center px-6 border-b border-border/50">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                            <span className="text-secondary">DEC</span>
                            <span className="w-2 h-2 rounded-full bg-primary"></span>
                        </Link>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="ml-auto lg:hidden text-muted-foreground hover:text-foreground"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Navigation */}
                    <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                        <div className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Menu
                        </div>
                        {links.map((link) => (
                            <SidebarItem
                                key={link.href}
                                icon={link.icon}
                                label={link.label}
                                href={link.href}
                                isActive={pathname === link.href}
                                onClick={() => setIsOpen(false)}
                            />
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="p-4 border-t border-border/50">
                        <button
                            onClick={logout}
                            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors text-sm font-medium"
                        >
                            <LogOut className="w-5 h-5" />
                            <span>Logout</span>
                        </button>

                        <div className="mt-4 px-3 py-3 bg-secondary/5 rounded-lg flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                                JD
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-sm font-medium truncate">John Doe</p>
                                <p className="text-xs text-muted-foreground truncate">Member</p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.aside>
        </>
    );
}
