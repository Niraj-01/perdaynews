import Link from "next/link";
import Image from "next/image";

interface FeaturedStoryProps {
    article: {
        slug: string;
        headline: string;
        excerpt: string;
        category: { name: string };
        featuredImage: string;
    };
}

export function FeaturedStory({ article }: FeaturedStoryProps) {
    return (
        <section className="relative w-full border-b border-brand-gray-light mb-8 lg:mb-12">
            <div className="grid lg:grid-cols-12 gap-0 lg:gap-8 min-h-[400px] lg:min-h-[500px]">
                {/* Image Side - Dominant */}
                <div className="lg:col-span-8 relative aspect-video lg:aspect-auto h-full min-h-[300px] bg-neutral-100">
                    <Image
                        src={article.featuredImage}
                        alt={article.headline}
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 1024px) 100vw, 70vw"
                    />
                    {/* Mobile Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent lg:hidden" />

                    {/* Mobile Text (Overlay) */}
                    <div className="absolute bottom-0 left-0 p-6 lg:hidden text-white">
                        <span className="text-xs font-bold uppercase tracking-wider bg-brand-red px-2 py-1 mb-3 inline-block">
                            {article.category.name}
                        </span>
                        <h2 className="text-2xl font-serif font-bold leading-tight mb-2">
                            <Link href={`/article/${article.slug}`}>
                                {article.headline}
                            </Link>
                        </h2>
                    </div>
                </div>

                {/* Text Side - Desktop Only Styling */}
                <div className="hidden lg:flex lg:col-span-4 flex-col justify-center py-8 lg:pr-4">
                    <div className="mb-4">
                        <span className="text-xs font-bold uppercase tracking-wider text-brand-red border border-brand-red px-2 py-1">
                            {article.category.name}
                        </span>
                    </div>

                    <h2 className="text-3xl xl:text-4xl font-serif font-bold leading-tight mb-4">
                        <Link href={`/article/${article.slug}`} className="hover:text-brand-gray-dark transition-colors">
                            {article.headline}
                        </Link>
                    </h2>

                    <p className="text-brand-gray-dark text-lg leading-relaxed mb-6">
                        {article.excerpt}
                    </p>

                    <Link
                        href={`/article/${article.slug}`}
                        className="inline-block text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:border-brand-red hover:text-brand-red transition-all w-max"
                    >
                        Read Full Story
                    </Link>
                </div>
            </div>
        </section>
    );
}
