"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Layers } from "lucide-react";

const TYPED_LINES = {
  eyebrow: "ZEELEAD • OFFLINE CAMPUS LEARNING",
  headlineTop: "Your Growth Starts With You,",
  headlineBottom: "Your Journey Starts With Zeelead",
  subtext:
    "Hands-on technical labs, practical finance & commerce training, and career-focused mentorship in Manjeri.",
};

const LIQUID_COURSES = [
  {
    id: "tech",
    stream: "Practical Hardware & Tech",
    title: "Mobile & Laptop Service Technician",
    duration: "Practical Lab Track",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=80",
    points: ["Chip-level & module diagnostics", "Live repair practice", "Device testing"],
  },
  {
    id: "finance",
    stream: "Applied Commerce & Accounting",
    title: "Finance & Accounting",
    duration: "Career Commerce Track",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80",
    points: ["Bookkeeping & ledgers", "GST & tax compliance", "Business reporting"],
  },
  {
    id: "management",
    stream: "Operations & Leadership",
    title: "Management & Administration",
    duration: "Workplace Track",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    points: ["Operational coordination", "Workplace communication", "Team execution"],
  },
];

function useSimultaneousTyping(texts: Record<string, string>, speed = 26) {
  const [typed, setTyped] = useState<Record<string, string>>(() =>
    Object.keys(texts).reduce((acc, k) => ({ ...acc, [k]: "" }), {})
  );

  useEffect(() => {
    const maxLen = Math.max(...Object.values(texts).map((t) => t.length));
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      const next: Record<string, string> = {};
      for (const [key, full] of Object.entries(texts)) {
        next[key] = full.slice(0, step);
      }
      setTyped(next);
      if (step >= maxLen) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [texts, speed]);

  return typed;
}

export function Hero3() {
  const typed = useSimultaneousTyping(TYPED_LINES, 24);
  const [courseIdx, setCourseIdx] = useState(0);
  const [pourProgress, setPourProgress] = useState(100);

  useEffect(() => {
    const cycle = setInterval(() => {
      setPourProgress(0);
      setCourseIdx((prev) => (prev + 1) % LIQUID_COURSES.length);
    }, 4200);
    return () => clearInterval(cycle);
  }, []);

  useEffect(() => {
    if (pourProgress >= 100) return;
    const raf = requestAnimationFrame(() => {
      setPourProgress((p) => Math.min(100, p + 4));
    });
    return () => cancelAnimationFrame(raf);
  }, [pourProgress]);

  const activeCourse = LIQUID_COURSES[courseIdx];

  return (
    <section
      data-navbar-theme="light"
      className="relative min-h-[100dvh] bg-[#F8F7E6] text-[#152B23] pt-28 pb-12 px-4 sm:px-6 lg:px-8 flex items-center overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Simultaneous Typing Copy */}
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#84CDA7]/25 border border-[#0D5C2F]/20 text-[11px] font-bold uppercase tracking-wider text-[#0D5C2F] min-h-[28px]">
            <Layers className="w-3.5 h-3.5" />
            <span>{typed.eyebrow}</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.08] min-h-[112px] sm:min-h-[132px]">
            <span className="block">{typed.headlineTop}</span>
            <span className="block text-[#0D5C2F] mt-1">
              {typed.headlineBottom}
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#152B23]/80 leading-relaxed max-w-xl min-h-[54px]">
            {typed.subtext}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] text-[#F8F7E6] font-heading font-bold text-xs sm:text-sm transition-colors"
            >
              <CalendarCheck className="w-4 h-4 text-[#84CDA7]" />
              <span>Book Counselling</span>
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C8A065]/50 bg-[#FFFDF7] hover:bg-[#EDD2A2]/30 text-[#152B23] font-heading font-semibold text-xs sm:text-sm transition-colors"
            >
              <span>Explore Courses</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Liquid-Revealed Course Card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl overflow-hidden border border-[#C8A065]/45 bg-[#152B23] text-[#F8F7E6] shadow-xl min-h-[380px] flex flex-col justify-end">
            <div
              style={{
                clipPath: `inset(0 0 ${100 - pourProgress}% 0)`,
                transition: "clip-path 80ms linear",
              }}
              className="relative w-full h-full flex-1 flex flex-col justify-between p-6"
            >
              <img
                src={activeCourse.image}
                alt={activeCourse.title}
                className="absolute inset-0 w-full h-full object-cover opacity-35"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071A10] via-[#152B23]/80 to-[#0D5C2F]/60"
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#84CDA7]/20 border border-[#84CDA7]/40 text-[#84CDA7] text-[10px] font-bold uppercase tracking-wider">
                  {activeCourse.stream}
                </span>
                <span className="text-[11px] font-semibold text-[#EDD2A2]">
                  {activeCourse.duration}
                </span>
              </div>

              <div className="relative z-10 space-y-3 pt-12">
                <h2 className="font-heading text-2xl font-extrabold text-[#F8F7E6]">
                  {activeCourse.title}
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {activeCourse.points.map((pt) => (
                    <span
                      key={pt}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-[#F8F7E6]/10 border border-[#F8F7E6]/15 text-[#F8F7E6]/90"
                    >
                      {pt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}