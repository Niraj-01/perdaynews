import Link from "next/link";

interface TrendingArticle {
    slug: string;
    headline: string;
}

interface TrendingListProps {
    articles: TrendingArticle[];
}

export function TrendingList({ articles }: TrendingListProps) {
    return (
        <div className="bg-neutral-50 p-6 border border-brand-gray-light">
            <h3 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-brand-red inline-block" />
                Trending Now
            </h3>
            <ol className="list-none space-y-6">
                {articles.map((article, index) => (
                    <li key={article.slug} className="relative pl-8">
                        <span className="absolute left-0 top-0 text-2xl font-bold text-brand-gray-light/80 leading-none">
                            {index + 1}
                        </span>
                        <Link
                            href={`/article/${article.slug}`}
                            className="block group"
                        >
                            <h4 className="text-lg font-serif font-medium leading-snug group-hover:text-brand-red transition-colors">
                                {article.headline}
                            </h4>
                        </Link>
                    </li>
                ))}
            </ol>
        </div>
    );
}
