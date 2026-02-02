"use client";

import { useState } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import DashboardHeader from "@/components/dashboard/Header";
import { AdminProvider } from "@/context/AdminContext";

export default function AdminLayout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <AdminProvider>
            <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
                <AdminSidebar
                    isOpen={isSidebarOpen}
                    setIsOpen={setIsSidebarOpen}
                />

                <div className="lg:pl-64 flex flex-col min-h-screen transition-all duration-300">
                    <DashboardHeader
                        onMenuClick={() => setIsSidebarOpen(true)}
                    />

                    <main className="flex-1 p-4 lg:p-8">
                        <div className="max-w-screen-2xl mx-auto space-y-8">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </AdminProvider>
    );
}
