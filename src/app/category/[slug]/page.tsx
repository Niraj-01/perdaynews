
import { NewsCard } from "@/components/ui/NewsCard";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";

interface PageProps {
    params: { slug: string };
    searchParams: { page?: string };
}

// Revalidate every 60 seconds
export const revalidate = 60;

const ITEMS_PER_PAGE = 20;

async function getCategoryData(slug: string, page: number) {
    try {
        // 1. Get Category details
        const category = await prisma.category.findUnique({
            where: { slug: slug },
        });

        if (!category) return null;

        // 2. Get Articles with pagination
        const [articles, totalCount] = await Promise.all([
            prisma.article.findMany({
                where: {
                    categoryId: category.id,
                    status: "PUBLISHED"
                },
                orderBy: { publishedAt: "desc" },
                take: ITEMS_PER_PAGE,
                skip: (page - 1) * ITEMS_PER_PAGE,
                include: { category: true, author: true },
            }),
            prisma.article.count({
                where: {
                    categoryId: category.id,
                    status: "PUBLISHED"
                }
            })
        ]);

        return { category, articles, totalCount };
    } catch (error) {
        console.error("Error fetching category:", error);
        return null;
    }
}

export async function generateMetadata({ params }: PageProps) {
    const category = await prisma.category.findUnique({
        where: { slug: params.slug },
    });

    if (!category) return { title: "Category Not Found | Perday News" };

    return {
        title: `${category.name} News | Perday News`,
        description: category.description || `Latest news and updates from ${category.name}.`,
    };
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
    const page = Number(searchParams.page) || 1;
    const data = await getCategoryData(params.slug, page);

    if (!data) {
        notFound();
    }

    const { category, articles, totalCount } = data;
    const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

    return (
        <div className="container-custom py-8 lg:py-16">
            {/* Header */}
            <header className="mb-12 border-b border-brand-gray-light pb-8">
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                    {category.name}
                </h1>
                {category.description && (
                    <p className="text-xl text-brand-gray-dark font-serif max-w-2xl">
                        {category.description}
                    </p>
                )}
            </header>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mb-16">
                {articles.map((article) => (
                    <NewsCard key={article.id} article={article} />
                ))}
            </div>

            {articles.length === 0 && (
                <p className="text-center text-brand-gray-dark py-12">No articles found in this section.</p>
            )}

            {/* Pagination (Simple Implementation) */}
            {totalPages > 1 && (
                <div className="flex justify-center gap-2 border-t border-brand-gray-light pt-8">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                        <a
                            key={p}
                            href={`/category/${params.slug}?page=${p}`}
                            className={`
                            w-10 h-10 flex items-center justify-center font-bold text-sm border
                            ${p === page
                                    ? "bg-black text-white border-black"
                                    : "bg-white text-black border-brand-gray-light hover:border-black"
                                }
                        `}
                        >
                            {p}
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
}
