
import { PrismaClient, ArticleStatus } from '@prisma/client'

const prisma = new PrismaClient()

// Helper to generate slugs
function slugify(text: string) {
    return text
        .toString()
        .toLowerCase()
        .replace(/\s+/g, '-')           // Replace spaces with -
        .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
        .replace(/\-\-+/g, '-')         // Replace multiple - with single -
        .replace(/^-+/, '')             // Trim - from start of text
        .replace(/-+$/, '')             // Trim - from end of text
}

async function main() {
    console.log('Start seeding...')

    // 1. Create Authors
    const author1 = await prisma.author.upsert({
        where: { email: 'sarah.doe@perdaynews.com' },
        update: {},
        create: {
            name: 'Sarah Doe',
            email: 'sarah.doe@perdaynews.com',
            bio: 'Senior political correspondent with over 10 years of experience covering city hall.',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200',
        },
    })

    const author2 = await prisma.author.upsert({
        where: { email: 'james.smith@perdaynews.com' },
        update: {},
        create: {
            name: 'James Smith',
            email: 'james.smith@perdaynews.com',
            bio: 'Tech and business editor. Analyzing the markets and the latest startups.',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200',
        },
    })

    const author3 = await prisma.author.upsert({
        where: { email: 'maria.garcia@perdaynews.com' },
        update: {},
        create: {
            name: 'Maria Garcia',
            email: 'maria.garcia@perdaynews.com',
            bio: 'Sports enthusiast and analyst. Bringing you the latest from the field.',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200',
        },
    })

    const author4 = await prisma.author.upsert({
        where: { email: 'david.kim@perdaynews.com' },
        update: {},
        create: {
            name: 'David Kim',
            email: 'david.kim@perdaynews.com',
            bio: 'Local news reporter focused on community stories and events.',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200',
        },
    })

    const author5 = await prisma.author.upsert({
        where: { email: 'emily.chen@perdaynews.com' },
        update: {},
        create: {
            name: 'Emily Chen',
            email: 'emily.chen@perdaynews.com',
            bio: 'Entertainment and arts critic. Reviewing the latest movies and shows.',
            image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200',
        },
    })

    console.log('Created authors.')

    // 2. Create Categories
    const categories = [
        { name: 'Local', description: 'News from our city and community.' },
        { name: 'Politics', description: 'National and international political coverage.' },
        { name: 'Business', description: 'Markets, economy, and corporate news.' },
        { name: 'Sports', description: 'Scores, analysis, and highlights.' },
        { name: 'Entertainment', description: 'Movies, music, arts, and culture.' },
        { name: 'Opinion', description: 'Editorials and op-eds.' },
    ]

    const categoryMap = new Map<string, string>()

    for (const cat of categories) {
        const record = await prisma.category.upsert({
            where: { slug: slugify(cat.name) },
            update: {},
            create: {
                name: cat.name,
                slug: slugify(cat.name),
                description: cat.description,
            },
        })
        categoryMap.set(cat.name, record.id)
    }

    console.log('Created categories.')

    // 3. Create Articles (Sample)

    const articles = [
        // Local
        {
            headline: "City Council Approves New Housing Development Plan",
            subheading: "The vote came after hours of heated debate among residents and officials.",
            excerpt: "In a landmark decision last night, the City Council voted 7-2 to approve the controversial Riverside Housing Project, promising 500 new affordable units.",
            body: `
# Housing Plan Greenlit

After months of deliberation, the City Council has officially approved the Riverside Housing Development plan. This initiative aims to address the growing housing crisis in the downtown area.

## Key Provisons
- Construction of 500 affordable housing units.
- New public parks and green spaces.
- Upgrades to local infrastructure including roads and sewage.

Mayor Johnson stated, "This is a great day for our city. We are taking concrete steps to ensure everyone has a place to call home."

Opponents, however, worry about the increased traffic and strain on local schools. "We need infrastructure first," said local resident Mark Davis.
      `,
            category: 'Local',
            authorId: author4.id,
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
            isBreaking: false,
        },
        // Politics
        {
            headline: "Senate Passes Historic Infrastructure Bill",
            subheading: "Bipartisan support pushes the legislation through.",
            excerpt: "The Senate has passed the long-awaited infrastructure bill, allocating billions for roads, bridges, and broadband internet access nationwide.",
            body: `
# A New Era for Infrastructure

The Senate voted today to pass the infrastructure bill, marking a significant victory for the administration. 

The bill includes funding for:
1. Repairing aging bridges.
2. Expanding high-speed internet to rural areas.
3. Upgrading public transit systems.

"This is a investment in our future," said Senator Williams.
        `,
            category: 'Politics',
            authorId: author1.id,
            image: 'https://images.unsplash.com/photo-1541872703-74c5963631df?auto=format&fit=crop&q=80&w=1200',
            isBreaking: true,
        },
        // Business
        {
            headline: "Local Tech Startup Raises $5M in Series A Funding",
            subheading: "InnovateX plans to expand its team and product line.",
            excerpt: "InnovateX, a cloud computing startup based in the tech district, announced today that it has raised $5 million in Series A funding led by Venture Capital Partners.",
            body: `
# InnovateX Scales Up

With the fresh injection of capital, InnovateX CEO Jane Doe says the company plans to hire 50 new engineers over the next year.

"We are thrilled to have the support of our investors," Doe said. "This funding will allow us to accelerate our product roadmap."

The company's flagship product has seen 300% growth in user base this quarter.
        `,
            category: 'Business',
            authorId: author2.id,
            image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200',
            isBreaking: false,
        },
        // Sports
        {
            headline: "High School Team Wins State Championship",
            subheading: "The Tigers defeated the Eagles 24-21 in a thrilling final.",
            excerpt: "It came down to the final seconds, but the Tigers pulled off a miraculous victory to claim the state football title for the first time in 20 years.",
            body: `
# Tigers Take the Trophy

In a game that will be remembered for years, the Tigers overcame a 14-point deficit to win the state championship.

Quarterback Mike Ross threw the winning touchdown with just 10 seconds left on the clock. "I just threw it up and prayed," Ross laughed.

Coach Miller praised his team's resilience. "They never gave up. That's what makes this team special."
        `,
            category: 'Sports',
            authorId: author3.id,
            image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&q=80&w=1200',
            isBreaking: false,
        },
        // Entertainment
        {
            headline: "Review: The New Summer Blockbuster Disappoints",
            subheading: "Great visuals can't save a weak plot.",
            excerpt: "While visually stunning, the latest superhero movie fails to deliver a compelling story, leaving audiences engaged but emotionally hollow.",
            body: `
# Visuals Over Substance

Director John Alan's latest film is a feast for the eyes. The CGI is top-notch, and the action sequences are breathtaking.

However, the script leaves much to be desired. The characters feel flat, and the dialogue is often clunky.

**Verdict: 3/5 Stars**
        `,
            category: 'Entertainment',
            authorId: author5.id,
            image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1200',
            isBreaking: false,
        },
    ]

    for (const article of articles) {
        const slug = slugify(article.headline)
        await prisma.article.upsert({
            where: { slug: slug },
            update: {},
            create: {
                slug: slug,
                headline: article.headline,
                subheading: article.subheading,
                excerpt: article.excerpt,
                body: article.body,
                featuredImage: article.image,
                categoryId: categoryMap.get(article.category)!,
                authorId: article.authorId,
                isBreaking: article.isBreaking,
                publishedAt: new Date(),
                status: ArticleStatus.PUBLISHED,
            }
        })
    }

    console.log('Created sample articles.')
    console.log('Seeding finished.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
