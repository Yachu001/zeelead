"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

interface OrbitalSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaLabel: string;
  ctaHref: string;
}

const ORBITAL_SLIDES: OrbitalSlide[] = [
  {
    id: "orbit-1",
    tag: "May 2027 Intake • Manjeri",
    title: "Build Real-World Career Mastery",
    subtitle:
      "Intensive, mentor-led offline training in a modern workplace environment.",
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=85",
    ctaLabel: "Explore Courses",
    ctaHref: "/courses",
  },
  {
    id: "orbit-2",
    tag: "Hardware & Diagnostics",
    title: "Mobile & Laptop Technician",
    subtitle:
      "Hands-on chip-level repair, board diagnostics, and live lab troubleshooting.",
    imageUrl:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1920&q=85",
    ctaLabel: "View Tech Track",
    ctaHref: "/courses",
  },
  {
    id: "orbit-3",
    tag: "Corporate Accounting",
    title: "Applied Finance & Taxation",
    subtitle:
      "Practical GST, Tally Prime, and business accounting workflows with mentors.",
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=85",
    ctaLabel: "View Finance Track",
    ctaHref: "/courses",
  },
  {
    id: "orbit-4",
    tag: "Leadership & Operations",
    title: "Management & Administration",
    subtitle:
      "Executive communication, operations coordination, and team leadership.",
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=85",
    ctaLabel: "View Management",
    ctaHref: "/courses",
  },
];

const SLIDE_INTERVAL = 5500;
const ORBIT_DURATION = 1.15;

export function HeroOrbitalCircle() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = ORBITAL_SLIDES.length;
  const currentSlide = ORBITAL_SLIDES[activeIndex];

  useEffect(() => {
    if (isPaused || total <= 1) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, SLIDE_INTERVAL);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-screen max-h-[100dvh] overflow-hidden flex items-center justify-center bg-forest select-none"
    >
      {/* 1. SYNCHRONIZED FULL-BLEED BACKGROUND IMAGE */}
      <AnimatePresence mode="sync">
        <motion.img
          key={`bg-${currentSlide.id}`}
          src={currentSlide.imageUrl}
          alt={currentSlide.title}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: ORBIT_DURATION, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />
      </AnimatePresence>

      {/* 2. DECORATIVE OUTER ORBITAL GUIDE RING */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[490px] sm:h-[490px] md:w-[540px] md:h-[540px] rounded-full border border-dashed border-cream/35"
      />

      {/* 3. CENTERED ORBITAL TEXT CIRCLE (Clockwise Arc Transition) */}
      <div className="relative z-10 flex items-center justify-center w-full h-full px-4">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={`circle-${currentSlide.id}`}
            // Incoming: Bottom-Center (6 o'clock) -> Left Side (9 o'clock) -> Top-Center (12 o'clock)
            initial={{
              x: [0, -240, 0],
              y: [280, 0, 0],
              scale: [0.65, 0.85, 1],
              rotate: [-35, -15, 0],
              opacity: [0, 0.75, 1],
            }}
            animate={{
              x: 0,
              y: 0,
              scale: 1,
              rotate: 0,
              opacity: 1,
              transition: {
                duration: ORBIT_DURATION,
                ease: [0.22, 1, 0.36, 1],
                times: [0, 0.5, 1],
              },
            }}
            // Outgoing: Top-Center (12 o'clock) -> Right Side (3 o'clock) -> Bottom-Center (6 o'clock)
            exit={{
              x: [0, 240, 0],
              y: [0, 0, 280],
              scale: [1, 0.85, 0.65],
              rotate: [0, 15, 35],
              opacity: [1, 0.75, 0],
              transition: {
                duration: ORBIT_DURATION,
                ease: [0.4, 0, 0.2, 1],
                times: [0, 0.5, 1],
              },
            }}
            className="w-[320px] h-[320px] sm:w-[430px] sm:h-[430px] md:w-[470px] md:h-[470px] rounded-full bg-forest/75 backdrop-blur-xs border border-cream/10 shadow-[0_28px_70px_rgba(0,0,0,0.45)] flex flex-col items-center justify-center text-center p-7 sm:p-11 text-cream"
          >
            {/* Top Tag */}
            <span className="inline-flex items-center gap-1.5 bg-cream/15 border border-cream/25 text-straw text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3 h-3 text-vista" />
              {currentSlide.tag}
            </span>

            {/* Main Headline */}
            <h1 className="font-heading text-xl sm:text-3xl md:text-4xl font-extrabold leading-tight tracking-tight text-cream">
              {currentSlide.title}
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm md:text-base text-cream/85 mt-2.5 sm:mt-3.5 max-w-[290px] sm:max-w-[330px] leading-relaxed">
              {currentSlide.subtitle}
            </p>

            {/* Primary CTA */}
            <div className="mt-4 sm:mt-6">
              <Link
                href={currentSlide.ctaHref}
                className="inline-flex items-center gap-2 bg-vista hover:bg-cream text-forest font-heading font-bold text-xs sm:text-sm px-5 py-2.5 sm:px-6 sm:py-3 rounded-full transition-colors shadow-md"
              >
                {currentSlide.ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 4. BOTTOM SLIDE DOTS */}
      <div className="absolute bottom-6 z-20 flex items-center gap-2 bg-forest/65 backdrop-blur-md border border-cream/20 px-3.5 py-2 rounded-full">
        {ORBITAL_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                isActive ? "w-6 bg-vista" : "w-2 bg-cream/45 hover:bg-cream/80"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}