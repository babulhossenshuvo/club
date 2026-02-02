"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Building2 } from "lucide-react";
import { Button } from "@/components/common/Button";
import { BusinessCard } from "@/components/cards/BusinessCard";

// Mock Data
const MOCK_BUSINESSES = [
    {
        id: 1,
        name: "TechStart Solutions",
        category: "Software Development",
        tagline: "Building the future of ed-tech in Bangladesh.",
        status: "Active",
        teamSize: 5,
        stage: "Revenue"
    },
    {
        id: 2,
        name: "GreenEarth Agro",
        category: "Agriculture",
        tagline: "Sustainable farming solutions for rural farmers.",
        status: "Pending",
        teamSize: 2,
        stage: "Idea"
    }
];

export default function MyBusinessesPage() {
    const [businesses, setBusinesses] = useState(MOCK_BUSINESSES);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">My Businesses</h1>
                    <p className="text-muted-foreground">Manage your startups, team members, and business profile.</p>
                </div>
                <Link href="/dashboard/businesses/new">
                    <Button className="bg-primary text-primary-foreground hover:bg-primary-dark">
                        <Plus className="w-4 h-4 mr-2" />
                        Register New Business
                    </Button>
                </Link>
            </div>

            {businesses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {businesses.map((biz) => (
                        <BusinessCard
                            key={biz.id}
                            business={biz}
                            onEdit={() => alert(`Edit ${biz.name}`)}
                        />
                    ))}

                    {/* Add New Card Placeholder */}
                    <Link
                        href="/dashboard/businesses/new"
                        className="border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center p-6 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all min-h-[300px] gap-4 group"
                    >
                        <div className="w-16 h-16 rounded-full bg-secondary/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                            <Building2 className="w-8 h-8 group-hover:text-primary" />
                        </div>
                        <p className="font-medium">Register Another Business</p>
                    </Link>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 rounded-xl border border-dashed border-border bg-secondary/5">
                    <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center">
                        <Building2 className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold">No Businesses Found</h3>
                        <p className="text-muted-foreground max-w-sm">You haven&apos;t registered any startups yet. Turn your idea into reality today!</p>
                    </div>
                    <Link href="/dashboard/businesses/new">
                        <Button>Register Your First Business</Button>
                    </Link>
                </div>
            )}
        </div>
    );
}
