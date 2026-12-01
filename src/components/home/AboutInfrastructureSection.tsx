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
          className="h-[7.25rem]  rounded-2xl border bg-black/45 border-[#] hover:border-[#82f525] p-3.5 flex flex-col justify-between overflow-hidden transition-all duration-300 shadow-lg"
        >
          <p className="font-heading text-xs sm:text-sm font-extrabold text-[#82f525] tracking-wide truncate ">
            {val.title}
          </p>
          <p className="text-[11px]  font-medium text-[#82f525] leading-snug uppercase line-clamp-3 ">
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
      
    </section>
  );
}