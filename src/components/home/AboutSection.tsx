"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PhoneCall, Sparkles } from "lucide-react";

const TITLE_LINES = [
  "Turning Learning Into",
  "Real-World Capability",
];

const BODY_LINES = [
  "At Zeelead Institute of Advanced Learning,",
  "we believe education should go beyond textbooks and certificates.",
  "Through practical labs, guided mentorship, and industry-relevant",
  "skills in hardware servicing, finance, and administration, we help",
  "learners build confidence and lasting career momentum.",
];

function LeftToRightSweepLine({
  text,
  delay = 0,
  duration = 0.75,
  className = "",
  highlightPart,
  highlightClassName = "text-[#84CDA7]",
  leadPart,
  leadClassName = "text-[#EDD2A2] font-semibold",
}: {
  text: string;
  delay?: number;
  duration?: number;
  className?: string;
  highlightPart?: string;
  highlightClassName?: string;
  leadPart?: string;
  leadClassName?: string;
}) {
  const renderFormattedText = () => {
    if (highlightPart && text.includes(highlightPart)) {
      const [before, after] = text.split(highlightPart);
      return (
        <>
          {before}
          <span className={highlightClassName}>{highlightPart}</span>
          {after}
        </>
      );
    }
    if (leadPart && text.startsWith(leadPart)) {
      const rest = text.slice(leadPart.length);
      return (
        <>
          <span className={leadClassName}>{leadPart}</span>
          {rest}
        </>
      );
    }
    return text;
  };

  return (
    <span className={`relative inline-block overflow-hidden align-bottom ${className}`}>
      {/* Revealed Content (slides subtly & becomes visible as the sweep passes left-to-right) */}
      <motion.span
        initial={{ opacity: 0.15, x: -14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="inline-block will-change-transform"
      >
        {renderFormattedText()}
      </motion.span>

      {/* Left-to-Right Passing Effect Beam */}
      <motion.span
        aria-hidden="true"
        initial={{ x: "-105%", opacity: 0.9 }}
        whileInView={{ x: "125%", opacity: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: duration + 0.15,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-transparent via-[#84CDA7]/45 to-[#EDD2A2]/20 blur-[2px] will-change-transform"
      />
    </span>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      data-navbar-theme="dark"
      className="relative w-full bg-[#152B23] text-[#F8F7E6] py-16 sm:py-24 lg:py-8 px-4 sm:px-8 lg:px-14"
    >
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* CENTERED TITLE + CENTERED CONTENT BELOW */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F7E6]/10 border border-[#84CDA7]/30 text-[#84CDA7] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#EDD2A2]" />
            <span>About Zeelead</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-[#F8F7E6] flex flex-col items-center gap-1">
            <LeftToRightSweepLine
              text={TITLE_LINES[0]}
              delay={0.05}
              duration={0.7}
            />
            <LeftToRightSweepLine
              text={TITLE_LINES[1]}
              highlightPart="Real-World Capability"
              highlightClassName="text-[#84CDA7]"
              delay={0.28}
              duration={0.75}
            />
          </h2>

          <p className="text-sm sm:text-base text-[#F8F7E6]/85 leading-relaxed max-w-2xl flex flex-col items-center gap-1">
            {BODY_LINES.map((line, idx) => (
              <LeftToRightSweepLine
                key={line}
                text={line}
                leadPart={
                  idx === 0
                    ? "At Zeelead Institute of Advanced Learning,"
                    : undefined
                }
                delay={0.55 + idx * 0.16}
                duration={0.65}
              />
            ))}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#152B23] font-heading font-bold text-xs sm:text-sm transition-colors"
            >
              <span>Our Story &amp; Vision</span>
              <motion.span
                className="inline-flex items-center justify-center"
                animate={{ x: [0, 5, 0] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{
                  x: [0, 7, 0],
                  transition: { duration: 0.65, repeat: Infinity },
                }}
              >
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D1E18] hover:bg-[#A54C2E] border border-[#C8A065]/40 text-[#F8F7E6] font-heading font-semibold text-xs sm:text-sm transition-colors"
            >
              <motion.span
                className="inline-flex items-center justify-center text-[#84CDA7] group-hover:text-[#EDD2A2]"
                animate={{
                  rotate: [0, -14, 14, -10, 10, 0],
                  scale: [1, 1.12, 1.12, 1.06, 1.06, 1],
                }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  repeatDelay: 2.2,
                  ease: "easeInOut",
                }}
                whileHover={{
                  rotate: [0, -18, 18, -14, 14, 0],
                  scale: 1.18,
                  transition: { duration: 0.45, repeat: Infinity },
                }}
              >
                <PhoneCall className="w-4 h-4" />
              </motion.span>
              <span>Get In Touch</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}