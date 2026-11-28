"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface DialItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  color: string;
  imageUrl: string;
  ctaLabel: string;
  ctaHref: string;
}

const DIAL_ITEMS: DialItem[] = [
  {
    id: "tech",
    code: "01",
    title: "Mobile & Laptop Service Technician",
    subtitle:
      "Hands-on diagnostics, hardware troubleshooting, and live lab training in Manjeri.",
    color: "#A54C2E",
    imageUrl:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1920&q=85",
    ctaLabel: "Explore",
    ctaHref: "/courses",
  },
  {
    id: "finance",
    code: "02",
    title: "Applied Finance & Accounting",
    subtitle:
      "Practical ledger execution, taxation workflows, and business accounting with mentors.",
    color: "#EDD2A2",
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=85",
    ctaLabel: "Explore",
    ctaHref: "/courses",
  },
  {
    id: "management",
    code: "03",
    title: "Management & Administration",
    subtitle:
      "Team operations, office workflows, and practical leadership built for modern workplaces.",
    color: "#84CDA7",
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=85",
    ctaLabel: "Explore",
    ctaHref: "/courses",
  },
  {
    id: "admissions",
    code: "04",
    title: "Zeelead Campus, Manjeri",
    subtitle:
      "Speak with our admissions team for upcoming batch schedules, eligibility, and guidance.",
    color: "#C8A065",
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=85",
    ctaLabel: "Contact",
    ctaHref: "/contact",
  },
];

const AUTO_INTERVAL_MS = 5500;

// Helper to build an exact 90° SVG wedge path centered at (100, 100) with radius 100
function wedgePath(startDeg: number, endDeg: number, r = 100) {
  const cx = 100;
  const cy = 100;
  const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startDeg));
  const y1 = cy + r * Math.sin(toRad(startDeg));
  const x2 = cx + r * Math.cos(toRad(endDeg));
  const y2 = cy + r * Math.sin(toRad(endDeg));
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;
}

export function HeroHalfCircleDial() {
  const [step, setStep] = useState(0);
  const [isCircleHovered, setIsCircleHovered] = useState(false);

  const total = DIAL_ITEMS.length;
  const currentIndex = ((step % total) + total) % total;
  const currentItem = DIAL_ITEMS[currentIndex];

  useEffect(() => {
    if (isCircleHovered || total <= 1) return;
    const timer = setInterval(() => {
      setStep((prev) => prev + 1);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isCircleHovered, total]);

  const handleSelectItem = (idx: number) => {
    const diff = (idx - currentIndex + total) % total;
    if (diff === 0) return;
    setStep((prev) => prev + diff);
  };

  // Place slice 0 centered on the right arc (90° in SVG clock coords: 45° to 135°).
  // Each forward step rotates clockwise by +90° (4 steps = 1 full 360° round).
  const rotationDeg = 45 + step * 90;

  return (
    <section className="relative w-full h-screen max-h-[100dvh] overflow-hidden bg-[#152B23] text-[#F8F7E6] select-none flex items-center">
      {/* FULL-BLEED BACKGROUND IMAGE (No overlay) */}
      <AnimatePresence mode="sync">
        <motion.img
          key={`bg-${currentItem.id}-${step}`}
          src={currentItem.imageUrl}
          alt={currentItem.title}
          initial={{ opacity: 0, scale: 1.08, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 1.04, rotate: 2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />
      </AnimatePresence>

      {/* CIRCLE: Height = 50% of screen height, center on exact left border mid-height */}
      <div
        onMouseEnter={() => setIsCircleHovered(true)}
        onMouseLeave={() => setIsCircleHovered(false)}
        style={{
          width: "80dvh",
          height: "80dvh",
          left: 0,
          top: "50%",
          transform: "translate(-50%, -50%)",
        }}
        className="absolute z-20 rounded-full shadow-2xl"
      >
        <motion.svg
          viewBox="0 0 200 200"
          animate={{ rotate: rotationDeg }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full rounded-full overflow-visible"
        >
          <defs>
            {DIAL_ITEMS.map((item, idx) => (
              <clipPath id={`clip-wedge-${idx}`} key={item.id}>
                <path d={wedgePath(idx * 90, (idx + 1) * 90)} />
              </clipPath>
            ))}
          </defs>

          {DIAL_ITEMS.map((item, idx) => {
            const startDeg = idx * 90;
            const endDeg = (idx + 1) * 90;
            const midDeg = startDeg + 45;
            const rad = ((midDeg - 90) * Math.PI) / 180;
            const labelX = 100 + 62 * Math.cos(rad);
            const labelY = 100 + 62 * Math.sin(rad);

            const rel = (idx - currentIndex + total) % total;
            const roleText =
              rel === 0
                ? "Current (90°)"
                : rel === total - 1
                ? "Next (45°/45°)"
                : rel === 1
                ? "Prev (45°/45°)"
                : "Hidden (90°)";

            return (
              <g
                key={item.id}
                onClick={() => handleSelectItem(idx)}
                className="cursor-pointer"
              >
                <g clipPath={`url(#clip-wedge-${idx})`}>
                  <rect
                    x="0"
                    y="0"
                    width="200"
                    height="200"
                    fill={item.color}
                  />
                  <image
                    href={item.imageUrl}
                    x="0"
                    y="0"
                    width="200"
                    height="200"
                    preserveAspectRatio="xMidYMid slice"
                    opacity="0.45"
                  />
                </g>

                <path
                  d={wedgePath(startDeg, endDeg)}
                  fill="transparent"
                  stroke="#152B23"
                  strokeWidth="2"
                />

                <g
                  transform={`translate(${labelX}, ${labelY}) rotate(${-rotationDeg})`}
                >
                  <rect
                    x="-28"
                    y="-11"
                    width="56"
                    height="22"
                    rx="11"
                    fill="#152B23"
                    fillOpacity="0.88"
                  />
                  <text
                    x="0"
                    y="-1"
                    textAnchor="middle"
                    fill="#84CDA7"
                    fontSize="7"
                    fontWeight="700"
                  >
                    {item.code}
                  </text>
                  <text
                    x="0"
                    y="7"
                    textAnchor="middle"
                    fill="#F8F7E6"
                    fontSize="5.2"
                    fontWeight="600"
                  >
                    {roleText}
                  </text>
                </g>
              </g>
            );
          })}
        </motion.svg>
      </div>

      {/* CURRENT SECTION CONTENT */}
      <div className="relative z-10 w-full max-w-4xl mx-auto pl-[28dvh] sm:pl-[30dvh] pr-6 sm:pr-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${currentItem.id}-${currentIndex}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="max-w-xl space-y-4 bg-[#152B23]/75 backdrop-blur-md border border-[#F8F7E6]/20 rounded-3xl p-6 sm:p-8 shadow-xl"
          >
            <span className="inline-block text-xs font-heading font-bold uppercase tracking-widest text-[#84CDA7]">
              {currentItem.code} • Current
            </span>

            <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-[#F8F7E6]">
              {currentItem.title}
            </h1>

            <p className="text-sm sm:text-base text-[#F8F7E6]/90 leading-relaxed">
              {currentItem.subtitle}
            </p>

            <div className="pt-2">
              <Link
                href={currentItem.ctaHref}
                className="inline-flex items-center gap-2 bg-[#F8F7E6] hover:bg-[#84CDA7] text-[#152B23] font-heading font-bold text-sm sm:text-base px-6 py-3 rounded-full transition-colors shadow-md"
              >
                {currentItem.ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}