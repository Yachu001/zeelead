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
  X,
} from "lucide-react";

export type BlogCategory = "tech" | "finance" | "management" | "others";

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
}

const FILTER_TABS: {
  id: "all" | BlogCategory;
  label: string;
  subtitle?: string;
}[] = [
  { id: "all", label: "All" },
  {
    id: "tech",
    label: "Tech",
    subtitle: "Mobile & Laptop Service, Chipsets & Updates",
  },
  { id: "finance", label: "Finance" },
  { id: "management", label: "Management" },
  { id: "others", label: "Others" },
];

// Sample Zeelead blog data
export const SAMPLE_BLOGS: BlogPost[] = [
  {
    id: "1",
    slug: "next-gen-mobile-chipset-architecture-repair-guide",
    title: "Next-Gen Mobile Chipsets & Board-Level Diagnostics in 2026",
    excerpt:
      "Explore how modern 3nm smartphone SoCs, power management ICs, and thermal shielding change chip-level troubleshooting and micro-soldering workflows for hardware technicians.",
    category: "tech",
    categoryLabel: "Tech • Chipsets & Service",
    date: "Dec 04, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "2",
    slug: "laptop-motherboard-power-rail-troubleshooting",
    title: "Step-by-Step Laptop Motherboard Power Rail Diagnostics",
    excerpt:
      "Learn practical schematic reading, thermal camera inspection, and short-circuit isolation techniques used in professional laptop service labs.",
    category: "tech",
    categoryLabel: "Tech • Laptop Service",
    date: "Nov 28, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "3",
    slug: "practical-gst-compliance-small-businesses",
    title: "Practical GST Filing & Working Capital Hygiene for Growing Firms",
    excerpt:
      "A clear breakdown of invoice reconciliation, input tax credit tracking, and cash-flow discipline every finance executive needs on the job.",
    category: "finance",
    categoryLabel: "Finance",
    date: "Nov 22, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "4",
    slug: "maximizing-efficiency-in-daily-operations",
    title: "Maximizing Efficiency in Everyday Business Operations",
    excerpt:
      "Discover structured SOP workflows, team coordination habits, and reporting dashboards that eliminate operational bottlenecks.",
    category: "management",
    categoryLabel: "Management",
    date: "Nov 17, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "5",
    slug: "oled-display-refurbishing-laser-glass-separation",
    title: "OLED Display Refurbishing & Precision Glass Separation Updates",
    excerpt:
      "Key safety protocols, OCA lamination pressures, and flex-cable handling tips to boost repair success rates on flagship smartphones.",
    category: "tech",
    categoryLabel: "Tech • Mobile Service",
    date: "Nov 11, 2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "6",
    slug: "financial-modeling-spreadsheets-for-beginners",
    title: "Building Clean Financial Statements & MIS Reports from Scratch",
    excerpt:
      "Move beyond basic bookkeeping by mastering P&L variance analysis, ledger auditing, and management-ready spreadsheet summaries.",
    category: "finance",
    categoryLabel: "Finance",
    date: "Nov 05, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "7",
    slug: "why-hands-on-lab-training-beats-rote-theory",
    title: "Why Hands-On Lab Practice Outperforms Classroom-Only Theory",
    excerpt:
      "How real equipment, mentor feedback loops, and live case simulations prepare learners for workplace expectations from day one.",
    category: "others",
    categoryLabel: "Others • Career & Learning",
    date: "Oct 29, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "8",
    slug: "arm-laptops-ai-npu-hardware-architecture",
    title: "ARM Laptops & Dedicated NPUs: What Service Engineers Must Know",
    excerpt:
      "Understanding unified memory packages, SSD encryption, and firmware recovery tools on the latest AI-enabled notebooks.",
    category: "tech",
    categoryLabel: "Tech • Chipsets & Updates",
    date: "Oct 21, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "9",
    slug: "leading-small-teams-with-clarity-and-accountability",
    title: "Leading Cross-Functional Teams with Clarity & Accountability",
    excerpt:
      "Practical communication frameworks for office administrators and team leads managing schedules, vendors, and client deliverables.",
    category: "management",
    categoryLabel: "Management",
    date: "Oct 14, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "10",
    slug: "personal-and-business-tax-planning-essentials",
    title: "TDS, Audit Trails & Year-End Closing Checklists Explained",
    excerpt:
      "Avoid last-minute compliance bottlenecks with a structured monthly accounting calendar tailored for Indian businesses.",
    category: "finance",
    categoryLabel: "Finance",
    date: "Oct 08, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "11",
    slug: "choosing-right-career-track-after-graduation",
    title: "Choosing a Practical Skill Track After Plus Two or Graduation",
    excerpt:
      "How to align your natural strengths with high-demand career paths in hardware engineering, corporate finance, or administration.",
    category: "others",
    categoryLabel: "Others • Guidance",
    date: "Oct 01, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "12",
    slug: "ufs-4-storage-data-recovery-fundamentals",
    title: "UFS 4.0 Storage & Safe Data Recovery Fundamentals in Smartphones",
    excerpt:
      "An inside look at high-speed flash storage diagnostics, thermal limits during reballing, and data preservation best practices.",
    category: "tech",
    categoryLabel: "Tech • Mobile Service",
    date: "Sep 24, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=900&q=85",
  },
];

const MD_DARK_POSITIONS = new Set([1, 3, 4, 7, 8]);

interface BlogListingSectionProps {
  posts?: BlogPost[];
  title?: string;
}

export function BlogListingSection({
  posts = SAMPLE_BLOGS,
  title = "Blog & articles",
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
        post.categoryLabel.toLowerCase().includes(q)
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

  return (
    <section
      ref={sectionTopRef}
      id="blogs"
      data-navbar-theme="light"
      className="w-full bg-[#F8F7E6] text-[#152B23] pt-28 sm:pt-32 pb-20 sm:pb-24 px-4 sm:px-[8%] lg:px-[12%]"
    >
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
        {/* 1. TITLE ONLY */}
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
                placeholder="Search articles..."
                aria-label="Search articles"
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

          {selectedCategory === "tech" && (
            <p className="text-xs font-medium text-[#A54C2E]">
              Showing Tech insights: Mobile &amp; Laptop Service, Chipset
              Architecture, Diagnostics &amp; Industry Updates
            </p>
          )}
        </div>

        {/* EMPTY STATE */}
        {filteredPosts.length === 0 && (
          <div className="rounded-xl bg-[#FFFDF7] border border-[#C8A065]/40 p-10 text-center space-y-3">
            <h2 className="font-heading text-xl font-bold text-[#152B23]">
              No matching articles found
            </h2>
            <p className="text-sm text-[#152B23]/70">
              Try clearing your search or explore all published articles across
              Tech, Finance, and Management.
            </p>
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
          </div>
        )}

        {/* 3. 1ST ITEM (CARD #1 — DARK THEMED, NO PADDING AROUND IMAGE SECTION) */}
        {featuredPost && (
          <article className="group rounded-xl overflow-hidden bg-[#152B23] text-[#F8F7E6] border border-[#C8A065]/35 hover:border-[#84CDA7]/60 p-0 md:p-4 lg:p-5 transition-all shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 md:gap-5 lg:gap-7 items-center">
              {/* Left Featured Image (7 cols) — Zero padding around image section */}
              <Link
                href={`/blogs/${featuredPost.slug}`}
                className="lg:col-span-7 block overflow-hidden rounded-none md:rounded-lg bg-[#0D1E18] aspect-[16/10] p-0 m-0"
              >
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>

              {/* Right Featured Content (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-3 p-4 md:p-1">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block px-2.5 py-1 rounded-md bg-[#84CDA7]/20 text-[#84CDA7] font-heading text-[11px] font-extrabold uppercase tracking-wider">
                      {featuredPost.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#F8F7E6]/70">
                      <Calendar className="w-3.5 h-3.5 text-[#EDD2A2]" />
                      {featuredPost.date}
                    </span>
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

                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F8F7E6]/65">
                    <Clock className="w-3.5 h-3.5" />
                    {featuredPost.readTime}
                  </span>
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
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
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
                        <span
                          className={`text-[11px] ${
                            darkTheme
                              ? "text-[#F8F7E6]/65"
                              : "text-[#152B23]/60"
                          }`}
                        >
                          {post.readTime}
                        </span>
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

                      {/* Description hidden on small screens (< md) for items after the first */}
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