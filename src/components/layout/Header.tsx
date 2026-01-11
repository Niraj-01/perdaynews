"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { clsx } from "clsx";

const NAV_ITEMS = [
    { label: "Home", href: "/" },
    { label: "Local", href: "/category/local" },
    { label: "Politics", href: "/category/politics" },
    { label: "Business", href: "/category/business" },
    { label: "Sports", href: "/category/sports" },
    { label: "Entertainment", href: "/category/entertainment" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
];

export function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-brand-gray-light bg-white">
            <div className="container-custom h-16 flex items-center justify-between">
                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden p-2 -ml-2 text-black"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Logo */}
                <Link href="/" className="text-2xl font-serif font-bold tracking-tight">
                    Perday News
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-6">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-medium text-black hover:text-brand-gray-dark transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Search / Actions */}
                <div className="flex items-center gap-4">
                    <button className="p-2 text-black hover:text-brand-gray-dark transition-colors">
                        <Search size={20} />
                    </button>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden border-t border-brand-gray-light bg-white absolute w-full left-0 shadow-lg">
                    <nav className="flex flex-col p-4">
                        {NAV_ITEMS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="py-3 text-lg font-medium border-b border-brand-gray-light/50 last:border-0"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
}
