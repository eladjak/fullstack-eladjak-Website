import { MetadataRoute } from 'next';
import { getAllBlogPosts } from '@/lib/published-blog';
import { allGuides } from '@/data/agent-guides';
import { allGuidesEn } from '@/data/agent-guides/en';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://fullstack-eladjak.co.il';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL.replace(/\/$/, "")}/products/business-brain/`, lastModified: new Date("2026-12-14"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL.replace(/\/$/, "")}/privacy/`, lastModified: new Date("2026-11-19"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL.replace(/\/$/, "")}/terms/`, lastModified: new Date("2026-11-19"), changeFrequency: "yearly", priority: 0.3 },
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/methodology`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/en/methodology`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/claude-code`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/skills-universe`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/thanks`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // Agent guide index + individual guides
  const guideIndexRoute: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/guide`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
  ];
  // Agents get higher priority than infra guides (Elad's flagship content).
  const guideRoutes: MetadataRoute.Sitemap = allGuides
    .filter((g) => g.slug !== 'claude-code')
    .map((g) => ({
      url: `${SITE_URL}/guide/${g.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: (g.category ?? 'agent') === 'agent' ? 0.8 : 0.7,
    }));

  // The English guides were absent from this file entirely. The pages are live
  // and return 200; they were simply never announced, so search engines had no
  // way to find roughly half of the guide content. Mirrors the Hebrew block
  // above exactly, same exclusion and same priorities.
  const guideIndexRouteEn: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/en/guide`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
  ];
  const guideRoutesEn: MetadataRoute.Sitemap = allGuidesEn
    .filter((g) => g.slug !== 'claude-code')
    .map((g) => ({
      url: `${SITE_URL}/en/guide/${g.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: (g.category ?? 'agent') === 'agent' ? 0.8 : 0.7,
    }));

  const blogPosts = await getAllBlogPosts();
  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.frontmatter.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...guideIndexRoute, ...guideRoutes,
    ...guideIndexRouteEn,
    ...guideRoutesEn, ...blogRoutes];
}
