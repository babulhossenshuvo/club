"use client";

import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { EventCard } from "@/components/cards/EventCard";
import { Input } from "@/components/forms/Input";

// Mock Data
const MOCK_EVENTS = [
    {
        id: 1,
        title: "Startup Weekend 2024",
        description: "A 54-hour event where developers, designers, and non-technical people come together to pitch an idea and launch a startup.",
        date: "Feb 15, 2024",
        time: "10:00 AM - 8:00 PM",
        location: "DIU Auditorium",
        type: "Workshop",
        status: "Open"
    },
    {
        id: 2,
        title: "Founder's Talk: Scaling Up",
        description: "Join us for an exclusive session with the CEO of Pathao as he shares his journey of scaling a startup in Bangladesh.",
        date: "Feb 20, 2024",
        time: "3:00 PM - 5:00 PM",
        location: "Seminar Hall 2",
        type: "Seminar",
        status: "Open"
    },
    {
        id: 3,
        title: "Intro to funding",
        description: "Learn the basics of VC funding and angel investment.",
        date: "Feb 25, 2024",
        time: "11:00 AM - 1:00 PM",
        location: "Online (Zoom)",
        type: "Webinar",
        status: "Closed"
    }
];

export default function EventsPage() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const filteredEvents = MOCK_EVENTS.filter(event => {
        const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === "All" || event.type === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">Upcoming Events</h1>
                    <p className="text-muted-foreground">Discover workshops, seminars, and networking opportunities.</p>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 p-4 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search events..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full h-10 pl-9 pr-4 rounded-lg bg-secondary/5 border border-input text-sm focus:ring-1 focus:ring-primary/50 outline-none"
                    />
                </div>
                <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                    {["All", "Workshop", "Seminar", "Webinar", "Competition"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setFilter(tab)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filter === tab
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-secondary/5 text-muted-foreground hover:bg-secondary/10"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map(event => (
                    <EventCard
                        key={event.id}
                        event={event}
                        onAction={() => alert(`Clicked ${event.title}`)}
                    />
                ))}
            </div>

            {filteredEvents.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                    <p>No events found matching your criteria.</p>
                </div>
            )}
        </div>
    );
}
