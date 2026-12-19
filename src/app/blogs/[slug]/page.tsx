import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogDetailView } from "@/components/blog/BlogDetailView";
import {
  getRelatedBlogs,
  type BlogCategory,
  type BlogContentSection,
  type BlogPost,
} from "@/data/blogData";
import {
  fetchBlogPostBySlug,
  fetchBlogPosts,
  type SanityBlogPost,
} from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";

export const dynamic = "force-dynamic";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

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

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function blocksToSections(body?: any[], fallbackExcerpt = ""): BlogContentSection[] {
  if (!Array.isArray(body) || body.length === 0) {
    return fallbackExcerpt
      ? [{ heading: "Overview", paragraphs: [fallbackExcerpt] }]
      : [];
  }

  const sections: BlogContentSection[] = [];
  let current: BlogContentSection = {
    heading: "Overview",
    paragraphs: [],
  };

  for (const block of body) {
    if (block?._type !== "block" || !Array.isArray(block.children)) continue;
    const text = block.children
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .map((child: any) => child?.text || "")
      .join("")
      .trim();
    if (!text) continue;

    const style = block.style || "normal";
    if (style === "h2" || style === "h3") {
      if (current.paragraphs.length > 0 || (current.bullets && current.bullets.length > 0)) {
        sections.push(current);
      }
      current = { heading: text, paragraphs: [] };
    } else if (block.listItem === "bullet") {
      current.bullets = [...(current.bullets || []), text];
    } else {
      current.paragraphs.push(text);
    }
  }

  if (current.paragraphs.length > 0 || (current.bullets && current.bullets.length > 0)) {
    sections.push(current);
  }

  return sections;
}

function mapSanityPost(doc: SanityBlogPost, includeBody = false): BlogPost | null {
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
    ? urlFor(doc.coverImage)?.width(1600).url() || ""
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
    content: includeBody ? blocksToSections(doc.body, doc.excerpt || "") : undefined,
  };
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = await fetchBlogPostBySlug(slug);
  if (!doc) return { title: "Article Not Found | Zeelead" };

  return {
    title: `${doc.title} | Insights & News — Zeelead`,
    description: doc.excerpt || "",
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const [doc, allDocs] = await Promise.all([
    fetchBlogPostBySlug(slug),
    fetchBlogPosts(),
  ]);

  if (!doc) notFound();

  const post = mapSanityPost(doc, true);
  if (!post) notFound();

  const mappedAll = allDocs
    .map((item) => mapSanityPost(item, false))
    .filter((item): item is BlogPost => Boolean(item));

  const relatedPosts = getRelatedBlogs(post, mappedAll, 3);

  return (
    <main className="min-h-screen bg-[#F8F7E6]">
      <BlogDetailView post={post} relatedPosts={relatedPosts} />
    </main>
  );
}