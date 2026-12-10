"use client";

import type { ComponentType } from "react";
import { MotionConfig, motion, type Variants } from "framer-motion";
import { Briefcase, Building2, Paperclip } from "lucide-react";

export interface FinCareerPathProps {
  eyebrow?: string;
  heading?: string;
  positionsTitle?: string;
  positions?: string[];
  industriesTitle?: string;
  industries?: string[];
}

const DEFAULT_POSITIONS = [
  "Accounts Executive",
  "Junior Accountant",
  "Billing & GST Coordinator",
  "MIS & Finance Analyst",
  "Audit & Tax Assistant",
  "Accounts Payable / Receivable Lead",
];

const DEFAULT_INDUSTRIES = [
  "Corporate & Trading Firms",
  "Retail Chains & Showrooms",
  "Healthcare & Hospitals",
  "Manufacturing & Logistics",
  "Tax & Accounting Consultancies",
  "Service & SME Enterprises",
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* -------------------------------------------------------------------------- */
/*  Variants (propagate from the cupboard to its doors and files)              */
/* -------------------------------------------------------------------------- */

const leftDoor: Variants = {
  closed: { x: "0%" },
  open: { x: "-86%", transition: { duration: 1.1, ease: EASE, delay: 0.25 } },
};

const rightDoor: Variants = {
  closed: { x: "0%" },
  open: { x: "86%", transition: { duration: 1.1, ease: EASE, delay: 0.25 } },
};

const fileDrop: Variants = {
  closed: { opacity: 0, y: -38, rotate: -2 },
  open: (i: number) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 230,
      damping: 20,
      delay: 1.0 + i * 0.09,
    },
  }),
};

/* -------------------------------------------------------------------------- */
/*  A single file folder standing on a shelf (no top tab/number)               */
/* -------------------------------------------------------------------------- */

function FileFolder({
  label,
  index,
}: {
  label: string;
  index: number;
}) {
  return (
    <motion.li
      custom={index}
      variants={fileDrop}
      whileHover={{
        y: -10,
        transition: { type: "spring", stiffness: 320, damping: 18 },
      }}
      className="relative list-none min-w-0"
    >
      {/* Papers poking out of the top of the folder */}
      <div
        aria-hidden="true"
        className="absolute inset-x-2.5 -top-2 h-3.5 rounded-t-sm border border-[#152B23]/20 bg-[#FFFDF7]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-4 -top-3 h-3.5 rounded-t-sm border border-[#152B23]/15 bg-[#F8F7E6]"
      />

      {/* Folder body */}
      <div className="relative z-[5] flex h-[74px] items-center rounded-md border border-[#152B23]/45 bg-gradient-to-b from-[#EDD2A2] to-[#C8A065] px-2.5 shadow-[0_4px_0_rgba(7,26,16,0.35),0_8px_12px_rgba(0,0,0,0.28)] sm:px-3">
        {/* Subtle fold line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-2 h-px bg-[#152B23]/15"
        />

        {/* Label sticker */}
        <p className="relative w-full overflow-hidden text-ellipsis whitespace-nowrap rounded border border-[#152B23]/20 bg-[#FFFDF7] px-2.5 py-1.5 font-heading text-[13px] font-extrabold leading-snug text-[#152B23] shadow-2xs sm:text-sm">
          {label}
        </p>

        <Paperclip
          aria-hidden="true"
          className="absolute -top-1 right-3 z-20 h-4 w-4 rotate-12 text-[#152B23]/55"
        />
      </div>
    </motion.li>
  );
}

/* -------------------------------------------------------------------------- */
/*  Cupboard with sliding doors and shelves                                    */
/* -------------------------------------------------------------------------- */

function Door({ side }: { side: "left" | "right" }) {
  return (
    <motion.div
      aria-hidden="true"
      variants={side === "left" ? leftDoor : rightDoor}
      className={`absolute inset-y-0 z-20 w-1/2 border-[#071A10] bg-gradient-to-b from-[#1E3B30] via-[#152B23] to-[#071A10] ${
        side === "left" ? "left-0 border-r-2" : "right-0 border-l-2"
      }`}
    >
      {/* Raised door panel */}
      <div className="absolute inset-3 rounded-md border-2 border-[#C8A065]/50 shadow-[inset_0_2px_8px_rgba(0,0,0,0.5),0_1px_0_rgba(248,247,230,0.08)]" />
      <div className="absolute inset-6 rounded border border-[#84CDA7]/25" />
      {/* Brass / straw handle */}
      <div
        className={`absolute top-1/2 h-16 w-2.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#F8F7E6] via-[#EDD2A2] to-[#C8A065] shadow-[0_2px_4px_rgba(0,0,0,0.5)] ${
          side === "left" ? "right-4" : "left-4"
        }`}
      />
    </motion.div>
  );
}

function Cupboard({
  title,
  Icon,
  items,
}: {
  title: string;
  Icon: ComponentType<{
    className?: string;
    "aria-hidden"?: boolean | "true" | "false";
  }>;
  items: string[];
}) {
  // Two folders per shelf
  const rows: { label: string; index: number }[][] = [];
  items.forEach((label, index) => {
    const r = Math.floor(index / 2);
    (rows[r] ??= []).push({ label, index });
  });

  return (
    <motion.div
      initial="closed"
      whileInView="open"
      viewport={{ once: true, amount: 0.3 }}
      className="relative"
    >
      {/* Shelf heading: content only, no background box */}
      <div className="mb-3 flex items-center justify-between gap-3 px-1">
        <div className="flex items-center gap-2.5">
          <Icon className="h-4 w-4 text-[#84CDA7] shrink-0" aria-hidden="true" />
          <h3 className="font-heading text-lg sm:text-xl font-extrabold tracking-tight text-[#F8F7E6]">
            {title}
          </h3>
        </div>
        <span
          aria-hidden="true"
          className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#EDD2A2]"
        >
          {String(items.length).padStart(2, "0")} FILES
        </span>
      </div>

      {/* Cupboard frame */}
      <div className="rounded-[1.75rem] border-2 border-[#C8A065]/35 bg-gradient-to-b from-[#152B23] to-[#0D1E18] p-3 shadow-[0_24px_46px_rgba(0,0,0,0.4)] sm:p-4">
        {/* Interior + doors */}
        <div className="relative overflow-hidden rounded-xl border border-[#C8A065]/35">
          {/* Interior back panel with shelves + left/right padding inside shelf */}
          <div className="relative bg-gradient-to-b from-[#1A3329] to-[#10211A] shadow-[inset_0_10px_18px_rgba(0,0,0,0.45)]">
            {/* Side shading for depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(7,26,16,0.35),transparent_8%,transparent_92%,rgba(7,26,16,0.35))]"
            />

            {rows.map((row, r) => (
              <div key={r}>
                <ul className="relative grid grid-cols-2 gap-3 px-6 pb-0 pt-6 sm:gap-4 sm:px-8">
                  {row.map(({ label, index }) => (
                    <FileFolder key={label} label={label} index={index} />
                  ))}
                </ul>
                {/* Shelf plank */}
                <div
                  aria-hidden="true"
                  className="relative h-3.5 border-y border-[#071A10]/80 bg-gradient-to-b from-[#C8A065] via-[#8E6939] to-[#4A3317] shadow-[0_6px_10px_rgba(0,0,0,0.4)]"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-[#FFFDF7]/30" />
                </div>
              </div>
            ))}
          </div>

          {/* Sliding doors (part to reveal the shelves) */}
          <Door side="left" />
          <Door side="right" />
        </div>
      </div>

      {/* Cupboard feet */}
      <div aria-hidden="true" className="flex justify-between px-10">
        <span className="h-3 w-9 rounded-b-md border-x-2 border-b-2 border-[#071A10] bg-[#152B23]" />
        <span className="h-3 w-9 rounded-b-md border-x-2 border-b-2 border-[#071A10] bg-[#152B23]" />
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                    */
/* -------------------------------------------------------------------------- */

export function FinCareerPath({
  eyebrow = "Where we work & roles",
  heading = "Roles & Industries You Step Into",
  positionsTitle = "Target Positions",
  positions = DEFAULT_POSITIONS,
  industriesTitle = "Industries & Workplaces",
  industries = DEFAULT_INDUSTRIES,
}: FinCareerPathProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="fin-career-path"
        data-navbar-theme="dark"
        aria-labelledby="fin-career-path-heading"
        className="relative w-full overflow-hidden border-t border-[#C8A065]/25 bg-[#071A10] px-4 py-16 text-[#F8F7E6] sm:px-8 sm:py-20 lg:px-14 lg:py-24"
      >
        <div className="mx-auto w-full max-w-7xl">
          {/* Title */}
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="text-xs font-extrabold uppercase tracking-[0.26em] text-[#84CDA7]"
            >
              {eyebrow}
            </motion.p>
            <motion.h2
              id="fin-career-path-heading"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.65, ease: EASE, delay: 0.05 }}
              className="mt-3 font-heading text-3xl font-black leading-[1.08] tracking-tight text-[#F8F7E6] sm:text-4xl lg:text-5xl"
            >
              {heading}
            </motion.h2>
          </div>

          {/* Two cupboards */}
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:mt-14 lg:gap-14">
            <Cupboard
              title={positionsTitle}
              Icon={Briefcase}
              items={positions}
            />
            <Cupboard
              title={industriesTitle}
              Icon={Building2}
              items={industries}
            />
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default FinCareerPath;