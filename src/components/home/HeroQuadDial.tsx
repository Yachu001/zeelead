"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, PhoneCall, CheckCircle2, RotateCw } from "lucide-react";

interface CircleSection {
  id: number;
  code: string;
  stream: string;
  title: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  href: string;
}

const SECTIONS: CircleSection[] = [
  {
    id: 1,
    code: "01",
    stream: "Tech",
    title: "Mobile & Laptop Service Engineering",
    description:
      "Hands-on board diagnostics, chip-level troubleshooting, and practical repair labs in Manjeri.",
    highlights: ["Live Hardware Labs", "Schematic Reading", "Mentor Guidance"],
    imageUrl:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1920&q=85",
    href: "/courses",
  },
  {
    id: 2,
    code: "02",
    stream: "Finance",
    title: "Applied Corporate Finance & Accounts",
    description:
      "Practical accounting workflows, GST & taxation basics, and real business ledger execution.",
    highlights: ["Real Ledger Practice", "Tax & Compliance", "Case Reviews"],
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=85",
    href: "/courses",
  },
  {
    id: 3,
    code: "03",
    stream: "Management",
    title: "Operations & Business Administration",
    description:
      "Structured training in team coordination, office workflows, and practical management.",
    highlights: ["Workplace Readiness", "Team Operations", "Capstone Projects"],
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=85",
    href: "/courses",
  },
  {
    id: 4,
    code: "04",
    stream: "Campus",
    title: "Zeelead Learning Studio, Manjeri",
    description:
      "Intensive offline & hybrid cohorts built around real practice rather than passive lectures.",
    highlights: ["Small Batches", "1-on-1 Mentorship", "May 2027 Intake"],
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=85",
    href: "/contact",
  },
];

const AUTO_INTERVAL = 6000;

export function HeroQuadDial() {
  const [step, setStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const total = SECTIONS.length;
  const activeIndex = step % total;
  const activeSection = SECTIONS[activeIndex];

  useEffect(() => {
    if (isHovered || total <= 1) return;
    const timer = setInterval(() => {
      setStep((prev) => prev + 1);
    }, AUTO_INTERVAL);
    return () => clearInterval(timer);
  }, [isHovered, total]);

  const rotateNext = () => setStep((prev) => prev + 1);

  const selectSection = (targetIdx: number) => {
    const diff = (targetIdx - activeIndex + total) % total;
    setStep((prev) => prev + diff);
  };

  // Clockwise rotation so sections cycle 1 -> 2 -> 3 -> 4
  const wheelRotation = -step * 90;

  return (
    <section
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full h-screen max-h-[100dvh] overflow-hidden bg-cream text-forest select-none flex items-center"
    >
      {/* FULL-BLEED SYNCHRONIZED BACKGROUND IMAGE */}
      <AnimatePresence mode="sync">
        <motion.img
          key={`hero-bg-${activeSection.id}`}
          src={activeSection.imageUrl}
          alt={activeSection.title}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.24, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />
      </AnimatePresence>

      {/* SOFT FILLED WASH ACROSS HERO SO SECTION FEELS RICH & GROUNDED */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-cream/90 via-cream/75 to-forest/15 pointer-events-none"
      />

      {/* MAIN CONTENT (No Card Box — Filled Editorial Typography & Actions) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 pr-6 lg:pr-[340px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${activeSection.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="max-w-2xl space-y-5"
          >
            {/* Filled Accent Strip / Kicker */}
            <div className="inline-flex items-center gap-2.5 bg-forest text-cream px-4 py-1.5 rounded-full text-xs sm:text-sm font-heading font-bold tracking-wide">
              <span>{activeSection.code}</span>
              <span className="w-1 h-1 rounded-full bg-cream/60" />
              <span>{activeSection.stream}</span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-forest">
              {activeSection.title}
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-forest/85 leading-relaxed max-w-xl">
              {activeSection.description}
            </p>

            {/* Soft Filled Highlight Band (Not a Card) */}
            <div className="bg-forest/[0.07] border-l-4 border-forest px-4 py-3 rounded-r-xl flex flex-wrap gap-x-6 gap-y-2">
              {activeSection.highlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-forest"
                >
                  <CheckCircle2 className="w-4 h-4 text-forest shrink-0" />
                  {item}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href={activeSection.href}
                className="inline-flex items-center gap-2 bg-forest hover:bg-forest/90 text-cream font-heading font-bold text-sm sm:text-base px-7 py-3.5 rounded-full transition-colors"
              >
                Explore {activeSection.stream}
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-cream/85 hover:bg-cream border border-forest/25 text-forest font-heading font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                Book Counselling
              </Link>

              <button
                type="button"
                onClick={rotateNext}
                aria-label="Next Section"
                className="inline-flex items-center gap-1.5 bg-forest/10 hover:bg-forest/20 text-forest font-heading font-semibold text-xs sm:text-sm px-4 py-3 rounded-full transition-colors cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                Next ({activeIndex + 1}/{total})
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* BOTTOM-RIGHT 4-SECTION CIRCLE
          - Default: larger scale so primarily ONE section is prominently visible in the bottom-right corner
          - On Hover: reduces size smoothly so small portions of the OTHER 3 sections appear */}
      <motion.div
        animate={{
          scale: isHovered ? 0.84 : 1.38,
        }}
        transition={{
          type: "spring",
          stiffness: 210,
          damping: 26,
          mass: 0.9,
        }}
        style={{ transformOrigin: "bottom right" }}
        className="fixed bottom-0 right-0 z-10 w-[440px] h-[440px] sm:w-[540px] sm:h-[540px]"
      >
        <motion.div
          animate={{ rotate: wheelRotation }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-full rounded-full border-2 border-forest/30 bg-forest text-cream shadow-2xl overflow-hidden"
        >
          {/* 4-Way Crosshair Dividers */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-1/2 h-px bg-cream/25 z-20 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-1/2 w-px bg-cream/25 z-20 pointer-events-none"
          />

          {/* Section 0: Top-Left Quadrant */}
          <CircleQuadrant
            section={SECTIONS[0]}
            isCurrent={activeIndex === 0}
            onClick={() => selectSection(0)}
            posClass="top-0 left-0 w-1/2 h-1/2 items-end justify-end pr-7 pb-7 text-right"
          />

          {/* Section 1: Top-Right Quadrant */}
          <CircleQuadrant
            section={SECTIONS[1]}
            isCurrent={activeIndex === 1}
            onClick={() => selectSection(1)}
            posClass="top-0 right-0 w-1/2 h-1/2 items-end justify-start pl-7 pb-7 text-left"
          />

          {/* Section 2: Bottom-Right Quadrant (Primary visible corner at default scale) */}
          <CircleQuadrant
            section={SECTIONS[2]}
            isCurrent={activeIndex === 2}
            onClick={() => selectSection(2)}
            posClass="bottom-0 right-0 w-1/2 h-1/2 items-start justify-start pl-7 pt-7 text-left"
          />

          {/* Section 3: Bottom-Left Quadrant */}
          <CircleQuadrant
            section={SECTIONS[3]}
            isCurrent={activeIndex === 3}
            onClick={() => selectSection(3)}
            posClass="bottom-0 left-0 w-1/2 h-1/2 items-start justify-end pr-7 pt-7 text-right"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

function CircleQuadrant({
  section,
  isCurrent,
  onClick,
  posClass,
}: {
  section: CircleSection;
  isCurrent: boolean;
  onClick: () => void;
  posClass: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`absolute flex flex-col overflow-hidden group cursor-pointer transition-opacity ${posClass} ${
        isCurrent ? "opacity-100" : "opacity-80 hover:opacity-100"
      }`}
    >
      <img
        src={section.imageUrl}
        alt={section.stream}
        className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-45 transition-opacity"
      />
      <div className="relative z-10 max-w-[165px] space-y-1">
        <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-emerald-300">
          {section.code} • {section.stream}
        </span>
        <p className="font-heading text-xs sm:text-sm font-bold text-cream leading-snug line-clamp-2">
          {section.title}
        </p>
      </div>
    </button>
  );
}