"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  FileSpreadsheet,
  Presentation,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export interface CourseHighlight {
  label: string;
  title: string;
  description: string;
  icon: LucideIcon;
  from: string;
  to: string;
}

export interface BusCourseHighlightsProps {
  eyebrow?: string;
  heading?: string;
  highlights?: CourseHighlight[];
  ctaLabel?: string;
  ctaHref?: string;
}

const DEFAULT_HIGHLIGHTS: CourseHighlight[] = [
  {
    label: "Practical labs",
    title: "Operations & SOP Simulations",
    description:
      "Build real SOPs, vendor trackers, and daily workflow checklists instead of memorizing textbook theory.",
    icon: Compass,
    from: "#0D5C2F",
    to: "#071A10",
  },
  {
    label: "Data & reporting",
    title: "MIS & Spreadsheet Mastery",
    description:
      "Turn raw daily numbers into clear trackers, KPI summaries, and structured management reports.",
    icon: FileSpreadsheet,
    from: "#A54C2E",
    to: "#3D2114",
  },
  {
    label: "People & pitching",
    title: "Leadership & Client Handling",
    description:
      "Practice team coordination, stakeholder updates, and clear business communication through roleplay.",
    icon: Presentation,
    from: "#1F4733",
    to: "#152B23",
  },
  {
    label: "Career ready",
    title: "Capstone & Mock Interviews",
    description:
      "Graduate with a complete operations portfolio, resume polish, and structured interview practice.",
    icon: Sparkles,
    from: "#6E3B1E",
    to: "#2C180E",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const W = 244;
const H = 180;
const D = 54;
const SEAM = 44;
const BRASS = "linear-gradient(180deg,#FFF0C2 0%,#D2A857 45%,#8A6428 100%)";
// fine noise that reads as leather grain
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='.22'/%3E%3C/svg%3E")`;

const CORNERS = [
  "left-0 top-0 rounded-tl-2xl rounded-br-[22px]",
  "right-0 top-0 rounded-tr-2xl rounded-bl-[22px]",
  "left-0 bottom-0 rounded-bl-2xl rounded-tr-[22px]",
  "right-0 bottom-0 rounded-br-2xl rounded-tl-[22px]",
];

function Suitcase({ item, open }: { item: CourseHighlight; open: boolean }) {
  const Icon = item.icon;
  const leather = `linear-gradient(150deg, ${item.from}, ${item.to})`;

  return (
    <motion.div
      className="relative [transform-style:preserve-3d]"
      style={{ width: W, height: H }}
      initial={false}
      animate={{ rotateX: open ? -6 : -12, rotateY: open ? 8 : 26, y: open ? -8 : 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {/* handle on brass mounts */}
      <div
        className="absolute left-1/2 -ml-12 h-9 w-24 rounded-t-[22px] border-[9px] border-b-0 shadow-[inset_0_2px_2px_rgba(255,255,255,0.25)]"
        style={{ top: -33, borderColor: item.to }}
      />
      {[W / 2 - 53, W / 2 + 34].map((left) => (
        <div
          key={left}
          className="absolute h-3 w-[19px] rounded-sm"
          style={{ top: -6, left, background: BRASS }}
        />
      ))}

      {/* document that slides out of the case */}
      <motion.div
        className="absolute left-6 right-6 top-2 h-28 rounded-t-lg border border-[#C8A065]/60 bg-[#FFFDF7] p-3 shadow-md"
        initial={false}
        animate={{ y: open ? -62 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <p className="text-xs font-bold text-[#152B23]">{item.label}</p>
        <div className="mt-2 h-1.5 w-4/5 rounded bg-[#84CDA7]" />
        <div className="mt-1.5 h-1.5 w-3/5 rounded bg-[#EDD2A2]" />
      </motion.div>

      {/* back, sides, top, bottom */}
      <div
        className="absolute inset-0 rounded-2xl"
        style={{ background: item.to, transform: `translateZ(${-D / 2}px)` }}
      />
      {[-D / 2, W - D / 2].map((left, i) => (
        <div
          key={left}
          className="absolute top-2"
          style={{
            left,
            width: D,
            height: H - 16,
            background: `linear-gradient(180deg, transparent ${SEAM - 9}px, rgba(0,0,0,0.6) ${SEAM - 9}px ${SEAM - 6}px, transparent ${SEAM - 6}px), ${GRAIN}, ${item.to}`,
            transform: `rotateY(${i === 0 ? -90 : 90}deg)`,
          }}
        />
      ))}
      {[-D / 2, H - D / 2].map((top) => (
        <div
          key={top}
          className="absolute left-2"
          style={{
            top,
            height: D,
            width: W - 16,
            background: item.from,
            filter: "brightness(0.8)",
            transform: "rotateX(90deg)",
          }}
        />
      ))}

      {/* front face: leather shell, stitching, lid seam, brass fittings */}
      <div
        className="absolute inset-0 overflow-hidden rounded-2xl shadow-[inset_0_2px_3px_rgba(255,255,255,0.25),inset_0_-8px_14px_rgba(0,0,0,0.35),0_26px_34px_-10px_rgba(0,0,0,0.65)]"
        style={{ background: `${GRAIN}, ${leather}`, transform: `translateZ(${D / 2}px)` }}
      >
        <span className="absolute inset-[9px] rounded-xl border border-dashed border-[#EDD2A2]/55" />
        <span
          className="absolute inset-x-0 h-[3px] bg-black/55 shadow-[0_1px_0_rgba(255,255,255,0.22)]"
          style={{ top: SEAM }}
        />
        {CORNERS.map((corner) => (
          <span
            key={corner}
            className={`absolute h-7 w-7 shadow-md ${corner}`}
            style={{ background: BRASS }}
          >
            <span className="absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-[#6B4B1C]" />
          </span>
        ))}
        {[48, W - 48 - 28].map((left) => (
          <span key={left} className="absolute h-7 w-7" style={{ left, top: SEAM - 12 }}>
            <span className="absolute inset-0 rounded-md shadow-md" style={{ background: BRASS }} />
            <motion.span
              className="absolute left-1.5 top-1.5 h-4 w-4 rounded-sm border border-[#6B4B1C]"
              style={{ background: BRASS }}
              initial={false}
              animate={{ y: open ? -9 : 0 }}
            />
          </span>
        ))}
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-center" style={{ top: SEAM }}>
          <Icon
            className="h-14 w-14 text-[#FFD36B] drop-shadow-[0_0_10px_rgba(255,211,107,0.65)]"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </span>
      </div>
    </motion.div>
  );
}

export function BusCourseHighlights({
  eyebrow = "Our course highlights",
  heading = "How We Train for Real Roles",
  highlights = DEFAULT_HIGHLIGHTS,
  ctaLabel = "Book Counselling",
  ctaHref = "/contact",
}: BusCourseHighlightsProps) {
  const [openTitle, setOpenTitle] = useState<string | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <section
        data-navbar-theme="dark"
        aria-labelledby="bus-highlights-heading"
        className="w-full overflow-hidden  bg-gradient-to-b from-[#071A10] via-[#152B23] to-[#071A10] px-4 py-16 text-[#F8F7E6] sm:px-8 lg:px-12 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-block rounded-full border border-[#84CDA7]/30 bg-[#071A10]/70 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#84CDA7]">
                {eyebrow}
              </p>
              <h2
                id="bus-highlights-heading"
                className="font-heading mt-3 text-3xl font-black tracking-tight text-[#F8F7E6] sm:text-5xl"
              >
                {heading}
              </h2>
            </div>
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#84CDA7] px-6 py-3 text-sm font-extrabold text-[#071A10] shadow-md transition-colors hover:bg-[#EDD2A2] sm:self-auto"
            >
              {ctaLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-20 grid gap-x-8 gap-y-20 sm:grid-cols-2 xl:grid-cols-4">
            {highlights.map((item, i) => {
              const open = openTitle === item.title;
              return (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
                  onHoverStart={() => setOpenTitle(item.title)}
                  onHoverEnd={() => setOpenTitle(null)}
                  className="flex flex-col items-center text-center"
                >
                  <button
                    type="button"
                    aria-label={`Open ${item.title}`}
                    aria-pressed={open}
                    onClick={() => setOpenTitle(item.title)}
                    onFocus={() => setOpenTitle(item.title)}
                    onBlur={() => setOpenTitle(null)}
                    className="cursor-pointer rounded-2xl [perspective:1100px] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#84CDA7]"
                  >
                    <Suitcase item={item} open={open} />
                  </button>
                  <h3 className="font-heading mt-12 text-xl font-extrabold text-[#F8F7E6]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#F8F7E6]/80">
                    {item.description}
                  </p>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}

export default BusCourseHighlights;