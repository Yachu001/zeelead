"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Landmark, PhoneCall, Sparkles } from "lucide-react";

export interface FinHeroProps {
  badge?: string;
  denomination?: string;
  serialCode?: string;
  headline?: string;
  highlight?: string;
  subcopy?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

/* -------------------------------------------------------------------------- */
/*  Animation constants                                                        */
/* -------------------------------------------------------------------------- */

/** Number of accordion panels the note is folded into. */
const PANELS = 4;
/** Fold angle (a hair under 180° so the layers never z-fight). */
const FOLD_ANGLE = 172;
/** Seconds each panel takes to swing open. */
const UNFOLD_DURATION = 1.05;
/** Gap between one panel starting to open and the next. */
const UNFOLD_STEP = 0.42;
/** Delay before the first panel starts moving. */
const UNFOLD_BASE = 0.25;
/** Total time until the last panel lies flat. */
const TOTAL_TIME = UNFOLD_BASE + UNFOLD_STEP * (PANELS - 2) + UNFOLD_DURATION;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const NO_MOTION = { duration: 0 };

/* -------------------------------------------------------------------------- */
/*  Dark currency note artwork (rendered once per panel, offset to line up)    */
/* -------------------------------------------------------------------------- */

function NoteFrontArt({ value }: { value: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[2rem] border-[3px] border-[#C8A065]/65 bg-gradient-to-br from-[#071A10] via-[#152B23] to-[#0D5C2F]">
      {/* Guilloche rosettes */}
      <div
        className="absolute left-[14%] top-1/2 aspect-square h-[130%] -translate-y-1/2 rounded-full opacity-[0.16]"
        style={{
          backgroundImage:
            "repeating-radial-gradient(circle, #84CDA7 0 1px, transparent 1px 8px)",
        }}
      />
      <div
        className="absolute left-[86%] top-1/2 aspect-square h-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.16]"
        style={{
          backgroundImage:
            "repeating-radial-gradient(circle, #EDD2A2 0 1px, transparent 1px 8px)",
        }}
      />

      {/* Fine dot grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(#84CDA7 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Centre watermark rings */}
      <div className="absolute left-1/2 top-1/2 aspect-square h-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#C8A065]/25" />
      <div className="absolute left-1/2 top-1/2 aspect-square h-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#84CDA7]/20" />

      {/* Security thread */}
      <div
        className="absolute inset-y-0 left-[72%] w-2"
        style={{
          backgroundImage:
            "repeating-linear-gradient(180deg, rgba(237,210,162,0.42) 0 10px, transparent 10px 16px)",
        }}
      />

      {/* Micro-print band */}
      <div className="absolute inset-x-0 bottom-9 whitespace-nowrap text-center font-mono text-[9px] font-bold uppercase tracking-[0.5em] text-[#EDD2A2]/25 sm:bottom-11">
        {"★ PRACTICAL FINANCE ★ ZEELEAD ★ LEDGER ★ ".repeat(10)}
      </div>

      {/* Large corner numerals */}
      <span className="absolute bottom-5 left-8 font-mono text-2xl font-black text-[#EDD2A2]/30 sm:bottom-6 sm:left-10 sm:text-4xl">
        {value}
      </span>
      <span className="absolute bottom-5 right-8 font-mono text-2xl font-black text-[#EDD2A2]/30 sm:bottom-6 sm:right-10 sm:text-4xl">
        {value}
      </span>

      {/* Engraved inner border */}
      <div className="absolute inset-3 rounded-[1.5rem] border-2 border-dashed border-[#C8A065]/45 sm:inset-4" />
    </div>
  );
}

function NoteBackArt() {
  return (
    <div className="relative h-full w-full border-y-[3px] border-[#C8A065]/60 bg-gradient-to-br from-[#071A10] via-[#152B23] to-[#071A10]">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: "radial-gradient(#EDD2A2 1px, transparent 1px)",
          backgroundSize: "10px 10px",
        }}
      />
      <div className="absolute left-1/2 top-1/2 aspect-square h-3/5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#84CDA7]/30" />
      <div className="absolute inset-3 border border-dashed border-[#C8A065]/40" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  One folding panel — nested so every hinge inherits its parent's rotation   */
/* -------------------------------------------------------------------------- */

interface FoldPanelProps {
  index: number;
  reduced: boolean;
  value: string;
}

function FoldPanel({ index, reduced, value }: FoldPanelProps) {
  const isRoot = index === 0;
  const isLast = index === PANELS - 1;
  // Alternate the hinge direction so the paper zig-zags like an accordion.
  const direction = index % 2 === 1 ? 1 : -1;

  const transition = reduced
    ? NO_MOTION
    : {
        duration: UNFOLD_DURATION,
        delay: UNFOLD_BASE + UNFOLD_STEP * (index - 1),
        ease: EASE,
      };

  const hingeVariants: Variants = {
    closed: { rotateY: isRoot ? 0 : direction * FOLD_ANGLE },
    open: { rotateY: 0, transition },
  };

  const shadeVariants: Variants = {
    closed: { opacity: 0.6 },
    open: {
      opacity: 0,
      transition: reduced ? NO_MOTION : { ...transition, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={hingeVariants}
      className={`absolute inset-y-0 ${isRoot ? "left-0" : "left-full"}`}
      style={{
        width: isRoot ? `${100 / PANELS}%` : "100%",
        originX: 0,
        originY: 0.5,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Front face: a slice of the full-width printed artwork */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden"
        style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
      >
        <div
          className="absolute inset-y-0"
          style={{ width: `${PANELS * 100}%`, left: `-${index * 100}%` }}
        >
          <NoteFrontArt value={value} />
        </div>

        {/* Crease highlight along the hinge */}
        {!isRoot && (
          <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/35 via-[#EDD2A2]/10 to-transparent" />
        )}

        {/* Depth shading that lifts as the panel flattens */}
        {!isRoot && (
          <motion.div
            variants={shadeVariants}
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 to-black/15"
          />
        )}
      </div>

      {/* Back face: shown while the panel is folded over */}
      {!isRoot && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 overflow-hidden ${isLast ? "rounded-r-[2rem]" : ""}`}
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <NoteBackArt />
        </div>
      )}

      {/* Next panel hinges off this panel's right edge */}
      {!isLast && <FoldPanel index={index + 1} reduced={reduced} value={value} />}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                       */
/* -------------------------------------------------------------------------- */

export function FinHero({
  badge = "ZEELEAD FINANCE SCHOOL • PRACTICAL TRACK",
  denomination = "₹500 • FIN",
  serialCode = "ZLD 2026 FIN 01",
  headline = "Master Practical",
  highlight = "Finance & Accounting",
  subcopy = "Build real-world confidence in accounting workflows, GST & taxation basics, financial statements, and business numbers through hands-on practice.",
  primaryCtaLabel = "Enquire Now",
  primaryCtaHref = "/contact",
  secondaryCtaLabel = "View Syllabus",
  secondaryCtaHref = "#fin-syllabus",
}: FinHeroProps) {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReduced(prefersReduced);
    // Wait one frame so the folded state is painted before opening.
    const frame = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const noteValue = denomination.split("•")[0].trim() || "₹500";

  // The whole note drifts from a centred, tilted, folded strip to full width.
  const stageVariants: Variants = {
    closed: { x: "37.5%", rotateX: 10, rotateY: -18, scale: 0.92 },
    open: {
      x: "0%",
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      transition: reduced ? NO_MOTION : { duration: TOTAL_TIME, ease: EASE },
    },
  };

  // Printed text is revealed panel-by-panel, following the flat frontier.
  const contentVariants: Variants = {
    closed: { clipPath: "inset(0 100% 0 0)" },
    open: reduced
      ? { clipPath: "inset(0 0% 0 0)", transition: NO_MOTION }
      : {
          clipPath: [
            "inset(0 100% 0 0)",
            "inset(0 75% 0 0)",
            "inset(0 50% 0 0)",
            "inset(0 25% 0 0)",
            "inset(0 0% 0 0)",
          ],
          transition: {
            duration: TOTAL_TIME,
            times: [0, 0.33, 0.58, 0.79, 1],
            ease: "easeInOut",
          },
        },
  };

  return (
    <section
      id="fin-hero"
      data-navbar-theme="light"
      aria-labelledby="fin-hero-heading"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden border-b border-[#C8A065]/35 bg-[#F8F7E6] px-4 pb-16 pt-24 text-[#F8F7E6] sm:px-8 lg:px-14"
    >
      {/* Subtle Light-Theme Brand Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-80 w-80 rounded-full bg-[#84CDA7]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-1/5 h-96 w-96 rounded-full bg-[#EDD2A2]/45 blur-3xl"
      />

      {/* Shadow layer (kept separate: filters flatten 3D) */}
      <div
        className="relative z-10 mx-auto w-full max-w-6xl"
        style={{ filter: "drop-shadow(0 24px 38px rgba(21,43,35,0.26))" }}
      >
        {/* Perspective camera */}
        <div style={{ perspective: 1800, perspectiveOrigin: "50% 35%" }}>
          {/* 3D stage */}
          <motion.div
            initial="closed"
            animate={ready ? "open" : "closed"}
            variants={stageVariants}
            className="relative w-full"
            style={{ transformStyle: "preserve-3d", originX: 0.5, originY: 0.5 }}
          >
            {/* Folding dark currency note (decorative) */}
            <FoldPanel index={0} reduced={reduced} value={noteValue} />

            {/* Printed content inside the dark currency note */}
            <motion.div
              variants={contentVariants}
              className="relative p-6 sm:p-10 lg:p-14"
              style={{ z: 1 }}
            >
              {/* Denomination + serial stamps */}
              <div
                aria-hidden="true"
                className="mb-5 hidden items-center justify-between font-mono text-xs font-extrabold tracking-[0.22em] text-[#EDD2A2]/90 md:flex"
              >
                <span>{denomination}</span>
                <span className="inline-flex items-center gap-1.5 uppercase">
                  <Landmark className="h-3.5 w-3.5 text-[#84CDA7]" />
                  <span>Reserve Ledger Note</span>
                </span>
                <span>{serialCode}</span>
              </div>

              <div className="mx-auto max-w-4xl space-y-5 py-2 text-center sm:space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#071A10]/90 border border-[#C8A065]/45 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#EDD2A2] shadow-sm sm:text-xs">
                  <Sparkles className="h-3.5 w-3.5 text-[#84CDA7]" aria-hidden="true" />
                  <span>{badge}</span>
                </div>

                <h1
                  id="fin-hero-heading"
                  className="font-heading text-3xl font-black leading-[1.06] tracking-tight text-[#F8F7E6] sm:text-5xl lg:text-6xl"
                >
                  {headline}{" "}
                  <span className="mt-1 inline-block rounded-xl bg-[#84CDA7] px-4 py-1 text-[#071A10] sm:mt-0">
                    {highlight}
                  </span>
                </h1>

                <p className="mx-auto max-w-2xl text-sm font-medium leading-relaxed text-[#F8F7E6]/85 sm:text-base lg:text-lg">
                  {subcopy}
                </p>

                <div className="flex flex-col items-center justify-center gap-3.5 pt-2 sm:flex-row sm:gap-4">
                  <Link
                    href={primaryCtaHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#84CDA7] px-7 py-3.5 font-heading text-sm font-extrabold text-[#071A10] shadow-[0_10px_24px_rgba(0,0,0,0.32)] transition-all hover:-translate-y-0.5 hover:bg-[#EDD2A2] sm:w-auto sm:text-base"
                  >
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    <span>{primaryCtaLabel}</span>
                  </Link>

                  <Link
                    href={secondaryCtaHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#C8A065]/65 bg-[#FFFDF7] px-7 py-3.5 font-heading text-sm font-extrabold text-[#152B23] transition-all hover:-translate-y-0.5 hover:bg-[#F8F7E6] sm:w-auto sm:text-base"
                  >
                    <span>{secondaryCtaLabel}</span>
                    <ArrowRight className="h-4 w-4 text-[#0D5C2F]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default FinHero;