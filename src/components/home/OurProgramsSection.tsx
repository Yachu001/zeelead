"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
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

// Ordered to match the 3 core tracks (Tech -> Management -> Finance or mapped by slug/index)
const SCHOOL_CAPSULES = [
  "Zeelead Tech School",
  "Zeelead Management School",
  "Zeelead Finance School",
];

const MENTOR_TRACK_PARAMS: Record<string, string> = {
  "mobile-and-laptop-service-technician": "Mobile & Laptop Service",
  "management-and-administration": "Management & Admin",
  finance: "Finance & Accounting",
};

interface OurProgramsSectionProps {
  courses?: Course[];
  headingPrefix?: string;
  headingHighlight?: string;
  description?: string;
}

function BrandBottomStar({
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
        fill="#C8A065"
        d="M16 1 C17.6 10.4 21.6 14.4 31 16 C21.6 17.6 17.6 21.6 16 31 C14.4 21.6 10.4 17.6 1 16 C10.4 14.4 14.4 10.4 16 1 Z"
      />
    </svg>
  );
}

export function OurProgramsSection({
  courses = coursesData,
  headingPrefix = "Our",
  headingHighlight = "Programmes",
  description = "Practical, campus-led programmes built around hands-on lab work, real tools, and guided career skills at our Manjeri campus.",
}: OurProgramsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "center 45%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.9,
  });

  // 2nd section: Image slides out from behind the left content section to its center position
  const imageX = useTransform(smoothProgress, [0.1, 0.65], [-210, 0]);
  const imageOpacity = useTransform(smoothProgress, [0.12, 0.55], [0, 1]);

  // 3rd section: Bottom card emerges from behind the top card downward into position
  const bottomCardY = useTransform(smoothProgress, [0.42, 0.95], [-130, 0]);
  const bottomCardOpacity = useTransform(smoothProgress, [0.45, 0.9], [0, 1]);

  if (!courses || courses.length === 0) return null;

  // Order courses as Tech, Management, Finance when matching known slugs
  const orderedCourses = [...courses].sort((a, b) => {
    const order = [
      "mobile-and-laptop-service-technician",
      "management-and-administration",
      "finance",
    ];
    const ia = order.indexOf(a.slug);
    const ib = order.indexOf(b.slug);
    if (ia === -1 && ib === -1) return 0;
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

  const safeIndex = activeIndex < orderedCourses.length ? activeIndex : 0;
  const activeCourse = orderedCourses[safeIndex];
  const activeSchoolLabel =
    SCHOOL_CAPSULES[safeIndex] || activeCourse.title;
  const activeImage =
    PROGRAMME_IMAGES[activeCourse.slug] ||
    (activeCourse as Course & { coverImage?: string }).coverImage ||
    FALLBACK_IMAGE;

  const mentorTrack =
    MENTOR_TRACK_PARAMS[activeCourse.slug] || activeCourse.category;
  const mentorHref = `/#meet-our-mentors?track=${encodeURIComponent(
    mentorTrack
  )}`;

  return (
    <section
      ref={sectionRef}
      id="courses"
      data-navbar-theme="light"
      className="w-full py-12 lg:py-16  px-5 sm:px-[7%] lg:px-[6%] bg-[#F8F7E6] text-[#152B23] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto rounded-[28px] sm:rounded-[32px] bg-[#FFFDF7] border border-[#C8A065]/35 text-[#152B23] p-5 sm:p-7 lg:p-8 shadow-lg">
        {/* MOBILE VIEW (< lg) */}
        <div className="flex flex-col gap-4 lg:hidden">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#A54C2E]">
              <Sparkles className="w-3.5 h-3.5 text-[#152B23]" />
              <span>Zeelead Campus Curriculum</span>
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight leading-[1.1] text-[#152B23]">
              {headingPrefix}{" "}
              <span className="inline-block bg-[#84CDA7] text-[#152B23] px-3 py-0.5 rounded-lg -rotate-1">
                {headingHighlight}
              </span>
            </h2>

            <p className="text-xs text-[#152B23]/80 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            {orderedCourses.slice(0, 3).map((course, idx) => {
              const isSelected = idx === safeIndex;
              const label = SCHOOL_CAPSULES[idx] || course.title;
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full rounded-full px-4 py-2 border text-xs font-heading font-bold text-left flex items-center justify-between gap-2 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#152B23] border-[#152B23] text-[#F8F7E6] shadow-sm"
                      : "bg-[#F8F7E6] hover:bg-[#EDD2A2]/35 border-[#C8A065]/35 text-[#152B23]"
                  }`}
                >
                  <span className="truncate">{label}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[320px] sm:min-h-[360px] rounded-3xl overflow-hidden border border-[#C8A065]/35 bg-[#F8F7E6] p-4 flex flex-col justify-center gap-3">
            <img
              src={activeImage}
              alt={activeCourse.title}
              className="absolute inset-0 z-0 w-full h-full object-cover object-center grayscale contrast-105 pointer-events-none"
            />

            <Link
              href={`/courses/${activeCourse.slug}`}
              className="relative z-10 rounded-2xl bg-[#F8F7E6]/95 hover:bg-[#EDD2A2] text-[#152B23] border border-[#C8A065]/40 p-3.5 flex items-center justify-between gap-3 shadow-md transition-colors group"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#A54C2E]">
                  {activeSchoolLabel}
                </p>
                <p className="font-heading text-xs sm:text-sm font-bold text-[#152B23] truncate">
                  {activeCourse.title}
                </p>
                <p className="text-[11px] text-[#152B23]/80 leading-snug line-clamp-2 mt-0.5">
                  {activeCourse.shortDescription}
                </p>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#152B23] text-[#84CDA7] flex items-center justify-center shrink-0">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              href="/#meet-our-team"
              className="relative z-10 rounded-2xl bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#152B23] p-3.5 flex items-center justify-between gap-3 shadow-md transition-colors group"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#152B23]/85 leading-snug line-clamp-2">
                  Mentors guiding {activeSchoolLabel} learners
                </p>
                <span className="mt-1 inline-block font-heading text-xs sm:text-sm font-extrabold text-[#152B23]">
                  Meet our Expert
                </span>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#152B23] text-[#84CDA7] flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* DESKTOP VIEW (lg+):
            1. First Section (z-20): Title + Description + 3 School Capsules
            2. Second Section (z-10): Image slides from behind first section to position
            3. Third Section: Top Card (course-related) + Bottom Card (Meet our Expert -> course mentors) */}
        <div
          style={{
            gridTemplateColumns: "minmax(0, 42%) minmax(0, 32%) minmax(0, 22%)",
            columnGap: "2%",
          }}
          className="hidden lg:grid w-full items-stretch"
        >
          {/* 1. FIRST SECTION: Title + Description Below + 3 School Capsules Below */}
          <div className="relative z-20 min-w-0 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#A54C2E]">
                <Sparkles className="w-3.5 h-3.5 text-[#152B23]" />
                <span>Zeelead Campus Curriculum</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight leading-[1.1] text-[#152B23]">
                {headingPrefix}{" "}
                <span className="inline-block bg-[#84CDA7] text-[#152B23] px-3 py-0.5 rounded-lg -rotate-1">
                  {headingHighlight}
                </span>
              </h2>

              <p className="text-xs xl:text-sm text-[#152B23]/80 leading-relaxed max-w-md">
                {description}
              </p>
            </div>

            {/* 3 Capsules: Zeelead Tech School, Zeelead Management School, Zeelead Finance School */}
            <div className="w-full max-w-sm flex flex-col gap-2 pt-2">
              {orderedCourses.slice(0, 3).map((course, idx) => {
                const isSelected = idx === safeIndex;
                const label = SCHOOL_CAPSULES[idx] || course.title;
                return (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`w-full text-left rounded-full px-4 py-2 border transition-all duration-200 flex items-center justify-between gap-2 cursor-pointer ${
                      isSelected
                        ? "bg-[#152B23] border-[#152B23] text-[#F8F7E6] shadow-md"
                        : "bg-[#F8F7E6] hover:bg-[#EDD2A2]/45 border-[#C8A065]/35 text-[#152B23]"
                    }`}
                  >
                    <span
                      className={`font-heading text-xs xl:text-sm font-bold truncate ${
                        isSelected ? "text-[#84CDA7]" : "text-[#152B23]"
                      }`}
                    >
                      {label}
                    </span>

                    <span
                      className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center transition-colors ${
                        isSelected
                          ? "bg-[#84CDA7] text-[#152B23]"
                          : "bg-[#152B23]/10 text-[#152B23]"
                      }`}
                    >
                      {isSelected ? (
                        <ArrowUpRight className="w-3 h-3" />
                      ) : (
                        <ArrowRight className="w-3 h-3" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. SECOND SECTION: Image Slides Out From Behind First Section To Position */}
          <motion.div
            style={{ x: imageX, opacity: imageOpacity }}
            className="relative z-10 min-w-0 min-h-[380px] h-[440px] max-h-[440px] rounded-3xl overflow-hidden border border-[#C8A065]/35 bg-[#F8F7E6] group will-change-transform"
          >
            <img
              src={activeImage}
              alt={activeCourse.title}
              className="w-full h-full object-cover object-center grayscale contrast-105 group-hover:scale-105 transition-transform duration-500"
            />
          </motion.div>

          {/* 3. THIRD SECTION: Top Card (Selected Course) + Bottom Card (Meet our Expert -> Selected Course Mentors) */}
          <div className="relative min-w-0 flex flex-col gap-3.5 h-[440px] max-h-[440px]">
            {/* Top Card: Content Related to Selected Course */}
            <Link
              href={`/courses/${activeCourse.slug}`}
              className="relative z-20 flex-1 min-h-0 rounded-3xl bg-[#F8F7E6] hover:bg-[#EDD2A2]/45 text-[#152B23] border border-[#C8A065]/35 p-4 flex flex-col justify-between transition-colors group"
            >
              <div className="space-y-1.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#A54C2E] truncate">
                  {activeSchoolLabel} • {activeCourse.duration}
                </span>
                <p className="text-xs text-[#152B23]/80 leading-relaxed line-clamp-3">
                  {activeCourse.shortDescription}
                </p>
              </div>

              <div className="mt-3 flex items-end justify-between gap-2">
                <span className="font-heading text-sm font-bold text-[#152B23] leading-tight line-clamp-2">
                  {activeCourse.title}
                </span>
                <span className="w-8 h-8 rounded-full border border-[#152B23]/25 group-hover:bg-[#84CDA7] group-hover:border-[#84CDA7] flex items-center justify-center text-[#152B23] transition-colors shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            {/* Bottom Card: Emerges from behind top card & redirects to current course mentors section */}
            <motion.div
              style={{ y: bottomCardY, opacity: bottomCardOpacity }}
              className="relative z-10 flex-1 min-h-0 will-change-transform"
            >
              <Link
                href="/#meet-our-team"
                className="h-full w-full rounded-3xl bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#152B23] border border-[#C8A065]/35 p-4 flex flex-col justify-between transition-colors group"
              >
                <p className="text-xs font-medium text-[#152B23]/85 leading-relaxed line-clamp-3">
                  Connect with mentors leading {activeSchoolLabel} at our campus.
                </p>

                <div className="mt-3 flex items-end justify-between gap-2">
                  <span className="font-heading text-sm font-extrabold text-[#152B23] leading-tight">
                    Meet our
                    <span className="block">Expert</span>
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#152B23] text-[#84CDA7] flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Nearly Full-Width Bottom Line with Centered Brand Star */}
      <div className="w-full mt-8 sm:mt-12 flex items-center gap-3">
        <div className="h-px flex-1 bg-[#C8A065]/40" />
        <BrandBottomStar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
        <div className="h-px flex-1 bg-[#C8A065]/40" />
      </div>
    </section>
  );
}