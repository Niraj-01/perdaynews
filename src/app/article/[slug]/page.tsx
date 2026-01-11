import { ArticleBody } from "@/components/ui/ArticleBody";
import { NewsCard } from "@/components/ui/NewsCard";
import prisma from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from 'next';

interface PageProps {
    params: { slug: string };
}

// Revalidate every 60 seconds
export const revalidate = 60;

async function getArticle(slug: string) {
    try {
        const article = await prisma.article.findUnique({
            where: { slug: slug },
            include: {
                category: true,
                author: true,
            }
        });

        if (!article) return null;

        // In a real app, increment views here (server action or api call usually, but we can do it strictly if we accept the write on GET)
        // await prisma.article.update({ where: { id: article.id }, data: { views: { increment: 1 } } }); 
        // Commented out to avoid side-effects on basic render for now.

        const related = await prisma.article.findMany({
            where: {
                category: { name: article.category.name },
                id: { not: article.id },
                status: "PUBLISHED"
            },
            take: 3,
            include: { category: true, author: true }
        });

        return { article, related };
    } catch (error) {
        console.error("Error fetching article:", error);
        return null;
    }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const data = await getArticle(params.slug);
    if (!data?.article) return { title: "Article Not Found | Perday News" };

    return {
        title: `${data.article.headline} | Perday News`,
        description: data.article.excerpt,
        openGraph: {
            title: data.article.headline,
            description: data.article.excerpt,
            images: [data.article.featuredImage],
            type: 'article',
            authors: [data.article.author.name],
            publishedTime: data.article.publishedAt?.toISOString(),
        }
    };
}

export default async function ArticlePage({ params }: PageProps) {
    const data = await getArticle(params.slug);

    if (!data) {
        notFound();
    }

    const { article, related } = data;

    return (
        <div className="container-custom py-8 lg:py-16">
            <article className="mx-auto max-w-[680px]">
                {/* Header */}
                <header className="mb-8 text-center space-y-6">
                    <Link
                        href={`/category/${article.category.slug}`}
                        className="inline-block text-xs font-bold uppercase tracking-widest text-brand-red border border-brand-red px-2 py-1 hover:bg-brand-red hover:text-white transition-colors"
                    >
                        {article.category.name}
                    </Link>

                    <h1 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
                        {article.headline}
                    </h1>

                    {article.subheading && (
                        <p className="text-xl md:text-2xl text-brand-gray-dark font-serif italic leading-normal">
                            {article.subheading}
                        </p>
                    )}

                    <div className="flex items-center justify-center gap-4 text-sm font-medium border-y border-brand-gray-light py-4 text-brand-gray-dark">
                        <span className="text-black">{article.author.name}</span>
                        <span>•</span>
                        <time>
                            {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString("en-US", {
                                weekday: "long",
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            }) : "Draft"}
                        </time>
                        <span>•</span>
                        <span>5 min read</span>
                    </div>
                </header>

                {/* Featured Image */}
                <figure className="mb-12 relative aspect-[16/9] bg-neutral-100 -mx-4 md:mx-0">
                    <Image
                        src={article.featuredImage}
                        alt={article.imageCaption || article.headline}
                        fill
                        className="object-cover"
                        priority
                    />
                    {article.imageCaption && (
                        <figcaption className="absolute -bottom-8 left-0 text-xs text-brand-gray-dark w-full text-right p-2 italic">
                            {article.imageCaption}
                        </figcaption>
                    )}
                </figure>

                {/* Body */}
                <ArticleBody content={article.body} />

                {/* In-article Ad Placeholder */}
                <div className="my-12 py-8 border-y border-brand-gray-light bg-neutral-50 flex items-center justify-center">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-gray-medium">Advertisement</span>
                </div>

                {/* Author Bio */}
                {article.author.bio && (
                    <div className="mt-16 p-8 bg-neutral-50 border border-brand-gray-light">
                        <h4 className="font-bold font-serif text-lg mb-2">About the Author</h4>
                        <div className="flex gap-4 items-start">
                            {article.author.image && (
                                <div className="w-16 h-16 relative flex-shrink-0 bg-gray-200">
                                    <Image
                                        src={article.author.image}
                                        alt={article.author.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            )}
                            <div>
                                <p className="text-sm font-bold mb-1">{article.author.name}</p>
                                <p className="text-sm text-brand-gray-dark leading-relaxed">{article.author.bio}</p>
                            </div>
                        </div>
                    </div>
                )}
            </article>

            {/* Related Articles */}
            {related.length > 0 && (
                <div className="mt-16 pt-16 border-t border-brand-gray-light">
                    <h3 className="section-title mb-8">Related Stories</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {related.map(item => (
                            <NewsCard key={item.id} article={item} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
