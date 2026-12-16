"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  Sparkles,
  Wrench,
  Landmark,
  Briefcase,
  Target,
  Hammer,
  Compass,
} from "lucide-react";

const ROTATE_MS = 3600;

const COURSE_ITEMS = [
  {
    id: "tech",
    tag: "Track 01 • Practical Lab",
    title: "Mobile & Laptop Service Technician",
    detail: "Hands-on diagnostics, component repair & real device servicing.",
    icon: Wrench,
  },
  {
    id: "finance",
    tag: "Track 02 • Applied Commerce",
    title: "Finance & Accounting",
    detail: "Practical bookkeeping, taxation workflows & financial reporting.",
    icon: Landmark,
  },
  {
    id: "management",
    tag: "Track 03 • Operations",
    title: "Management & Administration",
    detail: "Workplace coordination, office systems & team leadership.",
    icon: Briefcase,
  },
];

const PILLARS = [
  { icon: Target, label: "Real-world skills" },
  { icon: Hammer, label: "Hands-on practice" },
  { icon: Compass, label: "Guided career growth" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function BrandStarburst({ className = "w-14 h-14" }: { className?: string }) {
  const rays = Array.from({ length: 18 }, (_, i) => i * 20);
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      {rays.map((angle) => (
        <line
          key={angle}
          x1="50"
          y1="22"
          x2="50"
          y2="6"
          stroke="#84CDA7"
          strokeWidth="4.5"
          strokeLinecap="round"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="10" fill="#EDD2A2" fillOpacity="0.45" />
    </svg>
  );
}

export function Hero2() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % COURSE_ITEMS.length);
    }, ROTATE_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[100dvh] bg-[#F8F7E6] text-[#152B23] overflow-hidden pt-28 rounded-b-[32px] sm:rounded-b-[48px] shadow-sm flex flex-col">
      <style jsx>{`
        @keyframes zeeleadGlare {
          0% {
            background-position: -200% center;
          }
          100% {
            background-position: 200% center;
          }
        }
        .zeelead-glare-text {
          background-image: linear-gradient(
            110deg,
            #152b23 0%,
            #84cda7 35%,
            #c8a065 55%,
            #a54c2e 75%,
            #152b23 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: zeeleadGlare 3.8s linear infinite;
        }
      `}</style>

      {/* BACKGROUND DECOR */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 w-[26rem] h-[26rem] rounded-full bg-[#84CDA7]/25 blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-[26rem] h-[26rem] rounded-full bg-[#EDD2A2]/50 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(#152B23 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "linear-gradient(to bottom, black, transparent 75%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black, transparent 75%)",
          }}
        />
      </div>

      {/* MAIN GRID */}
      <div className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center lg:items-end">
        {/* LEFT: LOGO SPOTLIGHT + HEADLINE + CTA */}
        <div className="order-1 lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-5 sm:gap-6 lg:pb-16">
          {/* Logo spotlight card */}
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: EASE }}
            className="relative inline-flex items-center rounded-2xl bg-white/70 backdrop-blur-md border border-[#C8A065]/50 px-5 py-3 sm:px-7 sm:py-4 shadow-[0_14px_40px_-14px_rgba(21,43,35,0.4)] overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -left-6 -top-6 w-24 h-24 rounded-full bg-[#84CDA7]/30 blur-2xl"
            />
            <img
              src="/images/logodark.png"
              alt="Zeelead – Institute of Advanced Learning"
              className="relative h-11 sm:h-16 lg:h-[4.5rem] w-auto select-none"
            />
            {/* Shine sweep */}
            <motion.span
              aria-hidden="true"
              initial={{ x: "-150%" }}
              animate={{ x: "450%" }}
              transition={{
                duration: 2.2,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: 4,
              }}
              className="absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent"
            />
          </motion.div>

          {/* Headline */}
          <h1
            style={{ fontSize: "clamp(1.75rem, 5.2vw, 3.5rem)" }}
            className="font-heading font-extrabold tracking-tight leading-[1.08]"
          >
            <motion.span
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.1, delay: 0.15, ease: EASE }}
              className="block"
            >
              Your Growth Starts With You,
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
              className="block mt-1"
            >
              Your Journey Starts With{" "}
              <span className="zeelead-glare-text inline-block">Zeelead</span>
              <span className="inline-flex flex-col justify-center gap-1 ml-2 align-middle">
                <span className="w-4 sm:w-5 h-1 rounded-full bg-[#84CDA7] rotate-12" />
                <span className="w-5 sm:w-6 h-1 rounded-full bg-[#C8A065] -rotate-6" />
              </span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
            className="max-w-xl text-sm sm:text-base text-[#152B23]/80 leading-relaxed"
          >
            A practical learning institute focused on real-world skills,
            hands-on practice, and guided career growth.
          </motion.p>

          {/* Pillars */}
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
            className="flex flex-wrap justify-center lg:justify-start gap-2"
          >
            {PILLARS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F8F7E6]/80 border border-[#C8A065]/40 px-3 py-1.5 text-xs font-heading font-semibold text-[#152B23]"
              >
                <Icon className="w-3.5 h-3.5 text-[#A54C2E]" />
                {label}
              </li>
            ))}
          </motion.ul>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#152B23] hover:bg-[#A54C2E] text-[#F8F7E6] font-heading font-semibold text-sm px-6 py-3 transition-colors whitespace-nowrap"
            >
              <CalendarCheck className="w-4 h-4 text-[#84CDA7]" />
              Book Counselling
            </Link>
            <Link
              href="/#courses"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C8A065]/60 bg-[#F8F7E6]/85 hover:bg-[#EDD2A2]/40 text-[#152B23] font-heading font-semibold text-sm px-6 py-3 transition-colors whitespace-nowrap"
            >
              Explore Courses
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* RIGHT: CHARACTER */}
        <div className="order-2 lg:col-span-5 relative flex items-end justify-center h-[22rem] sm:h-[28rem] lg:h-[min(66vh,42rem)]">
          {/* Circle shade */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 bottom-0 h-[92%] aspect-square rounded-full z-[1]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 42%, rgba(237,210,162,0.65), rgba(132,205,167,0.32) 68%, rgba(248,247,230,0.1) 100%)",
            }}
          />

          <motion.img
            src="/images/person1.webp"
            alt="Zeelead learner"
            initial={{ opacity: 0, y: 120 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.3, ease: EASE }}
            className="relative z-10 h-full w-auto max-w-none object-contain object-bottom select-none pointer-events-none"
          />

          {/* Floating chips */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
            className="hidden sm:flex absolute z-20 top-[8%] left-0 lg:-left-4 items-center gap-2 rounded-2xl bg-[#F8F7E6]/85 backdrop-blur-md border border-[#C8A065]/45 px-3.5 py-2 shadow-md"
          >
            <BrandStarburst className="w-7 h-7" />
            <span className="font-heading text-xs font-bold">
              Lead Beyond Limits
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.3, ease: EASE }}
            className="hidden sm:flex absolute z-20 top-[42%] right-0 lg:-right-2 items-center gap-2 rounded-2xl bg-[#152B23] text-[#F8F7E6] px-3.5 py-2 shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#84CDA7]" />
            <span className="font-heading text-xs font-semibold">
              Learn by doing
            </span>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM COURSE DOCK: character stands on this band */}
      <div className="relative z-20 bg-[#152B23] text-[#F8F7E6] mt-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="flex items-center justify-between mb-3 text-[11px] font-bold uppercase tracking-wider text-[#F8F7E6]/60">
            <span>Featured Courses</span>
            <span className="text-[#84CDA7]">
              0{active + 1} / 0{COURSE_ITEMS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {COURSE_ITEMS.map((item, idx) => {
              const isActive = idx === active;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-pressed={isActive}
                  className={`relative overflow-hidden text-left rounded-2xl border p-4 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-[#84CDA7] text-[#152B23] border-[#84CDA7] md:-translate-y-1 shadow-lg"
                      : "bg-[#F8F7E6]/5 text-[#F8F7E6] border-[#F8F7E6]/15 hover:bg-[#F8F7E6]/10"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isActive ? "text-[#152B23]/70" : "text-[#EDD2A2]"
                      }`}
                    >
                      {item.tag}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isActive
                          ? "bg-[#152B23] text-[#84CDA7]"
                          : "bg-[#F8F7E6]/10 text-[#84CDA7]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>
                  <p className="mt-2 font-heading text-sm sm:text-base font-extrabold leading-snug">
                    {item.title}
                  </p>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      isActive ? "text-[#152B23]/80" : "text-[#F8F7E6]/65"
                    }`}
                  >
                    {item.detail}
                  </p>

                  {/* Auto-rotate progress bar */}
                  {isActive && (
                    <motion.span
                      key={`progress-${active}`}
                      aria-hidden="true"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: ROTATE_MS / 1000, ease: "linear" }}
                      className="absolute bottom-0 left-0 h-1 bg-[#152B23]/70"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}