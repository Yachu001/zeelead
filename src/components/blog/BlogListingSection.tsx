"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  ChevronLeft,
  ChevronRight,
  Search,
  Sparkles,
  X,
} from "lucide-react";

export type BlogCategory = "career" | "insights" | "news";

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
}

const FILTER_TABS: {
  id: "all" | BlogCategory;
  label: string;
  subtitle?: string;
}[] = [
  { id: "all", label: "All" },
  {
    id: "career",
    label: "Career",
    subtitle: "Career paths, hiring guidance & skill tracks",
  },
  {
    id: "insights",
    label: "Insights",
    subtitle: "Practical labs, diagnostics, finance & operations",
  },
  {
    id: "news",
    label: "News",
    subtitle: "Campus updates, intakes & announcements",
  },
];

// CMS-only: starts empty so only published Sanity documents display.
export const SAMPLE_BLOGS: BlogPost[] = [];

const MD_DARK_POSITIONS = new Set([1, 3, 4, 7, 8]);

interface BlogListingSectionProps {
  posts?: BlogPost[];
  title?: string;
}

export function BlogListingSection({
  posts = SAMPLE_BLOGS,
  title = "Insights & News",
}: BlogListingSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | BlogCategory>(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  // 9 items on md (768px..1023px -> 1 featured + 8 in 2x4 grid = 9 total)
  // 10 items on mobile & lg+ (1 featured + 9 in 3x3 grid = 10 total)
  const [isMdTwoCol, setIsMdTwoCol] = useState(false);
  const sectionTopRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const updateViewportMode = () => {
      const width = window.innerWidth;
      setIsMdTwoCol(width >= 768 && width < 1024);
    };

    updateViewportMode();
    window.addEventListener("resize", updateViewportMode);
    return () => window.removeEventListener("resize", updateViewportMode);
  }, []);

  const itemsPerPage = isMdTwoCol ? 9 : 10;

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "all" || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.categoryLabel.toLowerCase().includes(q) ||
        (post.author || "").toLowerCase().includes(q)
      );
    });
  }, [posts, selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedPosts = useMemo(() => {
    const startIdx = (safeCurrentPage - 1) * itemsPerPage;
    return filteredPosts.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredPosts, safeCurrentPage, itemsPerPage]);

  const featuredPost = paginatedPosts[0]; // Card #1 (Dark theme)
  const gridPosts = paginatedPosts.slice(1); // Next 8 (md) or 9 (lg+) items

  const handleCategoryChange = (category: "all" | BlogCategory) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    sectionTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const isCardDark = (cardPosition: number) => {
    if (isMdTwoCol) {
      return MD_DARK_POSITIONS.has(cardPosition);
    }
    return cardPosition % 2 === 1;
  };

  const hasAnyCmsPosts = posts.length > 0;
  const activeTabMeta = FILTER_TABS.find((t) => t.id === selectedCategory);

  return (
    <section
      ref={sectionTopRef}
      id="blogs"
      data-navbar-theme="light"
      className="w-full bg-[#F8F7E6] text-[#152B23] pt-28 sm:pt-32 pb-20 sm:pb-24 px-4 sm:px-[8%] lg:px-[12%]"
    >
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
        {/* 1. TITLE */}
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#152B23]">
            {title}
          </h1>
        </div>

        {/* 2. FILTER BUTTONS ON LEFT & SEARCH BAR ON RIGHT */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Left: Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {FILTER_TABS.map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleCategoryChange(tab.id)}
                    className={`px-4 sm:px-5 py-2.5 rounded-lg font-heading text-xs sm:text-sm font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                      isActive
                        ? "bg-[#152B23] text-[#84CDA7] border-[#152B23] shadow-xs"
                        : "bg-[#FFFDF7] text-[#152B23]/80 border-[#C8A065]/40 hover:border-[#152B23]/50 hover:text-[#152B23]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Right: Search Bar */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-[#152B23]/55 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search insights & news..."
                aria-label="Search insights and news"
                className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-[#FFFDF7] border border-[#C8A065]/45 text-xs sm:text-sm text-[#152B23] placeholder:text-[#152B23]/45 focus:outline-none focus:border-[#152B23] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#152B23]/50 hover:text-[#152B23] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {activeTabMeta?.subtitle && (
            <p className="text-xs font-medium text-[#A54C2E]">
              {activeTabMeta.subtitle}
            </p>
          )}
        </div>

        {/* EMPTY / COMING SOON STATE (NO CMS POSTS OR NO FILTER MATCH) */}
        {filteredPosts.length === 0 && (
          <div className="rounded-xl bg-[#FFFDF7] border border-[#C8A065]/40 p-10 sm:p-12 text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#152B23] text-[#84CDA7] text-[11px] font-heading font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{hasAnyCmsPosts ? "No Matches" : "Coming Soon"}</span>
            </div>

            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#152B23]">
              {hasAnyCmsPosts
                ? "No matching articles found"
                : "No items available right now"}
            </h2>

            <p className="text-sm text-[#152B23]/70 max-w-md mx-auto">
              {hasAnyCmsPosts
                ? "Try clearing your search or switch between Career, Insights, and News."
                : "New Career guides, Insights, and Campus News will appear here as soon as they are published."}
            </p>

            {(selectedCategory !== "all" || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange("all");
                  handleSearchChange("");
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#152B23] text-[#F8F7E6] text-xs font-heading font-bold uppercase tracking-wider cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}

        {/* 3. 1ST ITEM (CARD #1 — DARK THEMED, NO PADDING AROUND IMAGE SECTION) */}
        {featuredPost && (
          <article className="group rounded-xl overflow-hidden bg-[#152B23] text-[#F8F7E6] border border-[#C8A065]/35 hover:border-[#84CDA7]/60 p-0 md:p-4 lg:p-5 transition-all shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 md:gap-5 lg:gap-7 items-center">
              {/* Left Featured Image (7 cols) */}
              <Link
                href={`/blogs/${featuredPost.slug}`}
                className="lg:col-span-7 block overflow-hidden rounded-none md:rounded-lg bg-[#0D1E18] aspect-[16/10] p-0 m-0"
              >
                {featuredPost.image ? (
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-widest text-[#84CDA7]/70">
                    Zeelead Insights &amp; News
                  </div>
                )}
              </Link>

              {/* Right Featured Content (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-3 p-4 md:p-1">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block px-2.5 py-1 rounded-md bg-[#84CDA7]/20 text-[#84CDA7] font-heading text-[11px] font-extrabold uppercase tracking-wider">
                      {featuredPost.categoryLabel}
                    </span>
                    {featuredPost.date && (
                      <span className="inline-flex items-center gap-1 text-xs text-[#F8F7E6]/70">
                        <Calendar className="w-3.5 h-3.5 text-[#EDD2A2]" />
                        {featuredPost.date}
                      </span>
                    )}
                  </div>

                  <Link href={`/blogs/${featuredPost.slug}`}>
                    <h2 className="font-heading text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#F8F7E6] leading-[1.2] group-hover:text-[#84CDA7] transition-colors">
                      {featuredPost.title}
                    </h2>
                  </Link>

                  <p className="text-xs sm:text-sm text-[#F8F7E6]/80 leading-relaxed line-clamp-3">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="pt-1 flex items-center justify-between gap-3">
                  <Link
                    href={`/blogs/${featuredPost.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#152B23] font-heading font-bold text-xs sm:text-sm transition-colors"
                  >
                    <span>Read more</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  {featuredPost.readTime && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F8F7E6]/65">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </article>
        )}

        {/* 4. GRID CARDS (8 ON MD -> 9 TOTAL PER PAGE; 9 ON LG+ -> 10 TOTAL PER PAGE) */}
        {gridPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {gridPosts.map((post, idx) => {
              const cardPosition = idx + 2;
              const darkTheme = isCardDark(cardPosition);

              return (
                <article
                  key={post.id}
                  className={`group rounded-xl p-3 sm:p-3.5 lg:p-4 flex flex-col justify-between transition-all shadow-xs border ${
                    darkTheme
                      ? "bg-[#152B23] text-[#F8F7E6] border-[#C8A065]/35 hover:border-[#84CDA7]/60"
                      : "bg-[#FFFDF7] text-[#152B23] border-[#C8A065]/35 hover:border-[#152B23]/40"
                  }`}
                >
                  <div className="space-y-3">
                    <Link
                      href={`/blogs/${post.slug}`}
                      className={`block overflow-hidden rounded-lg aspect-[4/3] ${
                        darkTheme ? "bg-[#0D1E18]" : "bg-[#152B23]/5"
                      }`}
                    >
                      {post.image ? (
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[11px] uppercase tracking-wider opacity-60">
                          {post.categoryLabel}
                        </div>
                      )}
                    </Link>

                    <div className="space-y-1.5 px-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md font-heading text-[10px] font-extrabold uppercase tracking-wider ${
                            darkTheme
                              ? "bg-[#84CDA7]/20 text-[#84CDA7]"
                              : "bg-[#EDD2A2]/55 text-[#152B23]"
                          }`}
                        >
                          {post.categoryLabel}
                        </span>
                        {post.readTime && (
                          <span
                            className={`text-[11px] ${
                              darkTheme
                                ? "text-[#F8F7E6]/65"
                                : "text-[#152B23]/60"
                            }`}
                          >
                            {post.readTime}
                          </span>
                        )}
                      </div>

                      <Link href={`/blogs/${post.slug}`}>
                        <h3
                          className={`font-heading text-base lg:text-lg font-extrabold leading-snug transition-colors line-clamp-2 ${
                            darkTheme
                              ? "text-[#F8F7E6] group-hover:text-[#84CDA7]"
                              : "text-[#152B23] group-hover:text-[#A54C2E]"
                          }`}
                        >
                          {post.title}
                        </h3>
                      </Link>

                      <p
                        className={`hidden md:block text-xs sm:text-sm leading-relaxed line-clamp-3 ${
                          darkTheme
                            ? "text-[#F8F7E6]/75"
                            : "text-[#152B23]/75"
                        }`}
                      >
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`pt-3 mt-3 px-0.5 border-t flex items-center justify-between text-xs ${
                      darkTheme ? "border-[#C8A065]/25" : "border-[#C8A065]/25"
                    }`}
                  >
                    <span
                      className={
                        darkTheme ? "text-[#F8F7E6]/65" : "text-[#152B23]/60"
                      }
                    >
                      {post.date}
                    </span>
                    <Link
                      href={`/blogs/${post.slug}`}
                      className={`inline-flex items-center gap-1 font-heading font-bold transition-colors ${
                        darkTheme
                          ? "text-[#84CDA7] group-hover:text-[#EDD2A2]"
                          : "text-[#152B23] group-hover:text-[#A54C2E]"
                      }`}
                    >
                      <span>Read more</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* 5. PAGINATION */}
        {filteredPosts.length > itemsPerPage && (
          <nav
            aria-label="Blog pagination"
            className="pt-6 border-t border-[#C8A065]/35 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <p className="text-xs sm:text-sm text-[#152B23]/75">
              Showing{" "}
              <span className="font-bold text-[#152B23]">
                {(safeCurrentPage - 1) * itemsPerPage + 1}
              </span>{" "}
              –{" "}
              <span className="font-bold text-[#152B23]">
                {Math.min(safeCurrentPage * itemsPerPage, filteredPosts.length)}
              </span>{" "}
              of{" "}
              <span className="font-bold text-[#152B23]">
                {filteredPosts.length}
              </span>{" "}
              articles
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handlePageChange(safeCurrentPage - 1)}
                disabled={safeCurrentPage === 1}
                aria-label="Previous page"
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#FFFDF7] border border-[#C8A065]/40 text-xs font-heading font-bold text-[#152B23] hover:bg-[#152B23] hover:text-[#F8F7E6] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>

              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                (page) => {
                  const isCurrent = page === safeCurrentPage;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`w-9 h-9 rounded-lg font-heading text-xs font-extrabold transition-colors cursor-pointer border ${
                        isCurrent
                          ? "bg-[#152B23] text-[#84CDA7] border-[#152B23]"
                          : "bg-[#FFFDF7] text-[#152B23] border-[#C8A065]/40 hover:border-[#152B23]"
                      }`}
                    >
                      {page}
                    </button>
                  );
                }
              )}

              <button
                type="button"
                onClick={() => handlePageChange(safeCurrentPage + 1)}
                disabled={safeCurrentPage === totalPages}
                aria-label="Next page"
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#FFFDF7] border border-[#C8A065]/40 text-xs font-heading font-bold text-[#152B23] hover:bg-[#152B23] hover:text-[#F8F7E6] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </nav>
        )}
      </div>
    </section>
  );
}