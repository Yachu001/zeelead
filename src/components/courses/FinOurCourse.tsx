"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  GraduationCap,
  Landmark,
  Receipt,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Types & defaults                                                           */
/* -------------------------------------------------------------------------- */

export interface FinCourseModule {
  title: string;
  weeks: string;
  points: string[];
}

export interface FinCourseDetail {
  label: string;
  value: string;
}

export interface FinOurCourseProps {
  eyebrow?: string;
  heading?: string;
  intro?: string;
  description?: string;
  details?: FinCourseDetail[];
  modules?: FinCourseModule[];
  /** Milliseconds between automatic invoice changes. */
  autoPlayMs?: number;
  denomination?: string;
  serialCode?: string;
}

const DEFAULT_DETAILS: FinCourseDetail[] = [
  { label: "Duration", value: "6 Months (4 Modules)" },
  { label: "Eligibility", value: "Plus Two / Any Degree" },
  { label: "Format", value: "Offline Campus" },
];

const DEFAULT_MODULES: FinCourseModule[] = [
  {
    title: "Practical Accounting & ERP Workflows",
    weeks: "Weeks 1–5",
    points: [
      "Day-to-day bookkeeping, vouchers, ledgers & bank reconciliation",
      "Hands-on Tally Prime & Zoho Books company operations",
      "Inventory valuation, billing cycles & payroll entries",
    ],
  },
  {
    title: "Direct & Indirect Taxation Compliance",
    weeks: "Weeks 6–11",
    points: [
      "GST registration, invoicing, returns & input tax credit reconciliation",
      "TDS deduction, deposit & quarterly return filing",
      "Income tax basics, computation & advance tax planning",
    ],
  },
  {
    title: "Financial Statements, MIS & Excel Modeling",
    weeks: "Weeks 12–18",
    points: [
      "Trial balance, profit & loss and balance sheet preparation",
      "Cash flow statements & ratio analysis for decisions",
      "Excel MIS dashboards, pivots & financial models",
    ],
  },
  {
    title: "Corporate Finance & Live Accounting Capstone",
    weeks: "Weeks 19–24",
    points: [
      "Budgeting, working capital & cost-control fundamentals",
      "Run a live company's books from first entry to final report",
      "Capstone review & an interview-ready project portfolio",
    ],
  },
];

const DETAIL_ICONS = [Clock, GraduationCap, Building2];
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* -------------------------------------------------------------------------- */
/*  Invoice slide variants                                                     */
/* -------------------------------------------------------------------------- */

const slideVariants: Variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? "108%" : "-108%",
    rotate: dir > 0 ? 5 : -5,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    rotate: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: EASE },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? "-108%" : "108%",
    rotate: dir > 0 ? -6 : 6,
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.5, ease: [0.4, 0, 1, 1] },
  }),
};

const lineVariants: Variants = {
  enter: { opacity: 0, x: 16 },
  center: (dir: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: EASE, delay: 0.25 },
  }),
  exit: {},
};

const stampVariants: Variants = {
  enter: { opacity: 0, scale: 2, rotate: -2 },
  center: {
    opacity: 0.9,
    scale: 1,
    rotate: -12,
    transition: { delay: 0.8, type: "spring", stiffness: 520, damping: 22 },
  },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

/* -------------------------------------------------------------------------- */
/*  Light-Themed Invoice Card                                                  */
/* -------------------------------------------------------------------------- */

function Invoice({
  module,
  index,
  total,
}: {
  module: FinCourseModule;
  index: number;
  total: number;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <div
      className="flex h-full min-h-0 flex-col"
      style={{ filter: "drop-shadow(0 18px 32px rgba(0,0,0,0.45))" }}
    >
      <div className="relative flex flex-1 min-h-0 flex-col overflow-hidden rounded-t-2xl border border-b-0 border-[#C8A065]/60 bg-[#FFFDF7] text-[#152B23]">
        {/* Header band */}
        <div className="flex shrink-0 items-center justify-between bg-[#152B23] px-5 py-2.5 text-[#84CDA7] sm:px-6">
          <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em]">
            <Receipt className="h-3.5 w-3.5 text-[#EDD2A2]" aria-hidden="true" />
            <span className="text-[#F8F7E6]">Zeelead Finance School</span>
          </span>
          <span className="font-mono text-xs font-black tracking-[0.22em] text-[#EDD2A2]">
            INVOICE
          </span>
        </div>

        <div className="flex flex-1 min-h-0 flex-col justify-between px-5 pb-3 pt-4 sm:px-6">
          {/* Meta */}
          <div className="grid shrink-0 grid-cols-2 gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#152B23]/60">
            <div>
              <p>Invoice No.</p>
              <p className="mt-0.5 text-xs font-black text-[#152B23]">
                ZLD-FIN-M{num}
              </p>
            </div>
            <div className="text-right">
              <p>Billed to</p>
              <p className="mt-0.5 text-xs font-black text-[#152B23]">
                Future Accountant
              </p>
            </div>
          </div>

          <div className="my-2.5 shrink-0 border-t-2 border-dashed border-[#C8A065]/45" />

          {/* Title */}
          <div className="flex shrink-0 items-start justify-between gap-3">
            <h3 className="font-heading text-lg font-black leading-tight tracking-tight text-[#152B23] sm:text-xl">
              {module.title}
            </h3>
            <span className="shrink-0 rounded-md bg-[#84CDA7] px-2.5 py-0.5 font-mono text-[11px] font-black text-[#071A10]">
              {module.weeks}
            </span>
          </div>

          {/* Line items */}
          <ul className="my-2.5 flex-1 min-h-0 space-y-1.5 overflow-y-auto pr-1">
            {module.points.map((point, i) => (
              <motion.li
                key={point}
                variants={lineVariants}
                transition={{ delay: 0.25 + i * 0.1 }}
                className="grid grid-cols-[auto_1fr_auto] items-start gap-2.5 border-b border-[#152B23]/10 pb-1.5 text-xs font-medium leading-snug text-[#152B23]/85 last:border-b-0 sm:text-sm"
              >
                <span className="pt-0.5 font-mono text-[11px] font-black text-[#A54C2E]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{point}</span>
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D5C2F]"
                  aria-hidden="true"
                />
              </motion.li>
            ))}
          </ul>

          {/* Total row */}
          <div className="mt-auto flex shrink-0 items-end justify-between border-t-2 border-dashed border-[#C8A065]/45 pt-2.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#152B23]/60">
              <p>Module</p>
              <p className="mt-0.5 text-xs font-black text-[#152B23]">
                {num} / {String(total).padStart(2, "0")}
              </p>
            </div>
            <div className="text-right font-mono">
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#152B23]/60">
                Duration
              </p>
              <p className="mt-0.5 text-base font-black text-[#0D5C2F] sm:text-lg">
                {module.weeks}
              </p>
            </div>
          </div>

          {/* Stamp */}
          <motion.div
            variants={stampVariants}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-12 right-20 rounded-lg border-2 border-[#0D5C2F] px-2.5 py-0.5 font-heading text-[11px] font-black uppercase tracking-[0.2em] text-[#0D5C2F] sm:right-28"
          >
            Module {num}
          </motion.div>
        </div>
      </div>

      {/* Torn / perforated light bottom edge */}
      <svg aria-hidden="true" width="100%" height="10" className="block shrink-0">
        <defs>
          <pattern
            id="fin-invoice-zig-light"
            width="20"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 0 L10 10 L20 0 Z" fill="#FFFDF7" />
          </pattern>
        </defs>
        <rect width="100%" height="10" fill="url(#fin-invoice-zig-light)" />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                    */
/* -------------------------------------------------------------------------- */

export function FinOurCourse({
  eyebrow = "What is the course",
  heading = "Practical Finance From First Entry to Final Report",
  intro = "Every business—from retail stores and trading firms to growing companies—relies on accurate bookkeeping, timely tax filings, and clear financial statements.",
  description = "This program focuses on practical execution: recording vouchers, reconciling ledgers and GST/TDS, preparing financial reports, and building Excel MIS sheets.",
  details = DEFAULT_DETAILS,
  modules = DEFAULT_MODULES,
  autoPlayMs = 5000,
  denomination = "₹500 • FIN",
  serialCode = "ZLD 2026 FIN 02",
}: FinOurCourseProps) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLElement | null>(null);
  const inView = useInView(rootRef, { amount: "some" });

  const [[index, direction], setPage] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const count = modules.length;

  const paginate = useCallback(
    (dir: number) => setPage(([i]) => [(i + dir + count) % count, dir]),
    [count]
  );

  const goTo = (target: number) =>
    setPage(([i]) => [target, target >= i ? 1 : -1]);

  // Auto-advance (paused on hover/focus, off-screen, or reduced motion)
  useEffect(() => {
    if (paused || reduced || !inView || count < 2) return;
    const id = window.setInterval(() => paginate(1), autoPlayMs);
    return () => window.clearInterval(id);
  }, [paused, reduced, inView, count, autoPlayMs, paginate, index]);

  const noteValue = denomination.split("•")[0].trim() || "₹500";

  return (
    <section
      ref={rootRef}
      id="fin-our-course"
      data-navbar-theme="dark"
      aria-labelledby="fin-our-course-heading"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[#071A10] px-4 py-8 text-[#F8F7E6] sm:px-8 sm:py-10 lg:h-[100svh] lg:max-h-[100svh] lg:px-14 lg:py-10"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 min-h-0 grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
        {/* ------------------------------ LEFT COLUMN (Bottom on Stacked) ------------------------------ */}
        {/* Bottom-aligned padding (lg:pb-[44px]) matches the right carousel controls bar height so the Currency Note bottom aligns flush with the Invoice sheet bottom */}
        <div className="order-2 flex h-full min-h-0 flex-col justify-between lg:order-1 lg:pb-[44px]">
          <div className="min-h-0 space-y-2.5">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, ease: EASE }}
              className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-[#EDD2A2]"
            >
              {eyebrow}
            </motion.p>

            <motion.h2
              id="fin-our-course-heading"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: EASE, delay: 0.05 }}
              className="font-heading text-2xl font-black leading-[1.08] tracking-tight text-[#F8F7E6] sm:text-3xl lg:text-[2.1rem]"
            >
              {heading}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, ease: EASE, delay: 0.1 }}
              className="space-y-1.5 pt-0.5"
            >
              <p className="text-xs font-semibold leading-snug text-[#F8F7E6]/90 sm:text-sm">
                {intro}
              </p>
              <p className="text-xs leading-snug text-[#F8F7E6]/75">
                {description}
              </p>
            </motion.div>
          </div>

          {/* ---------------- Currency-style details container (moved slightly higher to align bottom with invoice sheet) ---------------- */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.15 }}
            className="relative mt-4 shrink-0 overflow-hidden rounded-2xl border border-[#C8A065]/45 bg-gradient-to-br from-[#152B23] via-[#152B23] to-[#0D5C2F] p-4 text-[#F8F7E6] shadow-[0_14px_30px_rgba(0,0,0,0.35)] sm:p-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-1.5 rounded-xl border border-dashed border-[#C8A065]/35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-[64%] w-1"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(180deg, rgba(132,205,167,0.45) 0 8px, transparent 8px 14px)",
              }}
            />

            {/* Note header */}
            <div
              aria-hidden="true"
              className="relative mb-2 flex items-center justify-between font-mono text-[10px] font-bold tracking-[0.18em] text-[#EDD2A2]"
            >
              <span>{noteValue}</span>
              <span className="inline-flex items-center gap-1 uppercase">
                <Landmark className="h-3 w-3 text-[#84CDA7]" />
                Course Note
              </span>
              <span className="hidden sm:inline">{serialCode}</span>
            </div>

            {/* Three points */}
            <ul className="relative">
              {details.slice(0, 3).map((item, i) => {
                const Icon = DETAIL_ICONS[i] ?? Clock;
                return (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-3 border-b border-dashed border-[#C8A065]/25 py-2 text-xs last:border-b-0 last:pb-0 first:pt-0 sm:text-sm"
                  >
                    <span className="inline-flex items-center gap-2 font-medium text-[#F8F7E6]/80">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#84CDA7] text-[#071A10]">
                        <Icon className="h-3 w-3" aria-hidden="true" />
                      </span>
                      {item.label}
                    </span>
                    <span className="text-right font-heading text-xs font-extrabold text-[#EDD2A2] sm:text-sm">
                      {item.value}
                    </span>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>

        {/* ------------------------------ RIGHT COLUMN (Top on Stacked) ------------------------------ */}
        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Course modules"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="order-1 flex h-[450px] min-h-[430px] w-full flex-col justify-between sm:h-[480px] lg:order-2 lg:h-full"
        >
          <div className="relative min-h-0 flex-1">
            {/* Stacked light invoices peeking from behind */}
            <div
              aria-hidden="true"
              className="absolute inset-x-2.5 top-2 bottom-2 rotate-[2deg] rounded-2xl bg-[#F8F7E6]/25 border border-[#C8A065]/30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-5 top-4 bottom-0 -rotate-[2deg] rounded-2xl bg-[#FFFDF7]/15 border border-[#84CDA7]/25"
            />

            <div className="relative h-full min-h-0 w-full">
              <AnimatePresence initial={false} custom={direction}>
                <motion.article
                  key={index}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  aria-live={paused ? "polite" : "off"}
                  aria-label={`Module ${index + 1} of ${count}: ${modules[index].title}`}
                  className="absolute inset-0 h-full w-full"
                >
                  <Invoice module={modules[index]} index={index} total={count} />
                </motion.article>
              </AnimatePresence>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-2 flex h-[36px] shrink-0 items-center justify-between gap-4">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Choose module"
            >
              {modules.map((m, i) => (
                <button
                  key={m.title}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show module ${i + 1}`}
                  onClick={() => goTo(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === index
                      ? "w-8 bg-[#84CDA7]"
                      : "w-2.5 bg-[#F8F7E6]/25 hover:bg-[#F8F7E6]/55"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Previous module"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#C8A065]/50 bg-[#152B23] text-[#F8F7E6] transition-all hover:-translate-y-0.5 hover:border-[#84CDA7] hover:text-[#84CDA7] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Next module"
                className="grid h-9 w-9 place-items-center rounded-full border border-[#84CDA7]/60 bg-[#0D5C2F] text-[#F8F7E6] transition-all hover:-translate-y-0.5 hover:bg-[#84CDA7] hover:text-[#071A10] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinOurCourse;