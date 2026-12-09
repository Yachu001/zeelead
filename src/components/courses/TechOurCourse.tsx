"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent, WheelEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  Clock,
  GraduationCap,
  MapPin,
  Sparkles,
  Wifi,
} from "lucide-react";

export interface CoursePhoneSlide {
  id: string;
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
    screenBadge: "PROGRAM STRUCTURE",
    title: "STRUCTURED PRACTICAL TRACK",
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
    screenBadge: "ELIGIBILITY",
    title: "OPEN ENTRY CRITERIA",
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
    screenBadge: "RECOGNITION",
    title: "VERIFIED CREDENTIALS",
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
    screenBadge: "OFFLINE BENCH",
    title: "MANJERI CAMPUS LAB",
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

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface TechOurCourseProps {
  eyebrow?: string;
  heading?: string;
  paragraphs?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  slides?: CoursePhoneSlide[];
}

function renderSlideIcon(icon: CoursePhoneSlide["icon"]) {
  switch (icon) {
    case "structure":
      return <Clock className="h-3 w-3" aria-hidden="true" />;
    case "eligibility":
      return <GraduationCap className="h-3 w-3" aria-hidden="true" />;
    case "recognition":
      return <Award className="h-3 w-3" aria-hidden="true" />;
    case "lab":
      return <MapPin className="h-3 w-3" aria-hidden="true" />;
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
  slides = DEFAULT_PHONE_SLIDES,
}: TechOurCourseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [engaged, setEngaged] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const dragStartY = useRef<number | null>(null);
  const dragStartX = useRef<number | null>(null);
  const wheelLockRef = useRef<number>(0);

  const total = slides.length;
  const currentSlide = slides[activeIndex];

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

      return visibleHeight > vh * 0.5 || (sectionHeight > 0 && visibleHeight > sectionHeight * 0.5);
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

  const transitionSpec = prefersReduced
    ? { duration: 0 }
    : { duration: 1.25, ease: SMOOTH_EASE };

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
                  aria-label="Course details inside smartphone screen"
                  onPointerDown={handlePointerDown}
                  onPointerUp={handlePointerUp}
                  onWheel={handleWheel}
                  className="relative h-[500px] sm:h-[525px] w-full overflow-hidden rounded-[2.35rem] bg-[#FFFDF7] text-[#152B23] select-none touch-pan-x flex flex-col justify-between border border-[#152B23]/15"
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

                  {/* Top Progress Bars */}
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

                  {/* Animated Inside-Screen Card */}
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
                                y: direction > 0 ? 36 : -36,
                                scale: 0.98,
                              }
                        }
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1,
                        }}
                        exit={
                          prefersReduced
                            ? undefined
                            : {
                                opacity: 0,
                                y: direction > 0 ? -36 : 36,
                                scale: 0.98,
                              }
                        }
                        transition={{
                          duration: prefersReduced ? 0 : 0.55,
                          ease: SMOOTH_EASE,
                        }}
                        className="flex h-full flex-col justify-between rounded-2xl border border-[#C8A065]/35 bg-gradient-to-b from-[#F8F7E6] via-[#FFFDF7] to-[#F5F3E8] p-4 shadow-xs"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#152B23] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#84CDA7]">
                              {renderSlideIcon(currentSlide.icon)}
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

                        <div className="pt-2 flex items-center justify-between text-[9.5px] font-bold uppercase tracking-wider text-[#152B23]/55">
                          <span>Swipe or scroll screen</span>
                          <span className="text-[#0D5C2F]">
                            {activeIndex + 1} / {total}
                          </span>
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
              <Sparkles className="h-3.5 w-3.5 text-[#0D5C2F]" aria-hidden="true" />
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
                <CalendarCheck className="h-4 w-4 text-[#84CDA7]" aria-hidden="true" />
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4 text-[#EDD2A2]" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}