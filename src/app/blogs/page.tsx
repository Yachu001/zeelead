import type { Metadata } from "next";
import { BlogListingSection } from "@/components/blog/BlogListingSection";
import type { BlogCategory, BlogPost } from "@/data/blogData";
import { fetchBlogPosts, type SanityBlogPost } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Insights & News | Zeelead",
  description:
    "Career guidance, practical insights, and campus news from Zeelead Institute of Advanced Learning.",
};

function normalizeCategory(cat?: string): BlogCategory {
  if (cat === "career" || cat === "insights" || cat === "news") {
    return cat;
  }
  return "insights";
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return "";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function mapSanityPostToBlogPost(doc: SanityBlogPost): BlogPost | null {
  const slug = doc.slug?.current?.trim();
  if (!slug || !doc.title?.trim()) return null;

  const category = normalizeCategory(doc.category);
  const defaultLabel =
    category === "career"
      ? "Career"
      : category === "news"
        ? "News"
        : "Insights";

  const imageUrl = doc.coverImage
    ? urlFor(doc.coverImage)?.width(1400).url() || ""
    : "";

  const readTime =
    typeof doc.readMinutes === "number" && doc.readMinutes > 0
      ? `${doc.readMinutes} min read`
      : doc.readTime || "";

  return {
    id: doc._id,
    slug,
    title: doc.title.trim(),
    excerpt: (doc.excerpt || "").trim(),
    category,
    categoryLabel: (doc.categoryLabel || defaultLabel).trim(),
    date: formatDate(doc.publishedAt),
    readTime,
    image: imageUrl,
    author: doc.authorName?.trim(),
    authorRole: doc.authorRole?.trim(),
  };
}

export default async function BlogsPage() {
  const rawPosts = await fetchBlogPosts();
  const posts = rawPosts
    .map(mapSanityPostToBlogPost)
    .filter((post): post is BlogPost => Boolean(post));

  return <BlogListingSection posts={posts} title="Insights & News" />;
}