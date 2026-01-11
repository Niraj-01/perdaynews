import Link from "next/link";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-neutral-100 border-t border-brand-gray-light mt-auto">
            <div className="container-custom py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {/* Column 1: Categories */}
                    <div>
                        <h3 className="text-lg font-serif font-bold mb-4">Sections</h3>
                        <ul className="space-y-2">
                            {[
                                "Local",
                                "Politics",
                                "Business",
                                "Sports",
                                "Entertainment",
                                "Opinion",
                            ].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={`/category/${item.toLowerCase()}`}
                                        className="text-brand-gray-dark hover:text-black hover:underline decoration-1 underline-offset-4 transition-colors text-sm"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2: Company */}
                    <div>
                        <h3 className="text-lg font-serif font-bold mb-4">Company</h3>
                        <ul className="space-y-2">
                            {["About Us", "Contact", "Careers", "Advertise"].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={`/${item.toLowerCase().replace(" ", "-")}`}
                                        className="text-brand-gray-dark hover:text-black hover:underline decoration-1 underline-offset-4 transition-colors text-sm"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Legal & Subscribe (Mock) */}
                    <div>
                        <h3 className="text-lg font-serif font-bold mb-4">Perday News</h3>
                        <p className="text-sm text-brand-gray-dark mb-4 leading-relaxed">
                            Delivering accurate, timely, and authoritative news coverage for the modern reader.
                        </p>
                        <div className="text-sm text-brand-gray-dark">
                            <Link href="/privacy" className="hover:underline mr-4">
                                Privacy Policy
                            </Link>
                            <Link href="/terms" className="hover:underline">
                                Terms of Service
                            </Link>
                        </div>
                        <div className="mt-8 text-xs text-brand-gray-dark">
                            &copy; {currentYear} Perday News. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
