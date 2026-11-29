import { NextResponse } from 'next/server';
import { getAllBlogPosts, isPublishedPost } from '@/lib/published-blog';

export async function GET() {
  const posts = await getAllBlogPosts();

  // Return posts without raw content (only metadata + reading time)
  const serialized = posts.map((post) => ({
    slug: post.slug,
    frontmatter: isPublishedPost(post)
      ? { ...post.frontmatter, imageAlt: post.imageAlt }
      : post.frontmatter,
    readingTime: post.readingTime,
  }));

  return NextResponse.json(serialized);
}
