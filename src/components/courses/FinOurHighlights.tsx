"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Briefcase,
  Calculator,
  FileSpreadsheet,
  Sparkles,
  Users,
  Wifi,
} from "lucide-react";

export interface FinHighlightItem {
  id: string;
  number: string;
  title: string;
  description: string;
  detailTag: string;
  icon: "accounting" | "erp" | "classroom" | "prep";
}

export interface FinOurHighlightsProps {
  eyebrow?: string;
  headingPrefix?: string;
  headingHighlight?: string;
  subheading?: string;
  highlights?: FinHighlightItem[];
}

const DEFAULT_FIN_HIGHLIGHTS: FinHighlightItem[] = [
  {
    id: "live-accounting-tax",
    number: "01",
    title: "Live Accounting & Tax Labs",
    description:
      "Work through realistic vouchers, reconciliations, and tax scenarios instead of memorizing theory.",
    detailTag: "Practical Ledgers",
    icon: "accounting",
  },
  {
    id: "erp-spreadsheet",
    number: "02",
    title: "ERP & Spreadsheet Fluency",
    description:
      "Build practical speed with Tally Prime, Zoho Books, Excel financial models, and reporting workflows.",
    detailTag: "Tools & Sheets",
    icon: "erp",
  },
  {
    id: "guided-classroom",
    number: "03",
    title: "Guided Classroom Practice",
    description:
      "Structured offline sessions with direct trainer feedback on ledgers, sheets, and monthly closings.",
    detailTag: "Mentor Coaching",
    icon: "classroom",
  },
  {
    id: "interview-prep",
    number: "04",
    title: "Interview & Accounting Prep",
    description:
      "Practice real finance interview questions, entry tests, and case walk-throughs before graduating.",
    detailTag: "Career Readiness",
    icon: "prep",
  },
];

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function renderHighlightIcon(icon: FinHighlightItem["icon"]) {
  const cls = "h-4 w-4";
  switch (icon) {
    case "accounting":
      return <Calculator className={cls} aria-hidden="true" />;
    case "erp":
      return <FileSpreadsheet className={cls} aria-hidden="true" />;
    case "classroom":
      return <Users className={cls} aria-hidden="true" />;
    case "prep":
      return <Briefcase className={cls} aria-hidden="true" />;
  }
}

/* -------------------------------------------------------------------------- */
/*  Metallic EMV Chip SVG                                                      */
/* -------------------------------------------------------------------------- */

function CardChip({ darkVariant }: { darkVariant: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`relative h-8 w-11 shrink-0 overflow-hidden rounded-md border ${
        darkVariant
          ? "border-[#EDD2A2]/70 bg-gradient-to-br from-[#EDD2A2] via-[#C8A065] to-[#8C6734] shadow-[inset_0_1px_1px_rgba(255,255,255,0.55)]"
          : "border-[#152B23]/45 bg-gradient-to-br from-[#F8F7E6] via-[#EDD2A2] to-[#C8A065] shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)]"
      }`}
    >
      <svg
        viewBox="0 0 44 32"
        className="h-full w-full stroke-[#152B23]/55"
        fill="none"
        strokeWidth="1.2"
      >
        <path d="M0 11 H13 M31 11 H44 M0 21 H13 M31 21 H44" />
        <rect x="13" y="6" width="18" height="20" rx="2.5" />
        <path d="M22 6 V11 M22 21 V26 M13 16 H18 M26 16 H31" />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Interactive 3D Credit / Finance Card                                     */
/* -------------------------------------------------------------------------- */

interface CreditHighlightCardProps {
  item: FinHighlightItem;
  idx: number;
  isFlipped: boolean;
  onToggle: () => void;
}

function CreditHighlightCard({
  item,
  idx,
  isFlipped,
  onToggle,
}: CreditHighlightCardProps) {
  const reduced = useReducedMotion();
  const isDarkCard = idx % 2 === 1;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 170, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 170, damping: 20, mass: 0.6 });

  const flip = useMotionValue(0);
  const lift = useMotionValue(0);
  const firstRun = useRef(true);

  useEffect(() => {
    const flipAnim = animate(flip, isFlipped ? 180 : 0, {
      duration: reduced ? 0 : 0.85,
      ease: SMOOTH_EASE,
    });
    let liftAnim: ReturnType<typeof animate> | undefined;
    if (!firstRun.current && !reduced) {
      liftAnim = animate(lift, [0, -14, 0], {
        duration: 0.85,
        ease: "easeInOut",
      });
    }
    firstRun.current = false;
    return () => {
      flipAnim.stop();
      liftAnim?.stop();
    };
  }, [isFlipped, flip, lift, reduced]);

  const rotateY = useTransform([flip, sx], ([f, x]: number[]) => f + x * 24);
  const rotateX = useTransform(sy, (v) => -v * 20);
  const sheenPos = useTransform(sx, (v) => `${50 + v * 110}% 50%`);

  return (
    <div className="w-full flex flex-col items-center">
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={`${item.title}. Click or press Enter to flip card`}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onToggle();
          }
        }}
        onPointerMove={(e) => {
          if (reduced) return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        animate={reduced ? undefined : { y: [0, isDarkCard ? -4 : 4, 0] }}
        whileHover={reduced ? undefined : { scale: 1.025 }}
        transition={{
          y: { duration: 4.8 + idx * 0.4, repeat: Infinity, ease: "easeInOut" },
          scale: { duration: 0.25, ease: SMOOTH_EASE },
        }}
        style={{ perspective: 1400 }}
        className="group relative aspect-[1.586/1] w-full max-w-[340px] cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0D5C2F]/45"
      >
        <motion.div
          style={{ rotateX, rotateY, y: lift, transformStyle: "preserve-3d" }}
          className="relative h-full w-full rounded-2xl will-change-transform"
        >
          {/* CARD FRONT FACE */}
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border p-4 sm:p-5 shadow-[0_20px_42px_rgba(21,43,35,0.22)] ${
              isDarkCard
                ? "border-[#84CDA7]/45 bg-gradient-to-br from-[#071A10] via-[#152B23] to-[#0D5C2F] text-[#F8F7E6]"
                : "border-[#C8A065]/65 bg-gradient-to-br from-[#FFFDF7] via-[#F8F7E6] to-[#EDD2A2]/75 text-[#152B23]"
            }`}
          >
            {/* Subtle card decorative rings */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full border ${
                isDarkCard ? "border-[#84CDA7]/15" : "border-[#152B23]/10"
              }`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full border ${
                isDarkCard ? "border-[#EDD2A2]/15" : "border-[#C8A065]/30"
              }`}
            />

            {/* Top Row: EMV Chip + Contactless + Icon Badge (number removed) */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <CardChip darkVariant={isDarkCard} />
                <Wifi
                  className={`h-4 w-4 rotate-90 ${
                    isDarkCard ? "text-[#84CDA7]/80" : "text-[#152B23]/60"
                  }`}
                  aria-hidden="true"
                />
              </div>

              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${
                  isDarkCard
                    ? "bg-[#84CDA7]/15 text-[#84CDA7] border border-[#84CDA7]/30"
                    : "bg-[#152B23] text-[#EDD2A2]"
                }`}
              >
                {renderHighlightIcon(item.icon)}
              </span>
            </div>

            {/* Middle Content: Card Title & Short Summary */}
            <div className="relative z-10 my-1.5 space-y-1">
              <h3 className="font-heading text-sm sm:text-[15px] font-extrabold leading-tight tracking-tight">
                {item.title}
              </h3>
              <p
                className={`text-[11px] leading-snug line-clamp-2 ${
                  isDarkCard ? "text-[#F8F7E6]/80" : "text-[#152B23]/75"
                }`}
              >
                {item.description}
              </p>
            </div>

            {/* Bottom Row: Card Tag & Dual Overlapping Brand Circles */}
            <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
              <span
                className={`font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] truncate ${
                  isDarkCard ? "text-[#EDD2A2]" : "text-[#A54C2E]"
                }`}
              >
                {item.detailTag}
              </span>

              <div aria-hidden="true" className="flex items-center shrink-0">
                <span className="h-4 w-4 rounded-full bg-[#0D5C2F]/85 ring-1 ring-white/20" />
                <span className="-ml-1.5 h-4 w-4 rounded-full bg-[#84CDA7]/90 ring-1 ring-white/20" />
              </div>
            </div>

            {/* Moving Metallic Specular Sheen */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl"
              style={{
                backgroundImage:
                  "linear-gradient(110deg, transparent 34%, rgba(255,255,255,0.35) 48%, rgba(255,255,255,0.12) 56%, transparent 68%)",
                backgroundSize: "240% 100%",
                backgroundRepeat: "no-repeat",
                backgroundPosition: sheenPos,
                mixBlendMode: isDarkCard ? "screen" : "overlay",
              }}
            />
          </div>

          {/* CARD BACK FACE (Magnetic Strip + Full Detail on Flip, Pillar 01 removed) */}
          <div
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C8A065]/60 bg-gradient-to-br from-[#071A10] via-[#152B23] to-[#0D5C2F] text-[#F8F7E6] shadow-[0_22px_46px_rgba(21,43,35,0.28)]"
          >
            {/* Magnetic Strip */}
            <div
              aria-hidden="true"
              className="mt-3.5 h-7 w-full bg-[#071A10] border-y border-[#C8A065]/35"
            />

            <div className="flex-1 flex flex-col justify-between px-4 pb-4 pt-2.5 sm:px-5">
              <div className="flex items-center justify-end gap-2">
                <span className="rounded bg-[#FFFDF7] px-2 py-0.5 font-mono text-[9.5px] font-black text-[#152B23]">
                  ZLD-FIN-{item.number}
                </span>
              </div>

              <p className="text-[11px] leading-relaxed text-[#F8F7E6]/85">
                {item.description}
              </p>

              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#EDD2A2]">
                <span>{item.detailTag}</span>
                <span className="text-[#84CDA7]">Click to flip</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Subtle Grounded Shadow Under Card */}
      <div
        aria-hidden="true"
        className="mt-3.5 h-2.5 w-52 rounded-full bg-[#152B23]/20 blur-xs"
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                    */
/* -------------------------------------------------------------------------- */

export function FinOurHighlights({
  eyebrow = "OUR COURSE HIGHLIGHTS",
  headingPrefix = "Built Around",
  headingHighlight = "Practical Work",
  subheading = "Four hands-on pillars designed around real accounting desks, spreadsheets, and guided finance practice.",
  highlights = DEFAULT_FIN_HIGHLIGHTS,
}: FinOurHighlightsProps) {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const items = highlights.slice(0, 4);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="fin-our-highlights"
      data-navbar-theme="light"
      aria-labelledby="fin-our-highlights-heading"
      className="relative w-full py-20 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-14 bg-[#F8F7E6] text-[#152B23] border-y border-[#C8A065]/35 overflow-hidden"
    >
      {/* Subtle Ambient Brand Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#84CDA7]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 h-96 w-96 rounded-full bg-[#EDD2A2]/45 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-12 sm:space-y-14">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: SMOOTH_EASE }}
          className="max-w-3xl space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A065]/50 bg-[#FFFDF7] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#A54C2E] shadow-2xs">
            <Sparkles
              className="h-3.5 w-3.5 text-[#0D5C2F]"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </span>

          <h2
            id="fin-our-highlights-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#152B23] leading-[1.08]"
          >
            {headingPrefix}{" "}
            <span className="inline-block rounded-xl bg-[#84CDA7] px-3.5 py-0.5 text-[#071A10] -rotate-1">
              {headingHighlight}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#152B23]/80 leading-relaxed max-w-2xl">
            {subheading}
          </p>
        </motion.div>

        {/* Four 3D Credit Cards Side by Side */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7 sm:gap-8 items-center justify-items-center">
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 26, rotateY: -14 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.72,
                delay: idx * 0.09,
                ease: SMOOTH_EASE,
              }}
              className="w-full flex justify-center"
            >
              <CreditHighlightCard
                item={item}
                idx={idx}
                isFlipped={Boolean(flippedIds[item.id])}
                onToggle={() => toggleFlip(item.id)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FinOurHighlights;