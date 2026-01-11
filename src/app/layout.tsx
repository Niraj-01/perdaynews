import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { clsx } from "clsx";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BreakingNewsBanner } from "@/components/ui/BreakingNewsBanner";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Perday News",
    description: "A production-ready digital newspaper.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={clsx(inter.variable, playfair.variable, "antialiased")}>
            <body className="bg-white text-black min-h-screen flex flex-col font-sans">
                <BreakingNewsBanner initialNews={{ message: "Welcome to Perday News. This is a demo of the breaking news banner.", slug: "welcome" }} />
                <Header />
                <main className="flex-1 w-full">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
