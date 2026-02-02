"use client";

import Image from "next/image";
import { Building2, Users, TrendingUp, MoreVertical, Edit, ExternalLink } from "lucide-react";
import { Button } from "@/components/common/Button";
import Link from "next/link";

export function BusinessCard({ business, onEdit }) {
    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
            {/* Cover Image Area */}
            <div className="h-32 bg-secondary/10 relative">
                {/* Logo Overlay */}
                <div className="absolute -bottom-6 left-6 w-16 h-16 rounded-xl border-4 border-background bg-white shadow-sm flex items-center justify-center overflow-hidden">
                    <div className="text-2xl font-bold text-primary">
                        {business.name.charAt(0)}
                    </div>
                </div>

                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${business.status === 'Active'
                            ? 'bg-green-100 text-green-700 border-green-200'
                            : 'bg-yellow-100 text-yellow-700 border-yellow-200'
                        }`}>
                        {business.status}
                    </span>
                </div>
            </div>

            <div className="pt-8 p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="font-bold text-lg">{business.name}</h3>
                        <p className="text-sm text-muted-foreground">{business.category}</p>
                    </div>
                    <button className="text-muted-foreground hover:text-foreground">
                        <MoreVertical className="w-4 h-4" />
                    </button>
                </div>

                <p className="text-sm text-muted-foreground line-clamp-2 mb-6 flex-1">
                    {business.tagline}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 py-4 border-t border-border/50 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-4 h-4" />
                        <span>{business.teamSize} Member{business.teamSize > 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <TrendingUp className="w-4 h-4" />
                        <span>{business.stage}</span>
                    </div>
                </div>

                <div className="flex gap-2 mt-auto">
                    <Link href={`/dashboard/businesses/${business.id}`} className="flex-1">
                        <Button variant="outline" className="w-full h-9 px-2 text-xs">
                            View Details
                        </Button>
                    </Link>
                    <Button onClick={onEdit} variant="ghost" className="h-9 w-9 p-0 bg-secondary/5">
                        <Edit className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
