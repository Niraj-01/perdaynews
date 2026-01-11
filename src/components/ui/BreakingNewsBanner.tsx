"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { clsx } from "clsx";

interface BreakingNewsProps {
    initialNews?: {
        message: string;
        slug?: string;
    } | null;
}

export function BreakingNewsBanner({ initialNews }: BreakingNewsProps) {
    const [isVisible, setIsVisible] = useState(true);
    const [news, setNews] = useState(initialNews);

    // In a real app, we might check localStorage here to see if user dismissed it
    useEffect(() => {
        const dismissed = localStorage.getItem("breaking-news-dismissed");
        if (dismissed && initialNews) {
            // logic to check if it's the same news ID could go here
            // For now, always show if passed, unless explicitly dismissed in session
            // actually, let's keep it simple: if user clicks close, hide it.
        }
    }, [initialNews]);

    const handleDismiss = () => {
        setIsVisible(false);
        localStorage.setItem("breaking-news-dismissed", "true");
    };

    if (!news || !isVisible) return null;

    return (
        <div className="bg-brand-red text-white w-full z-50 animate-in slide-in-from-top duration-300">
            <div className="container-custom py-2 flex items-center justify-between">
                <div className="flex items-center gap-3 text-sm font-medium">
                    <span className="uppercase font-bold tracking-wider bg-white/20 px-2 py-0.5 text-xs rounded-none">
                        Breaking
                    </span>
                    <p>
                        {news.message}
                        {news.slug && (
                            <Link
                                href={`/article/${news.slug}`}
                                className="ml-2 underline underline-offset-4 hover:text-white/80"
                            >
                                Read More &rarr;
                            </Link>
                        )}
                    </p>
                </div>
                <button
                    onClick={handleDismiss}
                    className="p-1 hover:bg-white/20 transition-colors"
                    aria-label="Dismiss breaking news"
                >
                    <X size={16} />
                </button>
            </div>
        </div>
    );
}
