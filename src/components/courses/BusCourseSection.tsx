"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  LineChart,
  Megaphone,
  MonitorPlay,
  Sparkles,
  Users,
} from "lucide-react";

export interface BusModuleBook {
  id: string;
  code: string;
  weekLabel: string;
  title: string;
  shortTitle: string;
  summary: string;
  highlights: string[];
  spineFrom: string;
  spineTo: string;
  accentHex: string;
  icon: "operations" | "leadership" | "marketing" | "finance" | "capstone";
}

const DEFAULT_BUS_MODULES: BusModuleBook[] = [
  {
    id: "mod-01",
    code: "VOL 01",
    weekLabel: "Weeks 1–4",
    title: "Business Operations & Office Administration",
    shortTitle: "Operations & Admin",
    summary:
      "Learn how modern offices and business teams run day to day—covering SOP workflows, process discipline, and administrative coordination.",
    highlights: [
      "Standard Operating Procedures (SOPs)",
      "Front-office & vendor coordination",
      "Daily operational checklists",
    ],
    spineFrom: "#071A10",
    spineTo: "#0D5C2F",
    accentHex: "#84CDA7",
    icon: "operations",
  },
  {
    id: "mod-02",
    code: "VOL 02",
    weekLabel: "Weeks 5–8",
    title: "Leadership, People & Team Management",
    shortTitle: "People & Leadership",
    summary:
      "Build practical skills in team alignment, delegation, workplace communication, and coaching people toward clear weekly targets.",
    highlights: [
      "Team alignment & review cadences",
      "Stakeholder & client communication",
      "Onboarding & performance tracking",
    ],
    spineFrom: "#152B23",
    spineTo: "#1F4733",
    accentHex: "#EDD2A2",
    icon: "leadership",
  },
  {
    id: "mod-03",
    code: "VOL 03",
    weekLabel: "Weeks 9–13",
    title: "Market Strategy, Growth & Customer Acquisition",
    shortTitle: "Growth & Market",
    summary:
      "Understand customer positioning, campaign funnels, lead conversion workflows, and local-to-regional market expansion.",
    highlights: [
      "Customer profiling & value offers",
      "Pipeline & conversion tracking",
      "Campaign planning & reviews",
    ],
    spineFrom: "#3D2114",
    spineTo: "#A54C2E",
    accentHex: "#EDD2A2",
    icon: "marketing",
  },
  {
    id: "mod-04",
    code: "VOL 04",
    weekLabel: "Weeks 14–18",
    title: "Business Analytics, Budgeting & MIS Reporting",
    shortTitle: "Analytics & MIS",
    summary:
      "Turn raw operational numbers into clear management dashboards, cost budgets, variance checks, and weekly decision sheets.",
    highlights: [
      "MIS sheets & KPI tracking",
      "Departmental cost & expense budgets",
      "Variance & margin review",
    ],
    spineFrom: "#0B2418",
    spineTo: "#152B23",
    accentHex: "#84CDA7",
    icon: "finance",
  },
  {
    id: "mod-05",
    code: "VOL 05",
    weekLabel: "Weeks 19–24",
    title: "Live Business Simulation & Management Capstone",
    shortTitle: "Management Capstone",
    summary:
      "Apply every module in a complete business case—designing operations, budgets, team plans, and an executive presentation.",
    highlights: [
      "End-to-end business operations plan",
      "Budget & resource allocation model",
      "Mentor review & portfolio defense",
    ],
    spineFrom: "#2C180E",
    spineTo: "#6E3B1E",
    accentHex: "#EDD2A2",
    icon: "capstone",
  },
];

export interface CourseFact {
  label: string;
  value: string;
  icon: keyof typeof FACT_ICONS;
}

export interface BusCourseSectionProps {
  eyebrow?: string;
  title?: string;
  brief?: string;
  facts?: CourseFact[];
  modules?: BusModuleBook[];
  ctaLabel?: string;
  ctaHref?: string;
}

const FACT_ICONS = {
  duration: CalendarDays,
  format: MonitorPlay,
  eligibility: GraduationCap,
  certificate: Award,
};

const MODULE_ICONS = {
  operations: Briefcase,
  leadership: Users,
  marketing: Megaphone,
  finance: LineChart,
  capstone: ClipboardCheck,
};

const DEFAULT_FACTS: CourseFact[] = [
  { label: "DURATION", value: "24 weeks", icon: "duration" },
  { label: "FORMAT", value: "Classroom + practicals", icon: "format" },
  { label: "ELIGIBILITY", value: "12th pass or above", icon: "eligibility" },
  { label: "CERTIFICATE", value: "On course completion", icon: "certificate" },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const D = 36;

function Book({
  book,
  index,
  active,
}: {
  book: BusModuleBook;
  index: number;
  active: boolean;
}) {
  const Icon = MODULE_ICONS[book.icon];
  const cover = `linear-gradient(145deg, ${book.spineFrom}, ${book.spineTo})`;

  return (
    <motion.div
      className="relative h-[280px] w-[200px] xl:h-[242px] xl:w-[168px] [transform-style:preserve-3d]"
      animate={{ rotateY: active ? 8 : 26, y: [0, -10, 0] }}
      transition={{
        rotateY: { duration: 0.7, ease: EASE },
        y: { duration: 4.5, delay: index * 0.35, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      {/* back cover */}
      <div
        className="absolute inset-0 rounded-md"
        style={{
          background: book.spineFrom,
          transform: `rotateY(180deg) translateZ(${D / 2}px)`,
        }}
      />
      {/* spine */}
      <div
        className="absolute top-0 flex h-full items-center justify-center"
        style={{
          width: D,
          left: -D / 2,
          background: book.spineFrom,
          transform: "rotateY(-90deg)",
        }}
      >
        <span className="whitespace-nowrap text-[11px] font-bold text-[#F8F7E6] [writing-mode:vertical-rl]">
          {book.shortTitle}
        </span>
      </div>
      {/* page edges */}
      <div
        className="absolute top-[4px] h-[calc(100%-8px)]"
        style={{
          width: D - 4,
          left: `calc(100% - ${(D - 4) / 2 + 3}px)`,
          transform: "rotateY(90deg)",
          background:
            "repeating-linear-gradient(90deg,#FFFDF7 0 2px,#EDD2A2 2px 3px)",
        }}
      />
      {/* front cover */}
      <div
        className="absolute inset-0 flex flex-col justify-between rounded-r-lg border border-[#C8A065]/40 p-4 text-left text-[#F8F7E6] shadow-[14px_20px_32px_rgba(0,0,0,0.45)]"
        style={{ background: cover, transform: `translateZ(${D / 2}px)` }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-3 w-px bg-[#EDD2A2]/35"
        />
        <div className="flex items-center justify-between pl-2">
          <Icon className="h-5 w-5 text-[#84CDA7]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold text-[#EDD2A2]">
            Module {index + 1}
          </span>
        </div>
        <h3 className="font-heading pl-2 text-sm font-black leading-snug text-[#F8F7E6] xl:text-[15px]">
          {book.title}
        </h3>
        <p className="border-t border-[#EDD2A2]/25 pl-2 pt-2.5 font-mono text-[11px] font-semibold text-[#84CDA7]">
          {book.weekLabel}
        </p>
      </div>
    </motion.div>
  );
}

export function BusCourseSection({
  eyebrow = "CURRICULUM & STRUCTURE",
  title = "Certificate Course in Business Management",
  brief = "A practical course on how businesses actually run: office operations, people, growth and reporting, finishing with a live business simulation.",
  facts = DEFAULT_FACTS,
  modules = DEFAULT_BUS_MODULES,
  ctaLabel = "Enquire for Batch Details",
  ctaHref = "/contact",
}: BusCourseSectionProps) {
  const books = modules.slice(0, 5);
  const [hovered, setHovered] = useState<string | null>(null);

  if (books.length === 0) return null;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="bus-course"
        data-navbar-theme="dark"
        aria-labelledby="bus-course-heading"
        className="relative isolate w-full max-w-full overflow-x-clip bg-[#071A10] py-16 text-[#F8F7E6] lg:py-24"
      >
        {/* Hero-matched radial ambient glow + subtle dotted grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_70%_at_28%_58%,rgba(132,205,167,0.17),transparent_70%),radial-gradient(40%_50%_at_92%_8%,rgba(200,160,101,0.14),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-70 [background-image:radial-gradient(rgba(237,210,162,0.12)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        />

        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto max-w-3xl space-y-4 px-4 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#84CDA7]/35 bg-[#152B23] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#84CDA7]">
            <Sparkles className="h-3.5 w-3.5 text-[#EDD2A2]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h2
            id="bus-course-heading"
            className="font-heading text-3xl font-black leading-[1.08] tracking-tight text-[#F8F7E6] sm:text-4xl lg:text-[46px]"
          >
            {title}
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#F8F7E6]/80 sm:text-base">
            {brief}
          </p>
        </motion.header>

        {/* free-floating books */}
        <ul
          aria-label="Course modules"
          className="mx-auto mt-8 flex w-full max-w-full snap-x snap-mandatory gap-10 overflow-x-auto px-8 py-12 xl:max-w-[1160px] xl:justify-center xl:gap-6 xl:overflow-x-clip xl:px-8 xl:py-12"
        >
          {books.map((book, i) => (
            <motion.li
              key={book.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
              className="shrink-0 snap-center"
            >
              <motion.button
                type="button"
                aria-label={`Module ${i + 1}: ${book.title}, ${book.weekLabel}`}
                onHoverStart={() => setHovered(book.id)}
                onHoverEnd={() => setHovered(null)}
                onFocus={() => setHovered(book.id)}
                onBlur={() => setHovered(null)}
                whileHover={{ scale: 1.04 }}
                className="block cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#EDD2A2]"
                style={{ transformStyle: "preserve-3d", transformPerspective: 1400 }}
              >
                <Book book={book} index={i} active={hovered === book.id} />
              </motion.button>
            </motion.li>
          ))}
        </ul>

        {/* pills and CTA button on the same line */}
        <div className="mx-auto mt-6 flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4 sm:px-8">
          <dl className="flex flex-wrap items-center justify-center gap-3">
            {facts.map((fact) => {
              const Icon = FACT_ICONS[fact.icon];
              return (
                <div
                  key={fact.label}
                  className="flex items-center gap-2 rounded-full border border-[#C8A065]/40 bg-[#152B23]/95 px-4 py-2.5 text-sm text-[#F8F7E6] shadow-md backdrop-blur-sm"
                >
                  <Icon className="h-4 w-4 text-[#84CDA7]" aria-hidden="true" />
                  <dt className="sr-only">{fact.label}</dt>
                  <dd className="whitespace-nowrap font-bold">{fact.value}</dd>
                </div>
              );
            })}
          </dl>

          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#84CDA7] px-6 py-2.5 font-heading text-sm font-extrabold text-[#071A10] shadow-md transition-colors hover:bg-[#EDD2A2]"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 text-[#071A10]" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </MotionConfig>
  );
}

export default BusCourseSection;