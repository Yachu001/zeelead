"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent, WheelEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Cpu,
  Laptop,
  Smartphone,
  Sparkles,
  Store,
  Wifi,
  Wrench,
} from "lucide-react";

export interface CoursePhoneModule {
  id: string;
  screenBadge: string;
  title: string;
  headline: string;
  summary: string;
  highlights: string[];
  tag: string;
  icon: "electronics" | "mobile" | "laptop" | "rework" | "business";
}

const DEFAULT_PHONE_MODULES: CoursePhoneModule[] = [
  {
    id: "module-1-electronics",
    screenBadge: "MODULE 1",
    title: "CORE ELECTRONICS",
    headline: "Electronics Fundamentals & Schematics",
    summary:
      "Build a clear foundation in circuit behavior, components, and fault isolation before touching complex boards.",
    highlights: [
      "Voltage, current, resistance & continuity checks",
      "SMD resistors, capacitors, inductors, diodes & ICs",
      "Schematic & boardview reading basics",
    ],
    tag: "FOUNDATION",
    icon: "electronics",
  },
  {
    id: "module-2-mobile",
    screenBadge: "MODULE 2",
    title: "SMARTPHONE TECH",
    headline: "Mobile Hardware & Software Servicing",
    summary:
      "Diagnose and service everyday smartphone faults across hardware assemblies and operating systems.",
    highlights: [
      "Displays, batteries, charging & audio/network sections",
      "Safe teardown, adhesive care & reassembly",
      "Android & iOS flashing & recovery workflows",
    ],
    tag: "MOBILE LAB",
    icon: "mobile",
  },
  {
    id: "module-3-laptop",
    screenBadge: "MODULE 3",
    title: "LAPTOP TECHNOLOGY",
    headline: "Laptop Hardware, Thermals & Diagnostics",
    summary:
      "Handle notebook disassembly, cooling systems, power rails, and system-level troubleshooting.",
    highlights: [
      "Hinges, panels, keyboards, RAM, SSD & DC jacks",
      "Thermal paste, fan care & cooling performance",
      "Power rail checks & BIOS/UEFI workflows",
    ],
    tag: "LAPTOP LAB",
    icon: "laptop",
  },
  {
    id: "module-4-rework",
    screenBadge: "MODULE 4",
    title: "ADVANCED SERVICE",
    headline: "Chip-Level & Micro-Soldering Rework",
    summary:
      "Practice fine component rework and fault verification under guided bench supervision.",
    highlights: [
      "Stereo microscope & hot-air station control",
      "SMD & IC rework with ESD safety habits",
      "Post-rework testing & fault verification",
    ],
    tag: "CHIP LEVEL",
    icon: "rework",
  },
  {
    id: "module-5-professional",
    screenBadge: "MODULE 5",
    title: "PROFESSIONAL SKILLS",
    headline: "Customer Service & Repair Shop Operations",
    summary:
      "Turn technical repair ability into reliable service desk habits and workshop readiness.",
    highlights: [
      "Device intake inspection & clear fault estimates",
      "Spare parts quality checks & turnaround care",
      "Customer communication & bench discipline",
    ],
    tag: "WORKSHOP READY",
    icon: "business",
  },
];

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DEFAULT_MODULE_DURATION_MS = 4000;

interface TechOurCourseProps {
  eyebrow?: string;
  heading?: string;
  paragraphs?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  syllabusCtaLabel?: string;
  syllabusCtaHref?: string;
  moduleDurationMs?: number;
  slides?: CoursePhoneModule[];
}

function renderModuleIcon(icon: CoursePhoneModule["icon"]) {
  switch (icon) {
    case "electronics":
      return <Cpu className="h-3 w-3" aria-hidden="true" />;
    case "mobile":
      return <Smartphone className="h-3 w-3" aria-hidden="true" />;
    case "laptop":
      return <Laptop className="h-3 w-3" aria-hidden="true" />;
    case "rework":
      return <Wrench className="h-3 w-3" aria-hidden="true" />;
    case "business":
      return <Store className="h-3 w-3" aria-hidden="true" />;
  }
}

export function TechOurCourse({
  eyebrow = "OUR PROGRAMME",
  heading = "WHAT IS OUR COURSE?",
  paragraphs = [
    "Mobile & Laptop Service Technician is Zeelead’s flagship practical hardware programme designed to prepare learners for real diagnostic and repair benches from day one rather than relying only on passive classroom notes.",
    "Conducted strictly as a full offline course at our Manjeri campus, every module pairs circuit fundamentals and schematic reading with hands-on smartphone servicing, OS recovery, laptop hardware care, and micro-soldering.",
    "By the time you complete the programme, you will have tested real components, followed structured workshop SOPs, and built the technical confidence needed for service centers or your own repair setup.",
  ],
  ctaLabel = "Book Free Counselling",
  ctaHref = "/contact",
  syllabusCtaLabel = "View Syllabus",
  syllabusCtaHref = "/contact",
  moduleDurationMs = DEFAULT_MODULE_DURATION_MS,
  slides = DEFAULT_PHONE_MODULES,
}: TechOurCourseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [engaged, setEngaged] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const dragStartY = useRef<number | null>(null);
  const dragStartX = useRef<number | null>(null);
  const wheelLockRef = useRef<number>(0);

  const safeSlides = slides.slice(0, 5);
  const total = safeSlides.length;
  const currentSlide = safeSlides[activeIndex] ?? safeSlides[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPrefersReduced(reduced);

    if (reduced) {
      setEngaged(true);
      return;
    }

    const checkHalfScreenCoverage = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (vh <= 0) return false;

      const visibleHeight = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
      const sectionHeight = rect.height;

      return (
        visibleHeight > vh * 0.5 ||
        (sectionHeight > 0 && visibleHeight > sectionHeight * 0.5)
      );
    };

    if (checkHalfScreenCoverage()) {
      setEngaged(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const isMoreThanHalf =
            entry.intersectionRatio > 0.5 || checkHalfScreenCoverage();
          if (entry.isIntersecting && isMoreThanHalf) {
            setEngaged(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: [0, 0.25, 0.5, 0.51, 0.75, 1],
      }
    );

    observer.observe(el);
    window.addEventListener("scroll", checkHalfScreenCoverage, { passive: true });
    window.addEventListener("resize", checkHalfScreenCoverage, { passive: true });

    const intervalId = window.setInterval(() => {
      if (checkHalfScreenCoverage()) {
        setEngaged(true);
        observer.disconnect();
        window.clearInterval(intervalId);
      }
    }, 150);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", checkHalfScreenCoverage);
      window.removeEventListener("resize", checkHalfScreenCoverage);
      window.clearInterval(intervalId);
    };
  }, []);

  const goToIndex = (nextIdx: number, dir?: 1 | -1) => {
    if (total <= 0) return;
    const normalized = ((nextIdx % total) + total) % total;
    setDirection(
      dir ??
        (normalized === activeIndex
          ? 1
          : normalized > activeIndex
          ? 1
          : -1)
    );
    setProgress(0);
    setActiveIndex(normalized);
  };

  const goNext = () => goToIndex(activeIndex + 1, 1);
  const goPrev = () => goToIndex(activeIndex - 1, -1);

  // Fill active module bar from 0% -> 100% over moduleDurationMs, then advance & reset
  useEffect(() => {
    if (!engaged || isPaused || prefersReduced || total <= 1) return;

    let rafId = 0;
    const startTime = performance.now() - progress * moduleDurationMs;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / moduleDurationMs, 1);

      if (ratio >= 1) {
        setProgress(0);
        setDirection(1);
        setActiveIndex((prev) => {
          const next = prev + 1;
          return next >= total ? 0 : next;
        });
        return;
      }

      setProgress(ratio);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [engaged, isPaused, prefersReduced, total, activeIndex, moduleDurationMs]);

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

  const transitionSpec = prefersReduced
    ? { duration: 0 }
    : { duration: 1.25, ease: SMOOTH_EASE };

  if (!currentSlide) return null;

  return (
    <section
      ref={sectionRef}
      id="tech-our-course"
      data-navbar-theme="light"
      aria-labelledby="tech-our-course-heading"
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden bg-gradient-to-b from-[#F8F7E6] via-[#F5F3E8] to-[#F8F7E6] text-[#152B23] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-10 border-y border-[#C8A065]/30"
    >
      {/* Subtle Ambient Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#84CDA7]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 h-80 w-80 rounded-full bg-[#EDD2A2]/30 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Stage */}
        <div className="relative min-h-[540px] flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-12">
          {/* LEFT ON DESKTOP: SMARTPHONE CAROUSEL SLIDING IN FROM LEFT */}
          <motion.div
            initial={false}
            animate={
              engaged
                ? {
                    opacity: 1,
                    x: 0,
                    scale: 1,
                  }
                : {
                    opacity: 0,
                    x: -260,
                    scale: 0.94,
                  }
            }
            transition={transitionSpec}
            style={{ willChange: "transform, opacity" }}
            className={`lg:w-[44%] shrink-0 flex flex-col items-center ${
              engaged ? "pointer-events-auto flex" : "pointer-events-none hidden"
            }`}
          >
            <div className="relative mx-auto w-[290px] sm:w-[325px]">
              {/* Left Mute & Volume Buttons */}
              <div
                aria-hidden="true"
                className="absolute -left-[5px] top-24 h-6 w-[5px] rounded-l-md bg-[#263A31]"
              />
              <div
                aria-hidden="true"
                className="absolute -left-[5px] top-36 h-11 w-[5px] rounded-l-md bg-[#263A31]"
              />
              <div
                aria-hidden="true"
                className="absolute -left-[5px] top-50 h-11 w-[5px] rounded-l-md bg-[#263A31]"
              />
              {/* Right Power Button */}
              <div
                aria-hidden="true"
                className="absolute -right-[5px] top-40 h-14 w-[5px] rounded-r-md bg-[#263A31]"
              />

              {/* Metallic Chassis & Bezel */}
              <div className="rounded-[3rem] border-[4px] border-[#263A31] bg-gradient-to-b from-[#1E3329] via-[#152B23] to-[#0B1913] p-2.5 shadow-[0_28px_65px_rgba(21,43,35,0.28),inset_0_0_0_1.5px_rgba(200,160,101,0.35)]">
                {/* Inside Screen Viewport */}
                <div
                  role="region"
                  aria-roledescription="carousel"
                  aria-label="5 course modules inside smartphone screen"
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  onPointerDown={handlePointerDown}
                  onPointerUp={handlePointerUp}
                  onWheel={handleWheel}
                  className="relative h-[505px] sm:h-[530px] w-full overflow-hidden rounded-[2.35rem] bg-[#FFFDF7] text-[#152B23] select-none touch-pan-x flex flex-col justify-between border border-[#152B23]/15"
                >
                  {/* Top Status Bar & Dynamic Island */}
                  <div className="relative z-20 flex items-center justify-between px-5 pt-3 pb-2 bg-[#FFFDF7]/95 border-b border-[#C8A065]/20">
                    <span className="font-mono text-[10px] font-bold text-[#152B23]">
                      9:41
                    </span>

                    <div className="flex h-5 w-24 items-center justify-between rounded-full bg-[#071A10] px-2.5">
                      <span className="h-1 w-9 rounded-full bg-white/25" />
                      <span className="h-2 w-2 rounded-full bg-[#84CDA7]" />
                    </div>

                    <div className="flex items-center gap-1 text-[#152B23]">
                      <Wifi className="h-3 w-3" aria-hidden="true" />
                      <span className="inline-block h-2.5 w-4 rounded-[3px] border border-[#152B23] p-[1px]">
                        <span className="block h-full w-full rounded-[1px] bg-[#0D5C2F]" />
                      </span>
                    </div>
                  </div>

                  {/* Top 5 Module Active Progress Bars (Left-to-Right Timed Fill) */}
                  <div className="relative z-20 grid grid-cols-5 gap-1.5 px-4 pt-2">
                    {safeSlides.map((s, idx) => {
                      const isCompleted = idx < activeIndex;
                      const isCurrent = idx === activeIndex;
                      const fillPercent = isCompleted
                        ? 100
                        : isCurrent
                        ? Math.round(progress * 100)
                        : 0;

                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => goToIndex(idx)}
                          aria-label={`View module ${idx + 1}: ${s.title}`}
                          className="group py-1 cursor-pointer"
                        >
                          <span className="relative block h-1.5 w-full overflow-hidden rounded-full bg-[#152B23]/15 group-hover:bg-[#C8A065]/40">
                            <span
                              style={{ width: `${fillPercent}%` }}
                              className="block h-full rounded-full bg-[#0D5C2F] transition-[width] duration-75 ease-linear"
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Animated Inside-Screen Module Card */}
                  <div className="relative flex-1 overflow-hidden px-4 py-3">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.div
                        key={currentSlide.id}
                        custom={direction}
                        initial={
                          prefersReduced
                            ? false
                            : {
                                opacity: 0,
                                x: direction > 0 ? 42 : -42,
                                scale: 0.98,
                              }
                        }
                        animate={{
                          opacity: 1,
                          x: 0,
                          scale: 1,
                        }}
                        exit={
                          prefersReduced
                            ? undefined
                            : {
                                opacity: 0,
                                x: direction > 0 ? -42 : 42,
                                scale: 0.98,
                              }
                        }
                        transition={{
                          duration: prefersReduced ? 0 : 0.45,
                          ease: SMOOTH_EASE,
                        }}
                        className="flex h-full flex-col justify-between rounded-2xl border border-[#C8A065]/35 bg-gradient-to-b from-[#F8F7E6] via-[#FFFDF7] to-[#F5F3E8] p-4 shadow-xs"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#152B23] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#84CDA7]">
                              {renderModuleIcon(currentSlide.icon)}
                              <span>{currentSlide.screenBadge}</span>
                            </span>
                            <span className="rounded-full bg-[#EDD2A2]/60 px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider text-[#A54C2E]">
                              {currentSlide.tag}
                            </span>
                          </div>

                          <div>
                            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#A54C2E]">
                              {currentSlide.title}
                            </p>
                            <h3 className="mt-1 font-heading text-sm sm:text-[15px] font-extrabold leading-snug text-[#152B23]">
                              {currentSlide.headline}
                            </h3>
                          </div>

                          <p className="text-[11px] leading-relaxed text-[#152B23]/75">
                            {currentSlide.summary}
                          </p>

                          <ul className="space-y-1.5 pt-1.5 border-t border-[#C8A065]/25">
                            {currentSlide.highlights.map((pt) => (
                              <li
                                key={pt}
                                className="flex items-start gap-2 text-[11px] font-medium leading-snug text-[#152B23]"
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

                        {/* Bottom Action: View Syllabus -> Contact Form */}
                        <div className="pt-2.5 mt-2 border-t border-[#C8A065]/25 flex items-center justify-center gap-2">
                          
                          <Link
                            href={syllabusCtaHref}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] px-3.5 py-1.5 text-[10px] font-heading font-extrabold uppercase tracking-wider text-[#F8F7E6] transition-colors"
                          >
                            <BookOpen
                              className="h-3 w-3 text-[#84CDA7]"
                              aria-hidden="true"
                            />
                            <span>{syllabusCtaLabel}</span>
                          </Link>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Bottom Gesture Pill Only */}
                  <div className="relative z-20 flex items-center justify-center px-4 pb-2.5 pt-1 bg-[#FFFDF7]/95">
                    <span className="h-1 w-20 rounded-full bg-[#152B23]/30" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT ON DESKTOP: CONTENT BLOCK MOVING SMOOTHLY FROM CENTER TO RIGHT */}
          <motion.div
            initial={false}
            animate={
              engaged
                ? {
                    x: 0,
                  }
                : {
                    x: "-18%",
                  }
            }
            transition={transitionSpec}
            style={{ willChange: "transform" }}
            className={`space-y-5 ${
              engaged
                ? "w-full lg:w-[56%] text-left"
                : "w-full max-w-2xl mx-auto text-center"
            }`}
          >
            <p
              className={`inline-flex items-center gap-1.5 font-heading text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-[#C8A065] ${
                engaged ? "" : "justify-center"
              }`}
            >
              <Sparkles
                className="h-3.5 w-3.5 text-[#0D5C2F]"
                aria-hidden="true"
              />
              <span>{eyebrow}</span>
            </p>

            <h2
              id="tech-our-course-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#152B23] leading-[1.08]"
            >
              {heading}
            </h2>

            <div
              className={`space-y-4 pt-1 text-sm sm:text-[15px] leading-relaxed text-[#152B23]/85 ${
                engaged ? "max-w-2xl" : "max-w-xl mx-auto"
              }`}
            >
              {paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div
              className={`pt-2 flex flex-wrap items-center gap-3 ${
                engaged ? "justify-start" : "justify-center"
              }`}
            >
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] px-7 py-4 text-sm font-heading font-extrabold text-[#F8F7E6] shadow-[0_12px_28px_rgba(21,43,35,0.22)] transition-all hover:-translate-y-0.5"
              >
                <CalendarCheck
                  className="h-4 w-4 text-[#84CDA7]"
                  aria-hidden="true"
                />
                <span>{ctaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 text-[#EDD2A2]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}