"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    Briefcase,
    CalendarCheck,
    FileText,
    ShieldCheck,
    LogOut,
    X
} from "lucide-react";
import { cn } from "@/components/common/Button";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

const SidebarItem = ({ icon: Icon, label, href, isActive, onClick }) => {
    return (
        <Link
            href={href}
            onClick={onClick}
            className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group relative",
                isActive
                    ? "bg-primary text-primary-foreground font-medium shadow-md"
                    : "text-muted-foreground hover:bg-secondary/10 hover:text-foreground"
            )}
        >
            <Icon className={cn("w-5 h-5", isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground")} />
            <span>{label}</span>
        </Link>
    );
};

export default function AdminSidebar({ isOpen, setIsOpen }) {
    const pathname = usePathname();
    const { logout } = useAuth();

    const links = [
        { icon: LayoutDashboard, label: "Overview", href: "/admin" },
        { icon: Users, label: "Members", href: "/admin/members" },
        { icon: Briefcase, label: "Businesses", href: "/admin/businesses" },
        { icon: CalendarCheck, label: "Events", href: "/admin/events" },
        { icon: FileText, label: "Content", href: "/admin/content" },
        { icon: ShieldCheck, label: "Manage Roles", href: "/admin/roles" },
    ];

    return (
        <>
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

            <motion.aside
                className={cn(
                    "fixed top-0 left-0 z-50 h-screen bg-zinc-900 border-r border-zinc-800 transition-all duration-300 ease-in-out lg:translate-x-0 w-64 text-zinc-100",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="flex flex-col h-full">
                    {/* Admin Header */}
                    <div className="h-16 flex items-center px-6 border-b border-zinc-800 bg-zinc-900">
                        <Link href="/admin" className="flex items-center gap-2 font-bold text-xl text-white">
                            <span className="text-primary">DEC</span>
                            <span>Admin</span>
                        </Link>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="ml-auto lg:hidden text-zinc-400 hover:text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Navigation */}
                    <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                        <div className="px-3 mb-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                            Management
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
                    <div className="p-4 border-t border-zinc-800 bg-zinc-900/50">
                        <div className="flex items-center gap-3 px-2 mb-4">
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs ring-2 ring-zinc-700">
                                AD
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-sm font-medium text-white truncate">Super Admin</p>
                                <p className="text-xs text-zinc-500 truncate">admin@dec.edu.bd</p>
                            </div>
                        </div>
                        <button
                            onClick={logout}
                            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors text-sm font-medium"
                        >
                            <LogOut className="w-5 h-5" />
                            <span>Sign Out</span>
                        </button>
                        <Link
                            href="/dashboard"
                            className="flex items-center justify-center text-xs text-zinc-500 hover:text-primary mt-4 transition-colors"
                        >
                            Switch to User View
                        </Link>
                    </div>
                </div>
            </motion.aside>
        </>
    );
}
