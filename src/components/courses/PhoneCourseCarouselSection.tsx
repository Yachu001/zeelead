"use client";

import { useRef, useState } from "react";
import type { PointerEvent, WheelEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wifi,
} from "lucide-react";

export interface CoursePhoneSlide {
  id: string;
  step: string;
  screenBadge: string;
  title: string;
  headline: string;
  summary: string;
  highlights: string[];
  tag: string;
  icon: "structure" | "eligibility" | "recognition" | "lab";
}

const DEFAULT_PHONE_SLIDES: CoursePhoneSlide[] = [
  {
    id: "program-structure",
    step: "01",
    screenBadge: "PROGRAM STRUCTURE",
    title: "Structured Practical Track",
    headline: "8 Months Class + 4 Months Internship + 12 Months OJT",
    summary:
      "Progress step-by-step from foundational bench work to guided industry exposure and supervised on-the-job training.",
    highlights: [
      "8 Months Classroom & Lab Bench Sprints",
      "4 Months Structured Internship Experience",
      "12 Months On-the-Job Training (OJT)",
    ],
    tag: "FULL PROGRESSION",
    icon: "structure",
  },
  {
    id: "eligibility",
    step: "02",
    screenBadge: "ELIGIBILITY",
    title: "Open Entry Criteria",
    headline: "10th or +2 Pass (Any Stream) • Age 17+",
    summary:
      "Designed to be accessible to newcomers without requiring prior electronics or hardware repair background.",
    highlights: [
      "10th Pass, +2 Pass (Any Stream) or Above",
      "Age 17 Years and Above",
      "Beginner-friendly tool & safety onboarding",
    ],
    tag: "BEGINNER FRIENDLY",
    icon: "eligibility",
  },
  {
    id: "recognition",
    step: "03",
    screenBadge: "RECOGNITION",
    title: "Verified Credentials",
    headline: "Course Completion & Practical Skill Record",
    summary:
      "Document your completed modules, bench diagnostics, and practical evaluation milestones.",
    highlights: [
      "Zeelead Course Completion Certificate",
      "Lab Skill & Diagnostic Assessment Summary",
      "Practical Bench & Workflow Portfolio",
    ],
    tag: "CERTIFIED TRACK",
    icon: "recognition",
  },
  {
    id: "campus-lab",
    step: "04",
    screenBadge: "OFFLINE BENCH",
    title: "Manjeri Campus Lab",
    headline: "100% Hands-On Bench & Instrument Practice",
    summary:
      "Train directly with multimeters, DC power supplies, rework stations, schematics, and guided mentor review.",
    highlights: [
      "In-Person Lab Benches at Manjeri Campus",
      "Direct Mentor Feedback on Every Stage",
      "Real Fault-Finding & Rework Checkpoints",
    ],
    tag: "MANJERI CAMPUS",
    icon: "lab",
  },
];

interface PhoneCourseCarouselSectionProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  slides?: CoursePhoneSlide[];
}

function renderSlideIcon(icon: CoursePhoneSlide["icon"]) {
  switch (icon) {
    case "structure":
      return <Clock className="h-4 w-4" aria-hidden="true" />;
    case "eligibility":
      return <GraduationCap className="h-4 w-4" aria-hidden="true" />;
    case "recognition":
      return <Award className="h-4 w-4" aria-hidden="true" />;
    case "lab":
      return <MapPin className="h-4 w-4" aria-hidden="true" />;
  }
}

export function PhoneCourseCarouselSection({
  eyebrow = "COURSE HIGHLIGHTS IN DETAIL",
  heading = "Inside the Programme, One Screen at a Time",
  description = "Swipe, scroll inside the phone screen, or use the step controls on the left to inspect how the programme is structured, who can join, and what recognition you earn.",
  ctaLabel = "Book Counselling",
  ctaHref = "/contact",
  slides = DEFAULT_PHONE_SLIDES,
}: PhoneCourseCarouselSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const dragStartY = useRef<number | null>(null);
  const dragStartX = useRef<number | null>(null);
  const wheelLockRef = useRef<number>(0);

  const total = slides.length;
  const currentSlide = slides[activeIndex];

  const goToIndex = (nextIdx: number, dir?: 1 | -1) => {
    const normalized = ((nextIdx % total) + total) % total;
    if (normalized === activeIndex) return;
    setDirection(dir ?? (normalized > activeIndex ? 1 : -1));
    setActiveIndex(normalized);
  };

  const goNext = () => goToIndex(activeIndex + 1, 1);
  const goPrev = () => goToIndex(activeIndex - 1, -1);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragStartY.current = e.clientY;
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartY.current === null || dragStartX.current === null) return;
    const dy = e.clientY - dragStartY.current;
    const dx = e.clientX - dragStartX.current;
    dragStartY.current = null;
    dragStartX.current = null;

    const threshold = 36;
    if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > threshold) {
      if (dy < 0) goNext();
      else goPrev();
    } else if (Math.abs(dx) > threshold) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - wheelLockRef.current < 420) return;
    const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 18) return;
    wheelLockRef.current = now;
    if (delta > 0) goNext();
    else goPrev();
  };

  return (
    <section
      id="course-phone-carousel"
      data-navbar-theme="light"
      aria-labelledby="phone-carousel-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8F7E6] via-[#F5F3E8] to-[#F8F7E6] text-[#152B23] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-y border-[#C8A065]/30"
    >
      {/* Subtle Light-Theme Ambient Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#84CDA7]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 h-80 w-80 rounded-full bg-[#EDD2A2]/35 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Stacked on small screens, 2-column (Left Smartphone, Right Content) on lg+ */}
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* LEFT COLUMN (On Desktop): REALISTIC SMARTPHONE WITH INSIDE-SCREEN CAROUSEL */}
          <div className="w-full lg:col-span-5 flex flex-col items-center">
            {/* Realistic Smartphone Outer Bezel + Side Hardware Buttons */}
            <div className="relative mx-auto w-[290px] sm:w-[320px]">
              {/* Left Mute & Volume Buttons */}
              <div
                aria-hidden="true"
                className="absolute -left-[5px] top-24 h-6 w-[5px] rounded-l-md bg-[#2A3D34]"
              />
              <div
                aria-hidden="true"
                className="absolute -left-[5px] top-36 h-11 w-[5px] rounded-l-md bg-[#2A3D34]"
              />
              <div
                aria-hidden="true"
                className="absolute -left-[5px] top-50 h-11 w-[5px] rounded-l-md bg-[#2A3D34]"
              />
              {/* Right Power Button */}
              <div
                aria-hidden="true"
                className="absolute -right-[5px] top-40 h-14 w-[5px] rounded-r-md bg-[#2A3D34]"
              />

              {/* Metallic Chassis & Glass Bezel */}
              <div className="rounded-[3rem] border-[4px] border-[#263A31] bg-gradient-to-b from-[#1E3329] via-[#152B23] to-[#0B1913] p-2.5 shadow-[0_28px_65px_rgba(21,43,35,0.28),inset_0_0_0_1.5px_rgba(200,160,101,0.35)]">
                {/* Inside Screen Viewport (Swipe / Scroll / Click) */}
                <div
                  role="region"
                  aria-roledescription="carousel"
                  aria-label="Course details inside smartphone screen"
                  onPointerDown={handlePointerDown}
                  onPointerUp={handlePointerUp}
                  onWheel={handleWheel}
                  className="relative h-[500px] sm:h-[530px] w-full overflow-hidden rounded-[2.35rem] bg-[#FFFDF7] text-[#152B23] select-none touch-pan-x flex flex-col justify-between border border-[#152B23]/15"
                >
                  {/* Dynamic Island / Speaker Bar */}
                  <div className="relative z-20 flex items-center justify-between px-5 pt-3 pb-2 bg-[#FFFDF7]/95 backdrop-blur-xs border-b border-[#C8A065]/20">
                    <span className="font-mono text-[11px] font-bold text-[#152B23]">
                      9:41
                    </span>

                    <div className="flex h-5 w-24 items-center justify-between rounded-full bg-[#071A10] px-2.5 shadow-inner">
                      <span className="h-1 w-9 rounded-full bg-white/25" />
                      <span className="h-2 w-2 rounded-full bg-[#84CDA7]" />
                    </div>

                    <div className="flex items-center gap-1 text-[#152B23]">
                      <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="inline-block h-2.5 w-4 rounded-[3px] border border-[#152B23] p-[1px]">
                        <span className="block h-full w-full rounded-[1px] bg-[#0D5C2F]" />
                      </span>
                    </div>
                  </div>

                  {/* Screen Progress Segments */}
                  <div className="relative z-20 grid grid-cols-4 gap-1.5 px-4 pt-2">
                    {slides.map((s, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => goToIndex(idx)}
                          aria-label={`View screen ${idx + 1}: ${s.title}`}
                          className="group py-1 cursor-pointer"
                        >
                          <span
                            className={`block h-1.5 w-full rounded-full transition-all duration-300 ${
                              active
                                ? "bg-[#0D5C2F]"
                                : "bg-[#152B23]/15 group-hover:bg-[#C8A065]/60"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Animated Slide Body Inside Screen */}
                  <div className="relative flex-1 overflow-hidden px-4 py-3">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.div
                        key={currentSlide.id}
                        custom={direction}
                        initial={{
                          opacity: 0,
                          y: direction > 0 ? 44 : -44,
                          scale: 0.97,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1,
                        }}
                        exit={{
                          opacity: 0,
                          y: direction > 0 ? -44 : 44,
                          scale: 0.97,
                        }}
                        transition={{
                          duration: 0.42,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex h-full flex-col justify-between rounded-2xl border border-[#C8A065]/35 bg-gradient-to-b from-[#F8F7E6] via-[#FFFDF7] to-[#F5F3E8] p-4 shadow-xs"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#152B23] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#84CDA7]">
                              {renderSlideIcon(currentSlide.icon)}
                              <span>
                                {currentSlide.step} • {currentSlide.screenBadge}
                              </span>
                            </span>
                            <span className="rounded-full bg-[#EDD2A2]/55 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#A54C2E]">
                              {currentSlide.tag}
                            </span>
                          </div>

                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#A54C2E]">
                              {currentSlide.title}
                            </p>
                            <h3 className="mt-1 font-heading text-base sm:text-lg font-extrabold leading-snug text-[#152B23]">
                              {currentSlide.headline}
                            </h3>
                          </div>

                          <p className="text-xs leading-relaxed text-[#152B23]/75">
                            {currentSlide.summary}
                          </p>

                          <ul className="space-y-2 pt-1 border-t border-[#C8A065]/25">
                            {currentSlide.highlights.map((pt) => (
                              <li
                                key={pt}
                                className="flex items-start gap-2 text-xs font-medium text-[#152B23]"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D5C2F]"
                                  aria-hidden="true"
                                />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#152B23]/55">
                          <span>Swipe or scroll screen</span>
                          <span className="text-[#0D5C2F]">
                            {activeIndex + 1} / {total}
                          </span>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Inside-Screen Up/Down Step Controls & Gesture Pill */}
                  <div className="relative z-20 flex flex-col items-center gap-1.5 px-4 pb-2.5 pt-1 bg-[#FFFDF7]/95 border-t border-[#C8A065]/20">
                    <div className="flex w-full items-center justify-between">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous course detail screen"
                        className="inline-flex items-center gap-1 rounded-full border border-[#C8A065]/50 bg-[#F8F7E6] hover:bg-[#EDD2A2]/45 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#152B23] transition-colors cursor-pointer"
                      >
                        <ChevronUp className="h-3.5 w-3.5 text-[#0D5C2F]" aria-hidden="true" />
                        <span>Prev</span>
                      </button>

                      <span className="h-1 w-20 rounded-full bg-[#152B23]/30" />

                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next course detail screen"
                        className="inline-flex items-center gap-1 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#F8F7E6] transition-colors cursor-pointer"
                      >
                        <span>Next</span>
                        <ChevronDown className="h-3.5 w-3.5 text-[#84CDA7]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (On Desktop, Top on Mobile): CONTENT SECTION */}
          <div className="w-full lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C8A065]/50 bg-[#FFFDF7] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#A54C2E] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#0D5C2F]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </span>

            <h2
              id="phone-carousel-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#152B23] leading-[1.08]"
            >
              {heading}
            </h2>

            <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#152B23]/80">
              {description}
            </p>

            {/* Quick Interactive Index Pills Synced With the Phone Screen */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-1">
              {slides.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    className={`rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#0D5C2F] bg-[#FFFDF7] shadow-md ring-1 ring-[#0D5C2F]/25"
                        : "border-[#C8A065]/40 bg-[#FFFDF7]/70 hover:border-[#152B23]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-extrabold text-[#A54C2E]">
                        {slide.step} • {slide.screenBadge}
                      </span>
                      <ShieldCheck
                        className={`h-4 w-4 ${
                          isSelected ? "text-[#0D5C2F]" : "text-[#152B23]/35"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 font-heading text-sm font-bold text-[#152B23] line-clamp-1">
                      {slide.headline}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] px-6 py-3.5 text-sm font-heading font-extrabold text-[#F8F7E6] shadow-lg transition-colors"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4 text-[#84CDA7]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}