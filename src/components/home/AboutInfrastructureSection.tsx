"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  BookOpen,
  Compass,
  Target,
  ShieldCheck,
} from "lucide-react";

interface BrandIdentityItem {
  id: string;
  stepNumber: string;
  navLabel: string;
  eyebrow: string;
  heading: string;
  lightCardBg: string;
  paragraphs: string[];
  valuesList?: { title: string; description: string }[];
  icon: typeof BookOpen;
}

const BRAND_IDENTITY_ITEMS: BrandIdentityItem[] = [
  {
    id: "our-story",
    stepNumber: "01",
    navLabel: "Our Story",
    eyebrow: "BRAND STORY",
    heading: "Our Story",
    lightCardBg:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
    paragraphs: [
      "AT ZEELEAD, WE BELIEVE EDUCATION SHOULD GO BEYOND CLASSROOMS, TEXTBOOKS, AND CERTIFICATES. IT SHOULD EMPOWER PEOPLE WITH THE KNOWLEDGE, SKILLS, AND CONFIDENCE TO SHAPE THEIR OWN FUTURE.",
      "IN A RAPIDLY EVOLVING WORLD, TRADITIONAL LEARNING ALONE IS NO LONGER ENOUGH. THE FUTURE BELONGS TO THOSE WHO CAN THINK, ADAPT, INNOVATE, AND TURN KNOWLEDGE INTO MEANINGFUL ACTION.",
      "THAT'S WHY ZEELEAD WAS BUILT WITH A CLEAR PURPOSE — TO CONNECT LEARNING WITH REAL-WORLD POSSIBILITIES. THROUGH PRACTICAL EDUCATION, INDUSTRY-RELEVANT KNOWLEDGE, AND A COMMITMENT TO EXCELLENCE, WE AIM TO CREATE AN ENVIRONMENT WHERE INDIVIDUALS DISCOVER THEIR POTENTIAL, DEVELOP VALUABLE CAPABILITIES, AND PREPARE THEMSELVES FOR THE OPPORTUNITIES AHEAD.",
      "WE DON'T JUST FOCUS ON WHAT PEOPLE LEARN. WE FOCUS ON WHAT THEY BECOME CAPABLE OF ACHIEVING. ZEELEAD IS WHERE LEARNING FINDS DIRECTION, POTENTIAL FINDS PURPOSE, AND FUTURE LEADERS BEGIN THEIR JOURNEY",
    ],
    icon: BookOpen,
  },
  {
    id: "our-vision",
    stepNumber: "02",
    navLabel: "Our Vision",
    eyebrow: "02 • VISUAL IDENTITY GUIDELINES ZEELEAD • BRAND VISION",
    heading: "Our Vision",
    lightCardBg:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80",
    paragraphs: [
      "TO BECOME A GLOBALLY RECOGNISED LEADER IN EDUCATION BY TRANSFORMING THE WAY PEOPLE LEARN, EMPOWERING INDIVIDUALS WITH FUTURE-READY SKILLS, MAKING QUALITY EDUCATION ACCESSIBLE TO ALL, AND CREATING OPPORTUNITIES THAT SHAPE SUCCESSFUL CAREERS AND STRONGER COMMUNITIES.",
      "THIS COMBINES BOTH YOUR ORIGINAL VISION AND OUR AMBITION INTO ONE POWERFUL, UNIFIED VISION STATEMENT.",
    ],
    icon: Compass,
  },
  {
    id: "our-mission",
    stepNumber: "03",
    navLabel: "Our Mission",
    eyebrow: "03 • VISUAL IDENTITY GUIDELINES ZEELEAD • BRAND MISSION",
    heading: "Our Mission",
    paragraphs: [
      "TO TRANSFORM EDUCATION INTO MEANINGFUL ACHIEVEMENT BY DELIVERING PRACTICAL, FUTURE-FOCUSED LEARNING, NURTURING INDIVIDUAL POTENTIAL, AND CONNECTING SKILLS WITH REAL-WORLD OPPORTUNITIES. THROUGH INDUSTRY-RELEVANT EDUCATION, HANDS-ON EXPERIENCE, AND CONTINUOUS DEVELOPMENT, WE STRIVE TO BUILD CONFIDENT, CAPABLE INDIVIDUALS WHO ARE PREPARED TO ADAPT, EXCEL, AND SUCCEED IN AN EVOLVING PROFESSIONAL WORLD.",
    ],
    icon: Target,
  },
  {
    id: "core-values",
    stepNumber: "04",
    navLabel: "Core Values",
    eyebrow: "BRAND CORE VALUES",
    heading: "Core Values",
    lightCardBg:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
    paragraphs: [],
    valuesList: [
      {
        title: "1. HUMANITY",
        description:
          "WE PUT PEOPLE AT THE HEART OF EVERYTHING WE DO, RESPECTING INDIVIDUAL POTENTIAL AND CREATING AN INCLUSIVE ENVIRONMENT WHERE EVERYONE HAS THE OPPORTUNITY TO GROW.",
      },
      {
        title: "2. INTEGRITY",
        description:
          "WE BELIEVE IN HONESTY, TRANSPARENCY, AND ACCOUNTABILITY, BUILDING LASTING TRUST THROUGH OUR ACTIONS, DECISIONS, AND COMMITMENTS.",
      },
      {
        title: "3. EXCELLENCE",
        description:
          "WE STRIVE FOR THE HIGHEST STANDARDS IN EDUCATION, TRAINING, AND LEARNER EXPERIENCE, CONTINUOUSLY IMPROVING TO DELIVER MEANINGFUL RESULTS.",
      },
      {
        title: "4. INNOVATION",
        description:
          "WE EMBRACE NEW IDEAS, EVOLVING TECHNOLOGIES, AND MODERN LEARNING APPROACHES TO CREATE RELEVANT AND FORWARD-THINKING EDUCATIONAL EXPERIENCES.",
      },
      {
        title: "5. EMPOWERMENT",
        description:
          "WE EMPOWER INDIVIDUALS WITH PRACTICAL SKILLS, KNOWLEDGE, AND CONFIDENCE TO UNLOCK THEIR POTENTIAL AND ACHIEVE MEANINGFUL CAREER GROWTH.",
      },
    ],
    icon: ShieldCheck,
  },
];

function CoreValuesDesktopGrid({
  values,
}: {
  values: { title: string; description: string }[];
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
      {values.map((val) => (
        <div
          key={val.title}
          className="h-[7.25rem] rounded-2xl border border-white/25 hover:border-[#82f525] p-3.5 flex flex-col justify-between overflow-hidden transition-all duration-300 shadow-lg"
        >
          <p className="font-heading text-xs sm:text-sm font-extrabold text-[#82f525] tracking-wide truncate [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
            {val.title}
          </p>
          <p className="text-[11px] font-medium text-white leading-snug uppercase line-clamp-3 [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
            {val.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export function AboutInfrastructureSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);
  const mobileSwipeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const checkViewport = () => setIsDesktop(window.innerWidth >= 1024);
    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start start", "end end"],
  });

  // 4 full-screen-width slides (400vw total): shifts from 0vw to -300vw
  const xOffset = useTransform(scrollYProgress, [0, 1], ["0vw", "-300vw"]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      BRAND_IDENTITY_ITEMS.length - 1,
      Math.max(0, Math.round(latest * (BRAND_IDENTITY_ITEMS.length - 1)))
    );
    setActiveIndex(idx);
  });

  const scrollToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(BRAND_IDENTITY_ITEMS.length - 1, index));
    setActiveIndex(clamped);

    if (isDesktop && scrollTrackRef.current) {
      const track = scrollTrackRef.current;
      const ratio = clamped / (BRAND_IDENTITY_ITEMS.length - 1);
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      const maxTravel = Math.max(0, track.offsetHeight - window.innerHeight);
      window.scrollTo({
        top: trackTop + maxTravel * ratio,
        behavior: "smooth",
      });
    } else if (mobileSwipeRef.current) {
      const el = mobileSwipeRef.current;
      el.scrollTo({
        left: clamped * el.clientWidth,
        behavior: "smooth",
      });
    }
  };

  const handleMobileScroll = () => {
    const el = mobileSwipeRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.min(
      BRAND_IDENTITY_ITEMS.length - 1,
      Math.max(0, Math.round(el.scrollLeft / el.clientWidth))
    );
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  };

  return (
    <section
      id="about-infrastructure"
      className="relative w-full bg-black text-white overflow-x-clip"
    >
      {/* TOP SECTION: EXTRA TOP PADDING SO FIXED NAVBAR NEVER BLOCKS CONTENT */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-14 pt-28 sm:pt-32 lg:pt-36 pb-12 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-bold uppercase tracking-wider text-[#82f525] [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About Zeelead • Who We Are</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-white [text-shadow:0_3px_14px_rgba(0,0,0,0.9)]">
              Not Just Classroom Theory.{" "}
              <span className="bg-gradient-to-r from-[#82f525] via-[#16A34A] to-[#C8A065] bg-clip-text text-transparent">
                Real Tools, Real Practice, Real Momentum.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm sm:text-base text-white/85 leading-relaxed [text-shadow:0_2px_12px_rgba(0,0,0,0.9)]">
              At{" "}
              <strong className="text-white font-semibold">
                Zeelead Institute of Advanced Learning
              </strong>
              , we believe talent grows fastest when learners get their hands on
              real workflows early. Your growth starts with you—and our
              practical labs, dedicated mentors, and structured tracks help turn
              effort into career readiness.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#82f525] hover:bg-[#96ff47] text-[#071A10] font-heading font-bold text-xs sm:text-sm transition-colors"
              >
                <span>Our Story &amp; Vision</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-heading font-semibold text-xs sm:text-sm transition-colors"
              >
                <span>Visit Campus</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION: DESKTOP HORIZONTAL SCROLL-LOCKED FULL-SCREEN-WIDTH UNIFORM CARDS */}
      <div
        ref={scrollTrackRef}
        className="hidden lg:block relative w-full h-[400vh]"
      >
        <div className="sticky top-0 h-screen w-screen overflow-hidden flex flex-col justify-between py-8">
          <div className="w-full px-4 sm:px-8 lg:px-14 flex items-center justify-between gap-4 shrink-0">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#84CDA7] [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
                Visual Identity Guidelines • Zeelead
              </p>
              <h3 className="font-heading text-2xl font-extrabold text-white mt-0.5 [text-shadow:0_2px_12px_rgba(0,0,0,0.9)]">
                Story, Vision, Mission &amp; Core Values
              </h3>
            </div>

            {/* Step Pills */}
            <div className="flex items-center gap-2">
              {BRAND_IDENTITY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-bold border transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "bg-[#82f525] text-[#071A10] border-[#82f525] shadow-[0_0_20px_rgba(130,245,37,0.35)]"
                      : "bg-white/[0.04] text-white/80 border-white/15 hover:border-[#82f525]/50 hover:text-white"
                  }`}
                >
                  {item.stepNumber} • {item.navLabel}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Track (400vw = 4 full-screen-width uniform cards) */}
          <div className="w-screen overflow-hidden flex-1 flex items-center my-4">
            <motion.div
              style={{ x: xOffset }}
              transition={{ ease: [0.22, 1, 0.36, 1] }}
              className="flex w-[400vw] items-center"
            >
              {BRAND_IDENTITY_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isCurrent = idx === activeIndex;

                return (
                  <div
                    key={item.id}
                    className="w-screen px-4 sm:px-8 lg:px-14 shrink-0 flex items-center justify-center"
                  >
                    <div
                      className={`group w-full h-[29rem] xl:h-[31rem] rounded-3xl border p-8 xl:p-10 flex flex-col justify-between relative overflow-hidden transition-all duration-500 ${
                        isCurrent
                          ? "border-[#82f525] ring-2 ring-[#82f525]/45 shadow-[0_0_55px_-10px_rgba(130,245,37,0.35)]"
                          : "border-white/25 hover:border-[#82f525] shadow-2xl"
                      }`}
                    >
                      {/* Clear Card Background Image — No Overlay */}
                      <img
                        src={item.lightCardBg}
                        alt={item.heading}
                        className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                      />

                      <div className="relative z-10 flex items-center justify-between gap-4 shrink-0">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/55 border border-white/25 text-xs font-bold uppercase tracking-wider text-[#82f525] [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{item.eyebrow}</span>
                        </span>

                        <span className="font-heading text-sm font-extrabold text-[#EDD2A2] [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
                          {item.stepNumber} / 04
                        </span>
                      </div>

                      <div className="relative z-10 flex-1 min-h-0 py-3 flex flex-col justify-center space-y-2.5 overflow-hidden">
                        <h4 className="font-heading text-3xl xl:text-4xl font-extrabold text-white tracking-tight truncate [text-shadow:0_3px_14px_rgba(0,0,0,0.95)]">
                          {item.heading}
                        </h4>

                        {item.paragraphs.length > 0 && (
                          <div className="space-y-2 overflow-hidden">
                            <p className="text-xs xl:text-sm font-semibold text-white leading-relaxed tracking-wide uppercase line-clamp-6 [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]">
                              {item.paragraphs.join(" ... ")}
                            </p>
                          </div>
                        )}

                        {item.valuesList && (
                          <CoreValuesDesktopGrid values={item.valuesList} />
                        )}
                      </div>

                      <div className="relative z-10 pt-3 border-t border-white/25 flex items-center justify-between text-xs font-semibold text-white shrink-0 [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
                        <span className="text-[#82f525] font-bold">
                          {item.navLabel}
                        </span>
                        <span>
                          {item.stepNumber === "04"
                            ? "Scroll down to continue"
                            : "Keep scrolling to slide horizontally"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET (< lg): FULL-WIDTH CAPSULE ICON TABS + HORIZONTAL SWIPE SLIDES */}
      <div className="lg:hidden relative z-10 w-full px-4 sm:px-8 py-12 space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#84CDA7] [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
            Visual Identity Guidelines • Zeelead
          </p>
          <h3 className="font-heading text-2xl font-extrabold text-white mt-1 [text-shadow:0_2px_12px_rgba(0,0,0,0.9)]">
            Story, Vision, Mission &amp; Core Values
          </h3>
        </div>

        {/* Full-Width Capsule Icon Tab Bar (Auto-selects with swipe) */}
        <div
          role="tablist"
          aria-label="Brand identity sections"
          className="w-full grid grid-cols-4 gap-1 p-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15"
        >
          {BRAND_IDENTITY_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = idx === activeIndex;
            return (
              <button
                key={`pill-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={item.navLabel}
                onClick={() => scrollToSlide(idx)}
                className={`h-10 w-full rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-[#82f525] text-[#071A10] shadow-md"
                    : "text-white/75 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>

        {/* Horizontal Swipe Container (Left / Right Swipe Auto-Selects Active Tab) */}
        <div
          ref={mobileSwipeRef}
          onScroll={handleMobileScroll}
          className="w-full flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
        >
          {BRAND_IDENTITY_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={`mobile-slide-${item.id}`}
                className="w-full shrink-0 snap-center"
              >
                <div className="w-full h-[22rem] sm:h-[24rem] rounded-3xl border border-[#82f525]/50 p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden shadow-xl">
                  {/* Clear Image — No Overlay */}
                  <img
                    src={item.lightCardBg}
                    alt={item.heading}
                    className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 border border-white/25 text-[10px] font-bold uppercase tracking-wider text-[#82f525] [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.navLabel}</span>
                    </span>
                    <span className="text-xs font-heading font-extrabold text-[#EDD2A2] [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
                      {item.stepNumber} / 04
                    </span>
                  </div>

                  <div className="relative z-10 flex-1 min-h-0 py-3 flex flex-col justify-center overflow-hidden">
                    <h4 className="font-heading text-xl sm:text-2xl font-extrabold text-white mb-2 truncate [text-shadow:0_3px_14px_rgba(0,0,0,0.95)]">
                      {item.heading}
                    </h4>

                    {item.paragraphs.length > 0 && (
                      <p className="text-xs font-semibold text-white leading-relaxed tracking-wide uppercase line-clamp-5 [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]">
                        {item.paragraphs.join(" ... ")}
                      </p>
                    )}

                    {/* Card 5 on small screen: list 5 items only, no body content */}
                    {item.valuesList && (
                      <ul className="space-y-1.5">
                        {item.valuesList.slice(0, 5).map((val) => (
                          <li
                            key={val.title}
                            className="font-heading text-xs sm:text-sm font-extrabold text-white tracking-wide truncate [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]"
                          >
                            {val.title}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="relative z-10 pt-2 border-t border-white/20 flex items-center justify-between text-[11px] font-semibold text-white/90 shrink-0 [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
                    <span>Swipe left or right</span>
                    <span>{item.stepNumber} / 04</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}