"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  CheckCircle2,
  User,
} from "lucide-react";
import type { BlogPost } from "@/data/blogData";

interface BlogDetailViewProps {
  post: BlogPost;
  relatedPosts: BlogPost[];
}

export function BlogDetailView({ post, relatedPosts }: BlogDetailViewProps) {
  const sections =
    post.content && post.content.length > 0
      ? post.content
      : [
          {
            heading: "Overview & Practical Insights",
            paragraphs: [post.excerpt],
          },
        ];

  const hasHeroImage = Boolean(post.image && post.image.trim().length > 0);
  const visibleRelated = relatedPosts.slice(0, 3);

  return (
    <article
      data-navbar-theme="light"
      className="scroll-mt-24 w-full bg-[#F8F7E6] text-[#152B23] pt-24 pb-20 sm:pb-28"
    >
      {/* 1. TOP FULL-WIDTH HERO IMAGE */}
      {hasHeroImage && (
        <div className="w-full h-[260px] sm:h-[380px] md:h-[460px] lg:h-[540px] overflow-hidden px-3 md:px-10 lg:px-20">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover object-center rounded-xl md:rounded-3xl bg-[#152B23]"
          />
        </div>
      )}

      {/* MAIN CONTAINER BELOW HERO IMAGE */}
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-[8%] lg:px-[10%] space-y-8 sm:space-y-10 ${
          hasHeroImage ? "pt-8 sm:pt-12" : "pt-4 sm:pt-6"
        }`}
      >
        {/* 2. BELOW IMAGE: 2/3 WIDTH TITLE & METADATA BLOCK */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#152B23]/75 hover:text-[#A54C2E] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Insights &amp; News</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-block px-3 py-1 rounded-md bg-[#152B23] text-[#84CDA7] font-heading text-[11px] font-extrabold uppercase tracking-wider">
                {post.categoryLabel}
              </span>
              {post.date && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#152B23]/70">
                  <Calendar className="w-3.5 h-3.5 text-[#A54C2E]" />
                  {post.date}
                </span>
              )}
              {post.readTime && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#152B23]/70">
                  <Clock className="w-3.5 h-3.5 text-[#A54C2E]" />
                  {post.readTime}
                </span>
              )}
            </div>

            <h1 className="font-heading text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#152B23] leading-[1.15]">
              {post.title}
            </h1>
          </div>
        </div>

        {/* 3. BELOW TITLE: LEFT 2/3 CONTENT + RIGHT 1/3 STICKY RELATED BLOGS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pt-2 border-t border-[#C8A065]/35">
          {/* LEFT SIDE (2/3 WIDTH -> 8 COLS): SCROLLING ARTICLE CONTENT */}
          <div className="lg:col-span-8 space-y-8 pt-4">
            {/* Lead Summary Box */}
            {post.excerpt && (
              <div className="rounded-xl bg-[#FFFDF7] border-l-4 border-[#152B23] border-y border-r border-[#C8A065]/35 p-5 sm:p-6">
                <p className="text-sm sm:text-base font-medium text-[#152B23]/90 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
            )}

            {/* Article Sections */}
            <div className="space-y-8">
              {sections.map((section, idx) => (
                <section key={idx} className="space-y-4">
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#152B23] leading-snug">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-base text-[#152B23]/80 leading-[1.8]"
                    >
                      {para}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="rounded-xl bg-[#FFFDF7] border border-[#C8A065]/35 p-5 space-y-3">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#152B23]/85 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#152B23] shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Author & Bottom Navigation Card */}
            <div className="pt-6 border-t border-[#C8A065]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#152B23] text-[#84CDA7] flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-heading text-sm font-extrabold text-[#152B23]">
                    {post.author || "Zeelead Academic & Lab Team"}
                  </p>
                  <p className="text-xs text-[#152B23]/65">
                    {post.authorRole ||
                      "Zeelead Institute of Advanced Learning, Manjeri"}
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#152B23] hover:bg-[#84CDA7] text-[#F8F7E6] hover:text-[#152B23] font-heading font-bold text-xs transition-colors"
              >
                <span>Enquire About Courses</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE (1/3 WIDTH -> 4 COLS): STICKY RELATED BLOGS (3 SMALL CARDS) */}
          <aside
            aria-label="Related blogs"
            className="lg:col-span-4 lg:sticky lg:top-24 self-start pt-4 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#C8A065]/40 pb-2.5">
              <h2 className="font-heading text-lg sm:text-xl font-extrabold text-[#152B23]">
                Related Blogs
              </h2>
              <Link
                href="/blogs"
                className="text-xs font-heading font-bold text-[#A54C2E] hover:underline"
              >
                View all
              </Link>
            </div>

            {visibleRelated.length === 0 ? (
              <div className="rounded-xl bg-[#FFFDF7] border border-[#C8A065]/35 p-4 text-xs text-[#152B23]/70">
                No other published articles available yet.
              </div>
            ) : (
              <div className="space-y-3.5">
                {visibleRelated.map((related, idx) => {
                  const isDark = idx % 2 === 0;
                  return (
                    <Link
                      key={related.id}
                      href={`/blogs/${related.slug}`}
                      className={`group block rounded-xl p-3 border transition-all shadow-xs ${
                        isDark
                          ? "bg-[#152B23] text-[#F8F7E6] border-[#C8A065]/35 hover:border-[#84CDA7]"
                          : "bg-[#FFFDF7] text-[#152B23] border-[#C8A065]/35 hover:border-[#152B23]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {related.image && (
                          <div
                            className={`w-20 h-20 rounded-lg overflow-hidden shrink-0 ${
                              isDark ? "bg-[#0D1E18]" : "bg-[#152B23]/5"
                            }`}
                          >
                            <img
                              src={related.image}
                              alt={related.title}
                              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                        )}

                        <div className="min-w-0 flex-1 space-y-1">
                          <span
                            className={`inline-block text-[10px] font-heading font-extrabold uppercase tracking-wider ${
                              isDark ? "text-[#84CDA7]" : "text-[#A54C2E]"
                            }`}
                          >
                            {related.categoryLabel}
                          </span>

                          <h3
                            className={`font-heading text-xs sm:text-sm font-extrabold leading-snug line-clamp-2 transition-colors ${
                              isDark
                                ? "text-[#F8F7E6] group-hover:text-[#84CDA7]"
                                : "text-[#152B23] group-hover:text-[#A54C2E]"
                            }`}
                          >
                            {related.title}
                          </h3>

                          <div
                            className={`flex items-center justify-between text-[11px] pt-0.5 ${
                              isDark ? "text-[#F8F7E6]/65" : "text-[#152B23]/60"
                            }`}
                          >
                            <span>{related.date}</span>
                            <span className="inline-flex items-center gap-0.5 font-heading font-bold">
                              Read
                              <ArrowUpRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}