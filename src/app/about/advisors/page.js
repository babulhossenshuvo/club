"use client";

import { PageLayout } from "@/components/layout/PageLayout";

export default function AdvisorsPage() {
    const advisors = [
        { name: "Md. Kamruzzaman", role: "Advisor", date: "2025-2026", title: "Associate Professor", dept: "Department of Innovation & Entrepreneurship" },
        { name: "H. A. M. Ekram", role: "Convener", date: "2025-2026", title: "Assistant Professor", dept: "Department of Business Administration" },
    ];

    return (
        <PageLayout>
            <div className="container mx-auto px-4 py-12">
                <h1 className="text-4xl font-bold text-secondary mb-8 text-center">Advising Panel</h1>

                <div className="text-center max-w-2xl mx-auto mb-12">
                    <p className="text-muted-foreground">Guided by distinguished faculty members who provide mentorship and strategic direction.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
                    {advisors.map((advisor, i) => (
                        <div key={i} className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-secondary/10 shadow-lg text-center hover:-translate-y-1 transition-transform">
                            <div className="w-40 h-40 rounded-full bg-secondary/5 mx-auto mb-6 border-4 border-white dark:border-zinc-800 shadow-md flex items-center justify-center">
                                <span className="text-4xl font-bold text-secondary">{advisor.name.charAt(0)}</span>
                            </div>
                            <h3 className="font-bold text-2xl text-secondary mb-1">{advisor.name}</h3>
                            <p className="text-primary font-bold uppercase tracking-wider text-sm mb-4">{advisor.role}</p>

                            <div className="space-y-1 text-sm text-neutral-600">
                                <p>{advisor.title}</p>
                                <p>{advisor.dept}</p>
                                <p className="font-semibold text-secondary pt-2">{advisor.date}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </PageLayout>
    );
}
