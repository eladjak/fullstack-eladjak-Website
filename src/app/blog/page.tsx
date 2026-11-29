import { getAllBlogPosts, isPublishedPost } from '@/lib/published-blog';
import BlogIndexClient, {
  type MDXPostSerialized,
} from '@/components/blog/blog-index-client';

// Server Component: fetch all published posts at build/request time and render
// them into the initial HTML. Previously this page was `"use client"` and
// fetched `/api/blog/posts` in a `useEffect`, shipping an empty shell + spinner
// to crawlers. Now the post list is server-rendered; only tag/locale filtering
// is client-side (in BlogIndexClient).
export default async function BlogPage() {
  const posts: MDXPostSerialized[] = (await getAllBlogPosts()).map(
    (post) => ({
      slug: post.slug,
      frontmatter: {
        title: post.frontmatter.title,
        titleHe: post.frontmatter.titleHe,
        date: post.frontmatter.date,
        description: post.frontmatter.description,
        descriptionHe: post.frontmatter.descriptionHe,
        tags: post.frontmatter.tags ?? [],
        featured_image: post.frontmatter.featured_image,
        imageAlt: isPublishedPost(post) ? post.imageAlt : undefined,
        author: post.frontmatter.author,
        locale: post.frontmatter.locale,
      },
      readingTime: post.readingTime,
    })
  );

  return <BlogIndexClient posts={posts} />;
}
