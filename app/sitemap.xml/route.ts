import robots from "@/data/robots.json";
import articles from "@/data/articles.json";

const BASE_URL = "https://www.robottondeuse.fr";
const LAST_MOD = "2026-02-28";

interface SitemapEntry {
  url: string;
  priority: number;
}

export async function GET() {
  const staticPages: SitemapEntry[] = [
    { url: "/", priority: 1.0 },
    { url: "/meilleur-robot-tondeuse", priority: 0.9 },
    { url: "/robot-tondeuse-sans-fil-peripherique", priority: 0.9 },
    { url: "/robot-tondeuse-husqvarna", priority: 0.9 },
    { url: "/robot-tondeuse-kress", priority: 0.9 },
    { url: "/robot-tondeuse-stihl", priority: 0.9 },
    { url: "/robot-tondeuse-worx", priority: 0.9 },
    { url: "/robot-tondeuse-parkside", priority: 0.9 },
    { url: "/robot-tondeuse-gardena", priority: 0.9 },
    { url: "/robot-tondeuse-mammotion", priority: 0.9 },
    { url: "/robot-tondeuse-segway", priority: 0.9 },
    { url: "/robot-tondeuse-ecovacs", priority: 0.9 },
    { url: "/robot-tondeuse-500m2", priority: 0.9 },
    { url: "/robot-tondeuse-1000m2", priority: 0.9 },
    { url: "/robot-tondeuse-2000m2", priority: 0.9 },
    { url: "/robot-tondeuse-3000m2", priority: 0.9 },
    { url: "/robot-tondeuse-gps", priority: 0.9 },
    { url: "/abri-robot-tondeuse", priority: 0.9 },
    { url: "/blog", priority: 0.9 },
    { url: "/faq", priority: 0.8 },
    { url: "/mentions-legales", priority: 0.3 },
  ];

  const productPages: SitemapEntry[] = (
    robots as { slug: string }[]
  ).map((robot) => ({
    url: `/robot-tondeuse/${robot.slug}`,
    priority: 0.8,
  }));

  const blogPages: SitemapEntry[] = (
    articles as { slug: string }[]
  ).map((article) => ({
    url: `/blog/${article.slug}`,
    priority: 0.7,
  }));

  const allPages = [...staticPages, ...productPages, ...blogPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${BASE_URL}${page.url}</loc>
    <lastmod>${LAST_MOD}</lastmod>
    <priority>${page.priority.toFixed(1)}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
