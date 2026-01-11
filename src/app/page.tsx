
import { FeaturedStory } from "@/components/ui/FeaturedStory";
import { NewsCard } from "@/components/ui/NewsCard";
import { TrendingList } from "@/components/ui/TrendingList";
import prisma from "@/lib/prisma";
import Link from "next/link";

// Revalidate every 60 seconds
export const revalidate = 60;

async function getHomePageData() {
  try {
    const [featured, latest, trending, local, politics] = await Promise.all([
      // Featured: Just take the most recent one for now, or flag
      prisma.article.findFirst({
        where: { status: "PUBLISHED", featuredImage: { not: "" } },
        orderBy: { publishedAt: "desc" },
        include: { category: true, author: true },
      }),
      // Latest: Take 6, skip the featured one if needed (simplified here)
      prisma.article.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { publishedAt: "desc" },
        take: 7, // 1 featured + 6 grid
        include: { category: true, author: true },
      }),
      // Trending: Most views
      prisma.article.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { views: "desc" },
        take: 5,
        select: { slug: true, headline: true },
      }),
      // Categories
      prisma.article.findMany({
        where: { status: "PUBLISHED", category: { name: "Local" } },
        take: 4,
        include: { category: true, author: true },
        orderBy: { publishedAt: 'desc' }
      }),
      prisma.article.findMany({
        where: { status: "PUBLISHED", category: { name: "Politics" } },
        take: 4,
        include: { category: true, author: true },
        orderBy: { publishedAt: 'desc' }
      })
    ]);

    // Filter out featured from latest if it duplicates
    const actualLatest = featured
      ? latest.filter(a => a.id !== featured.id).slice(0, 6)
      : latest.slice(0, 6);

    return { featured, latest: actualLatest, trending, local, politics };
  } catch (error) {
    console.error("Database Error:", error);
    return { featured: null, latest: [], trending: [], local: [], politics: [] };
  }
}

export default async function Home() {
  const data = await getHomePageData();

  return (
    <div className="container-custom py-8 lg:py-12">
      {/* Featured Story */}
      {data.featured && <FeaturedStory article={data.featured} />}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-16">

          {/* Latest News Grid */}
          <section>
            <h3 className="section-title mb-6">Latest News</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
              {data.latest.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </section>

          {/* Local Category Section */}
          {data.local.length > 0 && (
            <section className="border-t border-brand-gray-light pt-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="section-title">Local News</h3>
                <Link href="/category/local" className="text-sm font-bold uppercase text-brand-red hover:underline">View All</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.local.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          )}

          {/* Politics Category Section */}
          {data.politics.length > 0 && (
            <section className="border-t border-brand-gray-light pt-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="section-title">Politics</h3>
                <Link href="/category/politics" className="text-sm font-bold uppercase text-brand-red hover:underline">View All</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.politics.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          )}

        </div>

        {/* Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 space-y-12">

          {/* Trending */}
          <TrendingList articles={data.trending} />

          {/* Ad Placeholder */}
          <div className="bg-neutral-100 h-[600px] flex items-center justify-center border border-brand-gray-light text-brand-gray-dark text-sm uppercase tracking-widest">
            Advertisement
          </div>

        </aside>
      </div>
    </div>
  );
}
