"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Building2,
} from "lucide-react";

export interface InfraSlideItem {
  id: string;
  title: string;
  descriptionLines: string[];
  imageUrl: string;
  href: string;
  ctaLabel?: string;
}

const DEFAULT_SLIDES: InfraSlideItem[] = [
  {
    id: "hardware-lab",
    title: "Mobile & Laptop Service Lab",
    descriptionLines: [
      "Hands-on diagnostics and component repair benches",
      "built for real device servicing at our Manjeri campus.",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1920&q=85",
    href: "/infrastructure",
    ctaLabel: "Read More",
  },
  {
    id: "finance-studio",
    title: "Finance & Accounting Studio",
    descriptionLines: [
      "Practical bookkeeping, taxation workflows, and ledger",
      "practice in a structured campus workstation space.",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=85",
    href: "/infrastructure",
    ctaLabel: "Read More",
  },
  {
    id: "management-hub",
    title: "Management & Admin Hub",
    descriptionLines: [
      "Workplace coordination, office systems, and team",
      "operations practiced through guided real-world tasks.",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=85",
    href: "/infrastructure",
    ctaLabel: "Read More",
  },
  {
    id: "campus-hall",
    title: "Campus Training & Review Space",
    descriptionLines: [
      "Collaborative learning environment for lab reviews,",
      "mentor sessions, and focused career preparation.",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=85",
    href: "/infrastructure",
    ctaLabel: "Read More",
  },
];

const AUTO_SLIDE_MS = 3700;
const SMOOTH_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

interface HomeInfrastructureCarouselProps {
  items?: InfraSlideItem[];
  intervalMs?: number;
}

export function HomeInfrastructureCarousel({
  items = DEFAULT_SLIDES,
  intervalMs = AUTO_SLIDE_MS,
}: HomeInfrastructureCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [progress, setProgress] = useState(0);

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);

  const total = items.length;
  const activeItem = items[activeIndex];

  useEffect(() => {
    elapsedRef.current = 0;
    lastTimeRef.current = null;
    setProgress(0);
  }, [activeIndex, intervalMs]);

  useEffect(() => {
    if (total <= 1) return;

    if (isCardHovered) {
      lastTimeRef.current = null;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const delta = now - lastTimeRef.current;
      lastTimeRef.current = now;
      elapsedRef.current += delta;

      if (elapsedRef.current >= intervalMs) {
        elapsedRef.current = 0;
        lastTimeRef.current = now;
        setProgress(0);
        setActiveIndex((prev) => (prev + 1) % total);
      } else {
        setProgress(Math.min(1, elapsedRef.current / intervalMs));
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isCardHovered, total, intervalMs, activeIndex]);

  if (total === 0 || !activeItem) return null;

  const previewCards = Array.from({ length: Math.min(3, total) }, (_, idx) => {
    const itemIndex = (activeIndex + 1 + idx) % total;
    return {
      item: items[itemIndex],
      itemIndex,
      slotPosition: idx,
      isHalf: idx === 2,
    };
  });

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="infrastructure"
      data-navbar-theme="light"
      className="w-full min-h-[90dvh] px-5 sm:px-[7%] lg:px-[6%] pb-10 sm:pb-14 lg:pb-16 text-[#F8F7E6]"
    >
      <div className="relative max-w-7xl h-[70dvh] md:h-[90vh] max-h-[90dvh] w-full mx-auto flex items-center overflow-hidden rounded-[28px] sm:rounded-[32px] bg-[#0D1E18] p-5 sm:p-7 lg:p-8 pr-0 sm:pr-0 lg:pr-0 shadow-2xl">
        {/* 1. FULL-SECTION BACKGROUND: NO OVERLAY, SMOOTH EASE SCALE-TO-FIT */}
        <AnimatePresence mode="sync">
          <motion.div
            key={`bg-${activeItem.id}`}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: SMOOTH_EASE }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            <motion.img
              layoutId={`infra-img-${activeItem.id}`}
              transition={{ duration: 1.25, ease: SMOOTH_EASE }}
              src={activeItem.imageUrl}
              alt={activeItem.title}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* 2. MAIN CONTENT */}
        <div className="relative z-10 w-full flex flex-col justify-between lg:grid lg:grid-cols-12 gap-8 lg:gap-6 items-start lg:items-center">
          {/* LEFT SIDE: FIXED TOP SUBTITLE + LINE-BY-LINE ANIMATED CONTENT + TIMER-FILL READ MORE */}
          <div className="lg:col-span-5 flex items-center justify-start w-full pr-5 lg:pr-4">
            <div className="w-full max-w-md flex flex-col justify-center items-start text-left space-y-3.5">
              {/* FIXED TOP SUBTITLE */}
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#EDD2A2] [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]">
                <Building2 className="w-3.5 h-3.5 text-[#84CDA7] shrink-0" />
                <span>
                  Campus Infrastructure • 0{activeIndex + 1} / 0{total}
                </span>
              </div>

              {/* LINE-BY-LINE ANIMATION: SMOOTH EASE FROM BOTTOM TO POSITION */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`lines-${activeItem.id}`}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.12,
                        delayChildren: 0.05,
                      },
                    },
                    exit: {
                      transition: {
                        staggerChildren: 0.05,
                        staggerDirection: -1,
                      },
                    },
                  }}
                  className="w-full space-y-2.5"
                >
                  <motion.h2
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.7,
                          ease: SMOOTH_EASE,
                        },
                      },
                      exit: {
                        opacity: 0,
                        y: -10,
                        transition: { duration: 0.35, ease: SMOOTH_EASE },
                      },
                    }}
                    className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.1] text-[#F8F7E6] [text-shadow:0_3px_16px_rgba(0,0,0,0.95)]"
                  >
                    {activeItem.title}
                  </motion.h2>

                  <div className="space-y-1">
                    {activeItem.descriptionLines.map((line, lineIdx) => (
                      <motion.p
                        key={`${activeItem.id}-line-${lineIdx}`}
                        variants={{
                          hidden: { opacity: 0, y: 14 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            transition: {
                              duration: 0.65,
                              ease: SMOOTH_EASE,
                            },
                          },
                          exit: {
                            opacity: 0,
                            y: -8,
                            transition: { duration: 0.3, ease: SMOOTH_EASE },
                          },
                        }}
                        className="text-xs sm:text-sm text-[#F8F7E6] leading-relaxed [text-shadow:0_2px_14px_rgba(0,0,0,0.95)]"
                      >
                        {line}
                      </motion.p>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* READ MORE BUTTON WITH TIMER-BASED BACKGROUND FILL */}
              <div className="pt-1">
                <Link
                  href={activeItem.href}
                  className="relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#84CDA7] text-[#152B23] font-heading font-bold text-xs shadow-lg transition-transform duration-300 ease-out active:scale-[0.98]"
                >
                  <span
                    aria-hidden="true"
                    style={{
                      transform: `scaleX(${progress})`,
                      transformOrigin: "left",
                    }}
                    className="pointer-events-none absolute inset-0 bg-[#A54C2E]"
                  />
                  <span
                    className={`relative z-10 inline-flex items-center gap-2 transition-colors duration-300 ease-out ${
                      progress > 0.55 ? "text-[#F8F7E6]" : "text-[#152B23]"
                    }`}
                  >
                    <span>{activeItem.ctaLabel || "Read More"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: ALIGNED TO END WITH NO PADDING + SMOOTH EASE FORWARD SLIDE */}
          <div className="order-last lg:order-none lg:col-span-7 w-full mt-auto lg:mt-0 flex flex-col items-end justify-end lg:justify-center lg:space-y-4 p-0 m-0 pr-0">
            <div className="w-full overflow-hidden flex justify-end items-end p-0 m-0 pr-0">
              <div className="flex items-end lg:items-center justify-end gap-2.5 sm:gap-3.5 p-0 m-0 pr-0">
                {previewCards.map(({ item, itemIndex, slotPosition, isHalf }) => (
                  <motion.button
                    key={item.id}
                    layout
                    initial={{ opacity: 0.45, x: 48, scale: 0.95 }}
                    animate={{
                      opacity: isHalf ? 0.92 : 1,
                      x: 0,
                      scale: slotPosition === 0 ? 1.02 : 1,
                    }}
                    transition={{
                      layout: { duration: 1.05, ease: SMOOTH_EASE },
                      opacity: { duration: 0.9, ease: SMOOTH_EASE },
                      x: { duration: 1.05, ease: SMOOTH_EASE },
                      scale: { duration: 0.95, ease: SMOOTH_EASE },
                    }}
                    type="button"
                    onMouseEnter={() => setIsCardHovered(true)}
                    onMouseLeave={() => setIsCardHovered(false)}
                    onClick={() => setActiveIndex(itemIndex)}
                    aria-label={`Show ${item.title}`}
                    className={`group relative shrink-0 p-0 overflow-hidden border ${
                      slotPosition === 0
                        ? "border-[#84CDA7]"
                        : "border-[#EDD2A2]/50 hover:border-[#84CDA7]"
                    } shadow-2xl transition-colors duration-300 ease-out cursor-pointer ${
                      isHalf
                        ? "w-14 sm:w-20 lg:w-28 h-32 sm:h-40 lg:h-64 rounded-tl-xl lg:rounded-tl-2xl rounded-bl-none lg:rounded-bl-2xl rounded-tr-none rounded-br-none"
                        : "w-28 sm:w-36 lg:w-56 h-32 sm:h-40 lg:h-64 rounded-t-xl lg:rounded-2xl rounded-b-none lg:rounded-b-2xl"
                    }`}
                  >
                    <motion.img
                      layoutId={`infra-img-${item.id}`}
                      transition={{ duration: 1.25, ease: SMOOTH_EASE }}
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* DESKTOP ONLY: LEFT & RIGHT ARROWS IN BRAND CIRCLES */}
            <div className="hidden lg:flex items-center justify-end gap-3 mt-2 pr-6">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="w-10 h-10 rounded-full bg-[#F8F7E6] hover:bg-[#84CDA7] text-[#152B23] flex items-center justify-center shadow-lg transition-colors duration-300 ease-out cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="w-10 h-10 rounded-full bg-[#F8F7E6] hover:bg-[#84CDA7] text-[#152B23] flex items-center justify-center shadow-lg transition-colors duration-300 ease-out cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}