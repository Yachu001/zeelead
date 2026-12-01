"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { coursesData, type Course } from "@/data/siteData";

const PROGRAMME_IMAGES: Record<string, string> = {
  "mobile-and-laptop-service-technician":
    "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85",
  finance:
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85",
  "management-and-administration":
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85";

const COURSE_LABELS = ["Tech", "Finance", "Management"];

interface OurProgramsSectionProps {
  courses?: Course[];
  headingPrefix?: string;
  headingHighlight?: string;
  description?: string;
}

function WhiteBottomStar({
  className = "w-3 h-3 sm:w-3.5 sm:h-3.5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={`white-star-pulse shrink-0 ${className}`}
    >
      <path
        fill="#FFFFFF"
        d="M16 1 C17.6 10.4 21.6 14.4 31 16 C21.6 17.6 17.6 21.6 16 31 C14.4 21.6 10.4 17.6 1 16 C10.4 14.4 14.4 10.4 16 1 Z"
      />
    </svg>
  );
}

export function OurProgramsSection({
  courses = coursesData,
  headingPrefix = "Our",
  headingHighlight = "Programmes",
  description = "We offer practical, campus-led programmes built around hands-on lab work, real-world tools, and guided skill development. Because we currently focus on three core tracks at our Manjeri campus, this overview gives you a clearer look at how each programme builds job-ready capability and connects classroom learning with real workplace expectations.",
}: OurProgramsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!courses || courses.length === 0) return null;

  const safeIndex = activeIndex < courses.length ? activeIndex : 0;
  const activeCourse = courses[safeIndex];
  const activeImage =
    PROGRAMME_IMAGES[activeCourse.slug] ||
    (activeCourse as Course & { coverImage?: string }).coverImage ||
    FALLBACK_IMAGE;

  const getCourseLabel = (idx: number) =>
    COURSE_LABELS[idx] || courses[idx]?.title || `Track ${idx + 1}`;

  return (
    <section
      id="courses"
      className="w-full py-6 lg:py-3 px-6 sm:px-[8%] lg:px-[5%] "
    >
      <div className="max-w-7xl mx-auto rounded-[28px]  sm:rounded-[32px] text-[#F8F7E6]  bg-white/10 p-5 sm:p-7 lg:p-8 shadow-2xl">
        {/* Top Eyebrow & Heading */}
        <div className="max-w-3xl mb-5 lg:mb-5 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white">
            <Sparkles className="w-3.5 h-3.5 text-[#82f525]" />
            <span>Zeelead Campus Curriculum</span>
          </div>

          <h2 className="font-heading text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.1] text-white">
            {headingPrefix}{" "}
            <span className="inline-block bg-[#82f525]  px-3 py-0.5 rounded-lg -rotate-1">
              {headingHighlight}
            </span>
          </h2>
        </div>

        {/* MOBILE VIEW (< lg): Top 3 pills side by side + plain image card with two small cards vertically stacked on it */}
        <div className="flex flex-col gap-4 lg:hidden">
          <p className="text-xs sm:text-sm text-[#F8F7E6] leading-relaxed">
            {description}
          </p>

          <div className="grid grid-cols-3 gap-2">
            {courses.slice(0, 3).map((course, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-full px-3 py-2 border text-xs font-heading font-bold text-center truncate transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#82f525] border-[#82f525] text-[#071A10] shadow-md"
                      : "bg-white/[0.05] hover:bg-white/[0.09] border-white/15 text-[#F8F7E6]/85"
                  }`}
                >
                   {getCourseLabel(idx)}
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[340px] sm:min-h-[380px] rounded-3xl overflow-hidden border border-white/15 bg-[#152B23] p-4 flex flex-col justify-center gap-3">
            <img
              src={activeImage}
              alt={activeCourse.title}
              className="absolute inset-0 z-0 w-full h-full object-cover object-center grayscale contrast-110 pointer-events-none"
            />

            <Link
              href="/about"
              className="relative z-10 rounded-2xl bg-[#1F2421]/95 hover:bg-[#272D29] border border-white/15 p-3.5 flex items-center justify-between gap-3 shadow-lg transition-colors group"
            >
              <div className="min-w-0">
                <p className="text-[11px] text-[#F8F7E6]/75 leading-snug line-clamp-2">
                  Ever wondered how practical lab training shapes day-one confidence?
                </p>
                <span className="mt-1 inline-block font-heading text-xs sm:text-sm font-bold text-white">
                  See how we work
                </span>
              </div>
              <span className="w-8 h-8 rounded-full border border-white/25 group-hover:border-[#82f525] group-hover:text-[#82f525] flex items-center justify-center text-white transition-colors shrink-0">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              href="/team"
              className="relative z-10 rounded-2xl bg-[#82f525]/95 hover:bg-[#93ff3d] text-[#071A10] p-3.5 flex items-center justify-between gap-3 shadow-lg transition-colors group"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#071A10]/85 leading-snug line-clamp-2">
                  Looking for mentors who guide your skills from classroom to career?
                </p>
                <span className="mt-1 inline-block font-heading text-xs sm:text-sm font-extrabold text-[#071A10]">
                  Meet our Expert
                </span>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#071A10] text-[#82f525] flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* DESKTOP VIEW (lg+): Exact 40% Content | 5% Gap | 30% Image | 5% Gap | 20% Two Cards */}
        <div
          style={{
            gridTemplateColumns: "minmax(0, 45%) minmax(0, 33%) minmax(0, 22%)",
            columnGap: "2%",
          }}
          className="hidden lg:grid w-full items-stretch"
        >
          {/* 40% Content Section */}
          <div className="min-w-0 flex flex-col justify-between  ">
            <p className="text-md xl:text-lg text-[#F8F7E6] leading-relaxed">
              {description}
            </p>

            {courses.slice(0, 3).map((course, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full text-left rounded-full px-5 py-3.5 border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? "bg-[#152B23] border-[#82f525] text-white shadow-lg"
                      : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-[#F8F7E6]/80"
                  }`}
                >
                  <span
                    className={`font-heading text-sm xl:text-base font-bold truncate ${
                      isSelected ? "text-[#82f525]" : "text-white"
                    }`}
                  >
                    {getCourseLabel(idx)}
                  </span>

                  <span
                    className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-[#82f525] text-[#071A10]"
                        : "bg-white/10 text-white"
                    }`}
                  >
                    {isSelected ? (
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 30% Plain Image Section */}
          <div className="min-w-0 relative min-h-[390px] h-[460px] max-h-[460px] rounded-3xl overflow-hidden border border-white/15 bg-[#152B23] group">
            <img
              src={activeImage}
              alt={activeCourse.title}
              className="w-full h-full object-cover object-center grayscale contrast-110 group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* 20% Two Stacked Cards Section — Equal height matching center image section */}
          <div className="min-w-0 flex flex-col gap-3.5 h-[460px] max-h-[460px]">
            <Link
              href="/about"
              className="flex-1 min-h-0 rounded-3xl bg-[#1F2421] hover:bg-[#272D29] border border-white/10 p-4 flex flex-col justify-between transition-colors group"
            >
              <p className="text-sm text-[#F8F7E6]/75 leading-relaxed line-clamp-3">
                Ever wondered how practical lab training shapes day-one confidence?
              </p>

              <div className="mt-3 flex items-end justify-between gap-2">
                <span className="font-heading text-sm xl:text-base font-bold text-white leading-tight">
                  See how
                  <span className="block">we work</span>
                </span>
                <span className="w-8 h-8 rounded-full border border-white/25 group-hover:border-[#82f525] group-hover:text-[#82f525] flex items-center justify-center text-white transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            <Link
              href="/team"
              className="flex-1 min-h-0 rounded-3xl bg-[#82f525] hover:bg-[#93ff3d] text-[#071A10] p-4 flex flex-col justify-between transition-colors group"
            >
              <p className="text-sm font-medium text-[#071A10]/85 leading-relaxed line-clamp-3">
                Looking for mentors who guide your skills from classroom to career?
              </p>

              <div className="mt-3 flex items-end justify-between gap-2">
                <span className="font-heading text-sm xl:text-base font-extrabold text-[#071A10] leading-tight">
                  Meet our
                  <span className="block">Expert</span>
                </span>
                <span className="w-8 h-8 rounded-full bg-[#071A10] text-[#82f525] flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
      {/* Nearly Full-Width Bottom Line with Centered White Star */}
        <div className="w-full mt-3.5 sm:mt-20 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/45" />
          <WhiteBottomStar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          <div className="h-px flex-1 bg-white/45" />
        </div>
    </section>
  );
}