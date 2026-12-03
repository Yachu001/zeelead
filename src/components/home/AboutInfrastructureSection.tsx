"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export function AboutInfrastructureSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Tracks scroll progress from when section top enters viewport bottom ("start end")
  // through centered full-screen ("center center") to when section bottom leaves viewport top ("end start")
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Maps scroll progress symmetrically (works identically scrolling down & up):
  // Enter (0) -> 50% size | Full-screen peak (0.4 - 0.6) -> 100% size | Exit (1) -> 50% size
  const height = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 1],
    ["50vh", "100vh", "100vh", "50vh"]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 1],
    [0.9, 1, 1, 0.9]
  );
  const borderRadius = useTransform(
    scrollYProgress,
    [0, 0.4, 0.6, 1],
    ["32px", "0px", "0px", "32px"]
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-[140vh] flex items-center justify-center bg-[#F8F7E6]"
    >
      <motion.section
        id="about-infrastructure"
        data-navbar-theme="light"
        style={{ height, scale, borderRadius }}
        className="sticky top-0 w-full bg-[#152B23] text-[#F8F7E6] px-4 sm:px-8 lg:px-14 border-y border-[#84CDA7]/20 flex items-center overflow-hidden shadow-xl will-change-transform"
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F8F7E6]/10 border border-[#84CDA7]/30 text-[#84CDA7] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#EDD2A2]" />
                <span>About Zeelead • Who We Are</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-[#F8F7E6]">
                Not Just Classroom Theory.{" "}
                <span className="text-[#84CDA7]">
                  Real Tools, Real Practice, Real Momentum.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-[#071A10] text-[#F8F7E6] p-6 sm:p-8 space-y-5 border border-[#C8A065]/35">
              <p className="text-sm sm:text-base text-[#F8F7E6]/85 leading-relaxed">
                At{" "}
                <strong className="text-[#EDD2A2] font-semibold">
                  Zeelead Institute of Advanced Learning
                </strong>
                , we believe talent grows fastest when learners get their hands
                on real workflows early. Your growth starts with you—and our
                practical labs, dedicated mentors, and structured tracks help
                turn effort into career readiness.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#152B23] font-heading font-bold text-xs sm:text-sm transition-colors"
                >
                  <span>Our Story &amp; Vision</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#152B23] hover:bg-[#A54C2E] border border-[#C8A065]/40 text-[#F8F7E6] font-heading font-semibold text-xs sm:text-sm transition-colors"
                >
                  <span>Visit Campus</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}