"use client";

import { Calendar, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/common/Button";
import Image from "next/image";

export function EventCard({ event, actionLabel = "View Details", onAction }) {
    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
            <div className="relative h-48 w-full bg-secondary/10">
                {/* Placeholder for now if no image */}
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/50">
                    <Calendar className="w-12 h-12" />
                </div>
            </div>

            <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-4 mb-2">
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-primary/10 text-primary">
                        {event.type}
                    </span>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${event.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                        {event.status === 'Open' ? 'Registration Open' : 'Closed'}
                    </span>
                </div>

                <h3 className="text-lg font-bold mb-2 line-clamp-1 group-hover:text-primary transition-colors">
                    {event.title}
                </h3>

                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
                    {event.description}
                </p>

                <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{event.location}</span>
                    </div>
                </div>

                <Button
                    onClick={onAction}
                    className="w-full mt-auto"
                    variant={event.status === 'Open' ? 'primary' : 'outline'}
                    disabled={event.status !== 'Open'}
                >
                    {actionLabel}
                </Button>
            </div>
        </div>
    );
}
