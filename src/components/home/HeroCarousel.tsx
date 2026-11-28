"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";

interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaLabel: string;
  ctaHref: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    title: "Practical Skills for Real Careers",
    subtitle:
      "Hands-on offline training at Zeelead in Manjeri with live labs and mentor guidance.",
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1920&q=85",
    ctaLabel: "Explore Courses",
    ctaHref: "/courses",
  },
  {
    id: "slide-2",
    title: "Mobile & Laptop Service Technician",
    subtitle:
      "Master diagnostics, hardware repair, and practical troubleshooting in dedicated lab sessions.",
    imageUrl:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1920&q=85",
    ctaLabel: "View Tech Track",
    ctaHref: "/courses",
  },
  {
    id: "slide-3",
    title: "Corporate Finance & Accounting",
    subtitle:
      "Build real-world confidence in accounting workflows, taxation, and financial reporting.",
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1920&q=85",
    ctaLabel: "View Finance Track",
    ctaHref: "/courses",
  },
  {
    id: "slide-4",
    title: "Management & Administration",
    subtitle:
      "Develop operational leadership, coordination, and workplace readiness for growing teams.",
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1920&q=85",
    ctaLabel: "View Management Track",
    ctaHref: "/courses",
  },
];

const SLIDE_INTERVAL = 5500;

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[activeIndex];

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
      className="relative w-full h-screen max-h-[100dvh] overflow-hidden flex items-center justify-center"
    >
      {/* Background Image Carousel — No Overlay */}
      <AnimatePresence mode="sync">
        <motion.img
          key={currentSlide.id}
          src={currentSlide.imageUrl}
          alt={currentSlide.title}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover object-center select-none"
        />
      </AnimatePresence>

      {/* Centered Content — No Card, Blurred Backdrop Directly Behind Text */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={`text-${currentSlide.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col items-center space-y-4"
          >
            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#82f525] backdrop-blur-xs  px-5 py-2.5 rounded-2xl">
              {currentSlide.title}
            </h1>

            <p className="text-sm sm:text-lg font-medium text-[#82f525] max-w-xl backdrop-blur-xs px-4 py-2 rounded-xl leading-relaxed">
              {currentSlide.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                href={currentSlide.ctaHref}
                className="inline-flex items-center gap-2 bg-forest/30 text-cream hover:bg-forest/10 font-heading font-semibold text-sm sm:text-base px-6 py-3 rounded-full backdrop-blur-md transition-colors"
              >
                {currentSlide.ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2  hover:bg-[#82f525] text-forest font-heading font-semibold text-sm sm:text-base px-6 py-3 rounded-full  transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                Book Counselling
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Minimal Slide Switcher Dots */}
        <div className="mt-6 inline-flex items-center gap-2  px-3 py-1.5 rounded-full">
          {HERO_SLIDES.map((slide, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show slide ${index + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  active ? "w-6 bg-forest" : "w-2 bg-forest/40 hover:bg-forest/70"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}