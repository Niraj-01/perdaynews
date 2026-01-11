import Link from "next/link";
import Image from "next/image";

interface NewsCardProps {
    article: {
        slug: string;
        headline: string;
        excerpt: string;
        category: { name: string; slug: string };
        author: { name: string };
        featuredImage: string;
        publishedAt: Date | string | null;
    };
}

export function NewsCard({ article }: NewsCardProps) {
    return (
        <div className="group flex flex-col h-full border border-transparent hover:border-brand-gray-light transition-colors duration-200 p-2 -m-2">
            <Link href={`/article/${article.slug}`} className="block mb-4 overflow-hidden">
                <div className="relative aspect-video w-full bg-neutral-100">
                    <Image
                        src={article.featuredImage}
                        alt={article.headline}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>
            </Link>

            <div className="flex flex-col flex-1">
                <div className="mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
                        {article.category.name}
                    </span>
                </div>

                <Link href={`/article/${article.slug}`} className="block group-hover:text-brand-gray-dark transition-colors">
                    <h3 className="text-xl font-serif font-bold leading-tight mb-2 line-clamp-3">
                        {article.headline}
                    </h3>
                </Link>

                <p className="text-brand-gray-dark text-sm leading-relaxed line-clamp-2 mb-4">
                    {article.excerpt}
                </p>

                <div className="mt-auto pt-2 text-xs text-brand-gray-dark border-t border-brand-gray-light/50 flex items-center gap-2">
                    <span className="font-semibold text-black">{article.author.name}</span>
                    <span>•</span>
                    <time dateTime={article.publishedAt ? new Date(article.publishedAt).toISOString() : ""}>
                        {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                        }) : "Draft"}
                    </time>
                </div>
            </div>
        </div>
    );
}
