import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetailView } from "@/components/blog/BlogDetailView";
import {
  SAMPLE_BLOGS,
  getBlogBySlug,
  getRelatedBlogs,
} from "@/data/blogData";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SAMPLE_BLOGS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found | Zeelead",
    };
  }

  return {
    title: `${post.title} | Zeelead Blog`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogs(post, SAMPLE_BLOGS, 3);

  return (
    <main className="min-h-screen bg-[#F8F7E6]">
      <BlogDetailView post={post} relatedPosts={relatedPosts} />
    </main>
  );
}