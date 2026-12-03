"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowUpRight, Wrench, UserCheck, Compass } from "lucide-react";

const LEFT_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85",
    alt: "Practical Lab & Hardware Diagnostics",
  },
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85",
    alt: "Collaborative Learning & Mentor Guidance",
  },
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
    alt: "Structured Project & Career Readiness",
  },
];

const WHY_CHOOSE_POINTS = [
  {
    id: "practical-labs",
    title: "Practical Lab-First Training",
    description:
      "Learn by doing in structured lab sessions and real workflows—turning concepts into confident, everyday execution.",
    icon: Wrench,
  },
  {
    id: "mentor-guidance",
    title: "1-on-1 Mentor Guidance",
    description:
      "Receive direct feedback and practical support from mentors who help you clear doubts early and build steady habits.",
    icon: UserCheck,
  },
  {
    id: "career-readiness",
    title: "Structured Career Readiness",
    description:
      "Build real project work, communication confidence, and clear direction tailored to modern workplace roles.",
    icon: Compass,
  },
];

export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  // Overall entry -> peak -> exit progress (78% -> 100% -> 78%)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Top-of-section reaching 0vh progress (starts shrinking once section top hits viewport top)
  const { scrollYProgress: topExitProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.85,
  });

  const smoothTopExit = useSpring(topExitProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.8,
  });

  // 78% on enter -> 100% in view -> 78% on exit
  const baseScale = useTransform(
    smoothProgress,
    [0, 0.35, 0.65, 1],
    [0.78, 1, 1, 0.78]
  );

  // Additional smooth reduction once section top reaches 0vh
  const topReachScale = useTransform(smoothTopExit, [0, 0.65], [1, 0.78]);

  const combinedScale = useTransform(
    [baseScale, topReachScale],
    ([a, b]) => Math.min(a as number, b as number)
  );

  const cardRadius = useTransform(
    [baseScale, topReachScale],
    ([a, b]) => {
      const s = Math.min(a as number, b as number);
      return s < 0.96 ? "28px" : "20px";
    }
  );

  return (
    <section
      ref={sectionRef}
      id="why-choose-us"
      data-navbar-theme="light"
      className="w-full min-h-[100dvh] flex items-center py-12 sm:py-14 lg:py-16 px-4 sm:px-[5%] lg:px-[6%] bg-[#F8F7E6] text-[#152B23] border-t border-[#C8A065]/30 overflow-x-clip"
    >
      <motion.div
        style={{ scale: combinedScale, borderRadius: cardRadius }}
        className="max-w-[1400px] w-full mx-auto origin-center will-change-transform"
      >
        {/* MOBILE VIEW (< lg) */}
        <div className="flex flex-col gap-4 lg:hidden">
          <div className="space-y-1.5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#A54C2E]">
              The Zeelead Advantage
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight leading-[1.1] text-[#152B23]">
              Why Choose{" "}
              <span className="inline-block bg-[#84CDA7] text-[#152B23] px-3 py-0.5 rounded-tl-2xl rounded-br-2xl -rotate-1">
                Zeelead?
              </span>
            </h2>
          </div>

          {WHY_CHOOSE_POINTS.map((point, idx) => {
            const Icon = point.icon;
            const img = LEFT_IMAGES[idx];
            return (
              <div key={point.id} className="flex flex-col gap-2.5">
                <div className="relative w-full h-36 sm:h-44 rounded-2xl overflow-hidden bg-[#FFFDF7] border border-[#C8A065]/35 shadow-sm">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-[#FFFDF7] border border-[#C8A065]/30 p-3.5 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-[#152B23] text-[#84CDA7] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="space-y-0.5">
                    <h3 className="font-heading text-sm sm:text-base font-extrabold text-[#152B23] leading-snug">
                      {point.title}
                    </h3>
                    <p className="text-xs text-[#152B23]/80 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="pt-1">
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#152B23] hover:bg-[#84CDA7] text-[#F8F7E6] hover:text-[#152B23] font-heading font-bold text-xs sm:text-sm transition-colors"
            >
              <span>Book Counselling Today</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* DESKTOP VIEW (lg+): Wider Clean Layout */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-3.5">
            {LEFT_IMAGES.map((img) => (
              <div
                key={img.alt}
                className="relative w-full h-[148px] xl:h-[164px] rounded-2xl xl:rounded-3xl overflow-hidden bg-[#FFFDF7] border border-[#C8A065]/35 shadow-sm"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 space-y-4 xl:space-y-5">
            <div className="space-y-1.5">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#A54C2E]">
                The Zeelead Advantage
              </span>

              <h2 className="font-heading text-3xl xl:text-4xl font-extrabold tracking-tight leading-[1.1] text-[#152B23]">
                Why Choose{" "}
                <span className="inline-block bg-[#84CDA7] text-[#152B23] px-3.5 py-0.5 rounded-tl-2xl rounded-br-2xl -rotate-1">
                  Zeelead?
                </span>
              </h2>

              <p className="text-xs xl:text-sm text-[#152B23]/80 leading-relaxed max-w-2xl">
                Discover the practical approach and focused support that set us
                apart and propel your learning journey forward.
              </p>
            </div>

            <div className="space-y-3">
              {WHY_CHOOSE_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.id}
                    className="flex items-start gap-3.5 rounded-2xl bg-[#FFFDF7] border border-[#C8A065]/30 p-3.5 xl:p-4 transition-colors hover:border-[#152B23]/30 shadow-sm"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#152B23] text-[#84CDA7] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="space-y-0.5">
                      <h3 className="font-heading text-sm xl:text-base font-extrabold text-[#152B23] leading-snug">
                        {point.title}
                      </h3>
                      <p className="text-xs text-[#152B23]/80 leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-0.5">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#152B23] hover:bg-[#84CDA7] text-[#F8F7E6] hover:text-[#152B23] font-heading font-bold text-xs xl:text-sm transition-colors"
              >
                <span>Book Counselling Today</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}