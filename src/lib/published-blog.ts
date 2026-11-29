import readingTime from 'reading-time';
import { z } from 'zod';
import { getAllMDXPosts, getAllMDXSlugs, getMDXPostBySlug, type MDXPost } from '@/lib/mdx';

const source = 'https://raw.githubusercontent.com/eladjak/fullstack-eladjak-Website/hub-published-blog';
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const publishedPost = z.object({
  slug: z.string().max(120).regex(slugPattern),
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(500),
  date: z.string().date(),
  body: z.string().trim().min(1).max(100_000),
  image: z.string().regex(/^[0-9a-f]{64}\.(?:jpg|png|webp)$/),
  alt: z.string().trim().min(1).max(500),
});

type PublishedPost = MDXPost & {
  format: 'plaintext';
  imageAlt: string;
};
type BlogPost = MDXPost | PublishedPost;

export function isPublishedPost(post: BlogPost): post is PublishedPost {
  return 'format' in post && post.format === 'plaintext';
}

async function getPublishedPosts(): Promise<PublishedPost[]> {
  try {
    const response = await fetch(`${source}/index.json`, {
      next: { revalidate: 60 },
      redirect: 'error',
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return [];

    const index = z.array(z.unknown()).safeParse(await response.json());
    if (!index.success) return [];

    const posts = new Map<string, PublishedPost>();
    for (const entry of index.data) {
      const result = publishedPost.safeParse(entry);
      if (!result.success) continue;
      const { slug, title, description, date, body, image, alt } = result.data;
      if (posts.has(slug)) continue;
      posts.set(slug, {
        slug,
        format: 'plaintext',
        content: body,
        imageAlt: alt,
        readingTime: Math.ceil(readingTime(body).minutes),
        frontmatter: {
          title,
          description,
          date,
          tags: [],
          locale: 'he',
          featured_image: `${source}/images/${image}`,
        },
      });
    }
    return Array.from(posts.values());
  } catch {
    return [];
  }
}

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const localPosts = getAllMDXPosts();
  const localSlugs = new Set(getAllMDXSlugs());
  const publishedPosts = await getPublishedPosts();
  return [...localPosts, ...publishedPosts.filter(({ slug }) => !localSlugs.has(slug))]
    .sort((a, b) => Date.parse(b.frontmatter.date) - Date.parse(a.frontmatter.date));
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!slugPattern.test(slug)) return null;
  return getMDXPostBySlug(slug) ??
    (await getPublishedPosts()).find((post) => post.slug === slug) ??
    null;
}
