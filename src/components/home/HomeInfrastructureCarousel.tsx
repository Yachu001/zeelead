"use client";

import { useState, useEffect } from "react";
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
  description: string;
  imageUrl: string;
  href: string;
  ctaLabel?: string;
}

const DEFAULT_SLIDES: InfraSlideItem[] = [
  {
    id: "hardware-lab",
    title: "Mobile & Laptop Service Lab",
    description:
      "Hands-on diagnostics, component repair, and real device servicing benches built for practical technician training at our Manjeri campus.",
    imageUrl:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1920&q=85",
    href: "/infrastructure",
    ctaLabel: "Read More",
  },
  {
    id: "finance-studio",
    title: "Finance & Accounting Studio",
    description:
      "Practical bookkeeping, taxation workflows, and business financial reporting practiced in a structured workstation environment.",
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=85",
    href: "/infrastructure",
    ctaLabel: "Read More",
  },
  {
    id: "management-hub",
    title: "Management & Admin Hub",
    description:
      "Workplace coordination, office systems, and operational leadership practiced through real-world team scenarios.",
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=85",
    href: "/infrastructure",
    ctaLabel: "Read More",
  },
  {
    id: "campus-hall",
    title: "Campus Training & Review Space",
    description:
      "Dedicated learning and mentorship space for interactive sessions, lab reviews, and one-on-one career guidance.",
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=85",
    href: "/infrastructure",
    ctaLabel: "Read More",
  },
];

const AUTO_SLIDE_MS = 5500;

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

  const total = items.length;
  const activeItem = items[activeIndex];

  useEffect(() => {
    if (isCardHovered || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [isCardHovered, total, intervalMs, activeIndex]);

  if (total === 0 || !activeItem) return null;

  const previewCards = Array.from({ length: Math.min(3, total) }, (_, idx) => {
    const itemIndex = (activeIndex + 1 + idx) % total;
    return {
      item: items[itemIndex],
      itemIndex,
      isHalf: idx === 2,
    };
  });

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="infrastructure"
      data-navbar-theme="dark"
      className="relative w-full min-h-[38rem] lg:min-h-[44rem] overflow-hidden bg-[#152B23] text-[#F8F7E6] flex items-stretch lg:items-center pt-24 pb-0 lg:pt-32 lg:pb-24"
    >
      {/* FULL-WIDTH ACTIVE BACKGROUND IMAGE WITH TOP CORNER RADIUS — NO OVERLAY */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`bg-${activeItem.id}`}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0 rounded-t-[32px] sm:rounded-t-[48px] overflow-hidden pointer-events-none"
        >
          <img
            src={activeItem.imageUrl}
            alt={activeItem.title}
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* MAIN CONTENT */}
      <div className="relative z-10 w-full max-w-[1440px] ml-auto pl-4 sm:pl-6 lg:pl-8 pr-0 flex flex-col justify-between lg:grid lg:grid-cols-12 gap-8 lg:gap-8 items-start lg:items-center lg:translate-y-4">
        {/* LEFT SIDE: FIXED HEADER & READ MORE BUTTON; ANIMATED CONTENT FROM BOTTOM */}
        <div className="lg:col-span-5 flex items-center justify-start pr-4 lg:pr-0 w-full pb-4 lg:pb-0">
          <div className="w-full max-w-md lg:scale-[0.9] origin-left flex flex-col justify-center items-start text-left space-y-3">
            {/* FIXED HEADER: ICON + CAMPUS INFRASTRUCTURE + 0X / 04 */}
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#EDD2A2] [text-shadow:0_2px_10px_rgba(21,43,35,0.95)]">
              <Building2 className="w-3.5 h-3.5 text-[#84CDA7] shrink-0" />
              <span>
                Campus Infrastructure • 0{activeIndex + 1} / 0{total}
              </span>
            </div>

            {/* ANIMATED CONTENT: COMES FROM BOTTOM SIMULTANEOUSLY WHEN BG CHANGES */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${activeItem.id}`}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-full space-y-2.5"
              >
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.1] text-[#F8F7E6] [text-shadow:0_3px_14px_rgba(21,43,35,0.95)]">
                  {activeItem.title}
                </h2>

                <p className="text-xs sm:text-sm text-[#F8F7E6] leading-relaxed [text-shadow:0_2px_12px_rgba(21,43,35,0.95)]">
                  {activeItem.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* FIXED READ MORE BUTTON */}
            <div className="pt-0.5">
              <Link
                href={activeItem.href}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#152B23] font-heading font-bold text-xs shadow-lg transition-all"
              >
                <span>{activeItem.ctaLabel || "Read More"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE (BOTTOM-0 & RIGHT-0 ON MOBILE): LARGER CARDS FLUSH TO BOTTOM & RIGHT, NO ARROWS ON MOBILE */}
        <div className="order-last lg:order-none lg:col-span-7 w-full mt-auto lg:mt-0 flex flex-col items-end justify-end lg:justify-center lg:space-y-4 p-1 m-0 pr-0">
          <div className="w-full overflow-hidden flex justify-end items-end p-0 m-0 pr-0">
            <div className="flex items-end lg:items-center justify-end gap-2.5 sm:gap-3.5 p-0 m-0 pr-0">
              {previewCards.map(({ item, itemIndex, isHalf }) => (
                <button
                  key={`${item.id}-${itemIndex}`}
                  type="button"
                  onMouseEnter={() => setIsCardHovered(true)}
                  onMouseLeave={() => setIsCardHovered(false)}
                  onClick={() => setActiveIndex(itemIndex)}
                  aria-label={`Show ${item.title}`}
                  className={`group relative shrink-0 p-0 overflow-hidden border border-[#EDD2A2]/50 hover:border-[#84CDA7] shadow-2xl transition-all duration-300 cursor-pointer ${
                    isHalf
                      ? "w-14 sm:w-20 lg:w-28 h-32 sm:h-40 lg:h-64 rounded-tl-xl lg:rounded-tl-2xl rounded-bl-none lg:rounded-bl-2xl rounded-tr-none rounded-br-none opacity-90 hover:opacity-100"
                      : "w-28 sm:w-36 lg:w-56 h-32 sm:h-40 lg:h-64 rounded-t-xl lg:rounded-2xl rounded-b-none lg:rounded-b-2xl opacity-100"
                  }`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* DESKTOP ONLY: LEFT & RIGHT ARROWS IN BRAND CIRCLES */}
          <div className="hidden lg:flex items-center justify-end gap-3 mt-2 pr-4 sm:pr-6 lg:pr-8">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="w-10 h-10 rounded-full bg-[#F8F7E6] hover:bg-[#84CDA7] text-[#152B23] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="w-10 h-10 rounded-full bg-[#F8F7E6] hover:bg-[#84CDA7] text-[#152B23] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}