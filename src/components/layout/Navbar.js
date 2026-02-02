"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const pathname = usePathname();

    const navLinks = [
        { name: "Home", href: "/" },
        {
            name: "About Us",
            href: "#",
            dropdown: [
                { name: "DEC at a Glance", href: "/about/at-a-glance" },
                { name: "Executive Committee", href: "/about/executive-committee" },
                { name: "Former Presidents", href: "/about/former-presidents" },
                { name: "Advising Panel", href: "/about/advisors" },
                { name: "Convener", href: "/about/convener" },
            ]
        },
        {
            name: "Members",
            href: "#",
            dropdown: [
                { name: "Club Members", href: "/members" },
            ]
        },
        { name: "Entrepreneurs", href: "/entrepreneurs" },
        { name: "Events", href: "/events" },
        { name: "Gallery", href: "/gallery" },
        { name: "Blog", href: "/blog" },
        { name: "Contact Us", href: "/contact" },
    ];

    return (
        <nav className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center group">
                    <div className="relative w-16 h-12 transition-transform group-hover:scale-105">
                        <Image
                            src="/assets/DSC.png"
                            alt="DSC Logo"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    {navLinks.map((link) => (
                        <div key={link.name} className="relative group">
                            {link.dropdown ? (
                                <button
                                    className="flex items-center gap-1 hover:text-primary transition-colors py-4"
                                    onMouseEnter={() => setActiveDropdown(link.name)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    {link.name}
                                    <ChevronDown className="w-4 h-4" />

                                    {/* Dropdown Menu */}
                                    <AnimatePresence>
                                        {activeDropdown === link.name && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 10 }}
                                                className="absolute top-full left-0 w-56 bg-white dark:bg-zinc-900 border border-border/50 rounded-xl shadow-xl overflow-hidden py-2"
                                            >
                                                {link.dropdown.map((item) => (
                                                    <Link
                                                        key={item.name}
                                                        href={item.href}
                                                        className="block px-4 py-2 hover:bg-secondary/5 hover:text-primary transition-colors"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </button>
                            ) : (
                                <Link
                                    href={link.href}
                                    className={`hover:text-primary transition-colors ${pathname === link.href ? "text-primary font-semibold" : ""}`}
                                >
                                    {link.name}
                                </Link>
                            )}
                        </div>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <a
                        href="https://forms.gle/CpuFHbPMCwXcUPAY8"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary-dark transition-colors shadow-glow"
                    >
                        Become a Member
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-muted-foreground hover:text-foreground"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="md:hidden border-t border-border/50 bg-background"
                >
                    <div className="flex flex-col p-4 space-y-4">
                        {navLinks.map((link) => (
                            <div key={link.name}>
                                {link.dropdown ? (
                                    <div className="space-y-2">
                                        <div className="font-medium text-foreground">{link.name}</div>
                                        <div className="pl-4 border-l-2 border-border/50 space-y-2">
                                            {link.dropdown.map((item) => (
                                                <Link
                                                    key={item.name}
                                                    href={item.href}
                                                    className="block text-sm text-muted-foreground hover:text-primary"
                                                    onClick={() => setIsOpen(false)}
                                                >
                                                    {item.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <Link
                                        href={link.href}
                                        className="block font-medium text-muted-foreground hover:text-primary"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                        <hr className="border-border/50" />
                        <a
                            href="https://forms.gle/CpuFHbPMCwXcUPAY8"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block font-medium text-primary hover:text-primary-dark"
                        >
                            Join Club
                        </a>
                    </div>
                </motion.div>
            )}
        </nav>
    );
}
