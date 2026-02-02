"use client";

import { Bell, Search, Menu } from "lucide-react";
import { Input } from "@/components/forms/Input";

export default function DashboardHeader({ onMenuClick }) {
    return (
        <header className="h-16 border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-30 px-4 lg:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 -ml-2 text-muted-foreground hover:text-foreground rounded-lg"
                >
                    <Menu className="w-5 h-5" />
                </button>

                <div className="max-w-md w-full hidden md:block relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search events, businesses, members..."
                        className="w-full h-9 pl-9 pr-4 rounded-full bg-secondary/5 border-none text-sm focus:ring-1 focus:ring-primary/50"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button className="relative p-2 text-muted-foreground hover:text-primary transition-colors hover:bg-secondary/5 rounded-full">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 border-2 border-background"></span>
                </button>
            </div>
        </header>
    );
}
