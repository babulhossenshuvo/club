"use client";

import { PageLayout } from "@/components/layout/PageLayout";
import { ArrowRight } from "lucide-react";

export default function BlogPage() {
    return (
        <PageLayout>
            <div className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-secondary mb-4">Blog & Case Studies</h1>
                    <p className="text-muted-foreground">Insights, success stories, and updates from the startup world.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white rounded-xl overflow-hidden border border-border/50 shadow-sm hover:shadow-md transition-shadow">
                            <div className="h-48 bg-neutral-200 w-full"></div>
                            <div className="p-6">
                                <span className="text-xs font-bold text-primary uppercase tracking-wider">Case Study</span>
                                <h3 className="text-xl font-bold mt-2 mb-3">How Startup X Scaled from Campus to National Level</h3>
                                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                                    A deep dive into the journey of one of our promising student startups...
                                </p>
                                <a href="#" className="text-sm font-semibold text-secondary flex items-center gap-1 hover:gap-2 transition-all">
                                    Read Full Story <ArrowRight className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </PageLayout>
    );
}
