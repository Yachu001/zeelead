export type BlogCategory = "career" | "insights" | "news";

export interface BlogContentSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  categoryLabel: string;
  date: string;
  readTime: string;
  image: string;
  author?: string;
  authorRole?: string;
  content?: BlogContentSection[];
}

// CMS-only: starts empty so only published Sanity documents appear.
export const SAMPLE_BLOGS: BlogPost[] = [];

export function getBlogBySlug(
  slug: string,
  posts: BlogPost[] = SAMPLE_BLOGS
): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedBlogs(
  currentPost: BlogPost,
  posts: BlogPost[] = SAMPLE_BLOGS,
  limit = 3
): BlogPost[] {
  const sameCategory = posts.filter(
    (p) => p.id !== currentPost.id && p.category === currentPost.category
  );
  const others = posts.filter(
    (p) => p.id !== currentPost.id && p.category !== currentPost.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}