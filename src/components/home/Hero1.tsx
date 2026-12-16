"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  Sparkles,
  Wrench,
  Landmark,
  Briefcase,
} from "lucide-react";

const COURSE_ITEMS = [
  {
    id: "tech",
    tag: "Track 01 • Practical Lab",
    title: "Mobile & Laptop Service Technician",
    detail: "Hands-on diagnostics, component repair & real device servicing.",
    icon: Wrench,
  },
  {
    id: "finance",
    tag: "Track 02 • Applied Commerce",
    title: "Finance & Accounting",
    detail: "Practical bookkeeping, taxation workflows & financial reporting.",
    icon: Landmark,
  },
  {
    id: "management",
    tag: "Track 03 • Operations",
    title: "Management & Administration",
    detail: "Workplace coordination, office systems & team leadership.",
    icon: Briefcase,
  },
];

function BrandStarburst({ className = "w-14 h-14" }: { className?: string }) {
  const rays = Array.from({ length: 18 }, (_, i) => i * 20);
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      {rays.map((angle) => (
        <line
          key={angle}
          x1="50"
          y1="22"
          x2="50"
          y2="6"
          stroke="#84CDA7"
          strokeWidth="4.5"
          strokeLinecap="round"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="10" fill="#EDD2A2" fillOpacity="0.45" />
    </svg>
  );
}

export function Hero1() {
  const [activeCourseIndex, setActiveCourseIndex] = useState(0);
  const [charBottomOffset, setCharBottomOffset] = useState<number | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCourseIndex((prev) => (prev + 1) % COURSE_ITEMS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateClip = () => {
      const frame = frameRef.current;
      const img = imgRef.current;
      if (!frame || !img) return;
      const frameRect = frame.getBoundingClientRect();
      const imgRect = img.getBoundingClientRect();
      const bottomGap = Math.max(0, frameRect.bottom - imgRect.bottom);
      setCharBottomOffset(bottomGap);
    };

    updateClip();
    window.addEventListener("resize", updateClip);
    const imgEl = imgRef.current;
    imgEl?.addEventListener("load", updateClip);

    return () => {
      window.removeEventListener("resize", updateClip);
      imgEl?.removeEventListener("load", updateClip);
    };
  }, []);

  const currentCourse = COURSE_ITEMS[activeCourseIndex];
  const ActiveIcon = currentCourse.icon;

  return (
    <section className="relative min-h-[100dvh] lg:h-screen lg:max-h-[100dvh] bg-[#F8F7E6] text-[#152B23] overflow-hidden pt-28 pb-0 rounded-b-[32px] sm:rounded-b-[48px] shadow-sm flex flex-col justify-between">
      {/* Shimmer / Glare Keyframes for Animated Brand Text */}
      <style jsx>{`
        @keyframes zeeleadGlare {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }
        .zeelead-glare-text {
          background-image: linear-gradient(
            110deg,
            #152b23 0%,
            #84cda7 35%,
            #c8a065 55%,
            #a54c2e 75%,
            #152b23 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: zeeleadGlare 3.8s linear infinite;
        }
      `}</style>

      {/* 1. TOP CENTER HEADLINE */}
      <div className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full shrink-0">
        <div className="relative max-w-4xl mx-auto text-center">
          {/* Logo on mobile only (desktop logo lives in the intro block) */}
          <motion.img
            src="/images/logodark.png"
            alt="Zeelead – Institute of Advanced Learning"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="sm:hidden mx-auto mb-3 h-7 w-auto select-none"
          />

          <BrandStarburst className="hidden sm:block w-12 h-12 lg:w-14 lg:h-14 absolute -left-8 lg:-left-14 -top-2 select-none pointer-events-none" />

          <h1
            style={{ fontSize: "clamp(1.35rem, 4.2dvh, 3.375rem)" }}
            className="font-heading sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-[#152B23]"
          >
            <motion.span
              initial={{ opacity: 0, x: -70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Your Growth Starts With You,
            </motion.span>

            <motion.span
              initial={{ opacity: 0, x: 70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1.25,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block mt-0.5 sm:mt-1"
            >
              Your Journey Starts With{" "}
              <span className="zeelead-glare-text inline-block">Zeelead</span>
              <span className="inline-flex flex-col justify-center gap-1 ml-1.5 sm:ml-2 align-middle">
                <span className="w-4 sm:w-5 h-1 rounded-full bg-[#84CDA7] rotate-12" />
                <span className="w-5 sm:w-6 h-1 rounded-full bg-[#C8A065] -rotate-6" />
              </span>
            </motion.span>
          </h1>
        </div>
      </div>

      {/* MAIN BODY */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full lg:flex-1 flex flex-col lg:grid lg:grid-cols-12 gap-3 lg:gap-4 items-center lg:items-end lg:min-h-0 pt-2 sm:pt-3 lg:pt-0">
        {/* 2. ENLARGED CHARACTER IMAGE + CIRCLE SHADE (Flush Bottom, No Gap to Buttons) */}
        <div className="order-1 lg:order-2 lg:col-span-4 relative w-full flex items-end justify-center lg:h-full lg:self-end pb-0">
          <div
            ref={frameRef}
            className="relative flex items-end justify-center w-full sm:w-auto h-[22.5rem] sm:h-[27.5rem] md:h-[31.5rem] lg:h-[88vh] lg:max-h-[88vh]"
          >
            {/* Circle Shade clipped at the bottom of the character image */}
            <div
              aria-hidden="true"
              style={{
                top: "25%",
                backgroundImage:
                  "radial-gradient(circle at 50% 42%, rgba(237, 210, 162, 0.55), rgba(132, 205, 167, 0.28) 68%, rgba(248, 247, 230, 0.1) 100%)",
                clipPath:
                  charBottomOffset !== null
                    ? `inset(0px 0px ${charBottomOffset}px 0px)`
                    : undefined,
              }}
              className="hidden sm:block xl:[clip-path:none!important] absolute left-1/2 -translate-x-1/2 h-[115%] lg:h-[108%] aspect-square max-w-none rounded-full z-[5] pointer-events-none"
            />

            {/* Character Image */}
            <motion.img
              ref={imgRef}
              src="/images/person1.webp"
              alt="Zeelead learner"
              initial={{ opacity: 0, y: -150 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.4,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 w-full sm:w-auto h-full max-w-none object-contain object-bottom block select-none pointer-events-none"
            />
          </div>
        </div>

        {/* MOBILE BUTTON DOCK (Directly meeting bottom of image with zero gap) */}
        <div className="order-2 sm:hidden relative z-30 flex justify-center w-full -mt-4 pb-1">
          <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#F8F7E6]/90 backdrop-blur-md border border-[#152B23]/15 shadow-md">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#152B23] font-heading font-bold text-xs px-4 py-2 rounded-full transition-colors whitespace-nowrap"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Book Counselling</span>
            </Link>

            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 bg-[#152B23]/5 hover:bg-[#152B23]/10 text-[#152B23] font-heading font-semibold text-xs px-4 py-2 rounded-full transition-colors whitespace-nowrap"
            >
              <span>Explore Courses</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* INTRO + COURSE CARDS WRAPPER */}
        <div
          style={{ maxHeight: "clamp(18rem, 42dvh, 32rem)" }}
          className="flex relative z-20 order-3 lg:contents w-full flex-col sm:grid sm:grid-cols-2 gap-4 sm:gap-5 items-stretch sm:items-center overflow-y-auto sm:overflow-visible pb-4 sm:pb-0"
        >
          {/* 3. ZEELEAD INTRO + DESCRIPTION + KNOW MORE / CONTACT BUTTONS */}
          <div className="hidden sm:flex relative z-20 lg:order-1 lg:col-span-4 w-full flex-col items-start md:items-center lg:items-start lg:self-center space-y-3 text-left md:text-center lg:text-left lg:pb-12 rounded-2xl md:p-4 lg:p-0 bg-[#F8F7E6]/80 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none">
            <div className="flex flex-col items-start md:items-center lg:items-start gap-2">
              <img
                src="/images/logodark.png"
                alt="Zeelead – Institute of Advanced Learning"
                className="h-10 md:h-12 lg:h-14 w-auto select-none"
              />
              <div className="inline-flex items-center gap-1.5 text-[11px] md:text-xs font-bold uppercase tracking-wider text-[#152B23]/80">
                <Sparkles className="w-3.5 h-3.5 text-[#A54C2E]" />
                <span>Lead Beyond Limits</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm lg:text-[15px] text-[#152B23]/85 leading-relaxed w-full md:max-w-sm lg:max-w-xs">
              Zeelead is a practical learning institute focused on real-world
              skills, hands-on practice, and guided career growth—your growth
              starts with you, your journey starts with us.
            </p>

            <div className="flex flex-col sm:flex-row md:justify-center lg:justify-start items-stretch sm:items-center gap-2.5 pt-1 w-full md:w-auto">
              <Link
                href="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#152B23] hover:bg-[#A54C2E] text-[#F8F7E6] text-xs sm:text-sm font-heading font-semibold transition-colors whitespace-nowrap"
              >
                <span>Know More</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#84CDA7]" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto items-center justify-center px-5 py-2.5 rounded-full border border-[#C8A065]/45 bg-[#F8F7E6]/85 backdrop-blur-md hover:bg-[#EDD2A2]/35 text-xs sm:text-sm font-heading font-semibold text-[#152B23] transition-colors whitespace-nowrap"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* 4. ANIMATED COURSE CARDS ONE BY ONE */}
          <div className="relative z-20 lg:order-3 lg:col-span-4 w-full flex flex-col items-stretch sm:items-center lg:items-end lg:self-center text-left lg:text-right space-y-2.5 lg:space-y-3 lg:pb-12">
            <div className="flex items-center justify-between sm:justify-center lg:justify-end gap-2 w-full sm:max-w-sm lg:max-w-xs text-[11px] md:text-xs font-bold uppercase tracking-wider text-[#152B23]/70">
              <span>Featured Courses</span>
              <span className="text-[#A54C2E]">
                0{activeCourseIndex + 1} / 0{COURSE_ITEMS.length}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentCourse.id}
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden w-full sm:max-w-sm lg:max-w-xs rounded-2xl bg-gradient-to-br from-[#F8F7E6] via-[#EDD2A2]/35 to-[#84CDA7]/20 backdrop-blur-md border border-[#C8A065]/45 hover:border-[#A54C2E]/60 p-3.5 sm:p-4 shadow-sm hover:shadow-md transition-all text-left space-y-1.5 sm:space-y-2"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none -right-8 -top-8 w-28 h-28 rounded-full bg-[#84CDA7]/30 blur-2xl absolute"
                />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#A54C2E]">
                    {currentCourse.tag}
                  </span>
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#152B23] border border-[#84CDA7]/45 flex items-center justify-center text-[#84CDA7] shadow-2xs">
                    <ActiveIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </span>
                </div>

                <p className="relative z-10 font-heading text-sm sm:text-base lg:text-lg font-extrabold text-[#152B23] leading-snug">
                  {currentCourse.title}
                </p>

                <p className="relative z-10 text-xs text-[#152B23]/80 leading-relaxed">
                  {currentCourse.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Step Indicators for the 3 Courses */}
            <div className="flex items-center justify-center lg:justify-end gap-1.5 pt-0.5">
              {COURSE_ITEMS.map((item, idx) => {
                const active = idx === activeCourseIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveCourseIndex(idx)}
                    aria-label={`Show ${item.title}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      active
                        ? "w-6 bg-[#152B23]"
                        : "w-2 bg-[#152B23]/25 hover:bg-[#152B23]/50"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM GLASS BUTTON DOCK ON SM+ (Flush with bottom of character image) */}
      <div className="hidden sm:flex relative z-30 justify-center px-4 pb-4 sm:pb-6 pt-0 shrink-0">
        <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#F8F7E6]/65 backdrop-blur-md border border-[#C8A065]/40 shadow-md">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#152B23] font-heading font-bold text-xs px-4 py-2 rounded-full transition-colors whitespace-nowrap"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Book Counselling</span>
          </Link>

          <Link
            href="/#courses"
            className="inline-flex items-center gap-1.5 bg-[#F8F7E6]/60 hover:bg-[#EDD2A2]/35 text-[#152B23] font-heading font-semibold text-xs px-4 py-2 rounded-full transition-colors whitespace-nowrap"
          >
            <span>Explore Courses</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}