"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  LineChart,
  Megaphone,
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

export interface BusModulesBooksSectionProps {
  eyebrow?: string;
  heading?: string;
  highlight?: string;
  subheading?: string;
  modules?: BusModuleBook[];
  ctaLabel?: string;
  ctaHref?: string;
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
    spineFrom: "#1A336E",
    spineTo: "#2B52AD",
    accentHex: "#23438E",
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
    spineFrom: "#1E3C82",
    spineTo: "#3B66C9",
    accentHex: "#2F58B8",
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
    spineFrom: "#244796",
    spineTo: "#4E79DC",
    accentHex: "#3864C8",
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
    spineFrom: "#162C5E",
    spineTo: "#2A4F9E",
    accentHex: "#1E3A7A",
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
    spineFrom: "#21428C",
    spineTo: "#5A85E8",
    accentHex: "#2A51A8",
    icon: "capstone",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ModuleIcon({
  icon,
  className = "h-4 w-4",
}: {
  icon: BusModuleBook["icon"];
  className?: string;
}) {
  switch (icon) {
    case "operations":
      return <Briefcase className={className} aria-hidden="true" />;
    case "leadership":
      return <Users className={className} aria-hidden="true" />;
    case "marketing":
      return <Megaphone className={className} aria-hidden="true" />;
    case "finance":
      return <LineChart className={className} aria-hidden="true" />;
    case "capstone":
      return <ClipboardCheck className={className} aria-hidden="true" />;
  }
}

export function BusModulesBooksSection({
  eyebrow = "05 CORE COURSE MODULES",
  heading = "Five Structured Volumes Built for",
  highlight = "Workplace Execution",
  subheading = "Click or hover any of the five 3D books to inspect its syllabus chapter, core skills, and practical deliverables.",
  modules = DEFAULT_BUS_MODULES,
  ctaLabel = "Enquire for Batch Details",
  ctaHref = "/contact",
}: BusModulesBooksSectionProps) {
  const safeModules = modules.slice(0, 5);
  const [activeId, setActiveId] = useState<string>(safeModules[0]?.id ?? "");

  if (safeModules.length === 0) return null;

  const activeBook =
    safeModules.find((mod) => mod.id === activeId) ?? safeModules[0];
  const activeIndex = safeModules.findIndex((mod) => mod.id === activeBook.id);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="bus-modules"
        data-navbar-theme="light"
        aria-labelledby="bus-modules-heading"
        className="relative w-full overflow-hidden border-y border-[#23438E]/15 bg-gradient-to-b from-[#FFFFFF] via-[#F7FAFF] to-[#EAF1FD] px-4 py-16 text-[#0F1115] sm:px-8 sm:py-20 lg:px-14 lg:py-24"
      >
        {/* Soft Royal Blue Gradient Wash & Subtle Dot Grid on White */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-gradient-to-br from-[#23438E]/15 via-[#4E79DC]/10 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-gradient-to-tr from-[#23438E]/18 via-[#DCE6FA]/30 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-55 [background-image:radial-gradient(rgba(35,67,142,0.14)_1px,transparent_1px)] [background-size:24px_24px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl space-y-12">
          {/* Header */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#23438E]/20 bg-gradient-to-r from-[#EEF4FF] to-[#DCE6FA] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#23438E]">
                <Sparkles className="h-3.5 w-3.5 text-[#23438E]" aria-hidden="true" />
                <span>{eyebrow}</span>
              </div>

              <h2
                id="bus-modules-heading"
                className="font-heading text-3xl font-black leading-[1.08] tracking-tight text-[#0F1115] sm:text-4xl lg:text-[46px]"
              >
                {heading}{" "}
                <span className="bg-gradient-to-r from-[#23438E] via-[#2F58B8] to-[#4E79DC] bg-clip-text text-transparent">
                  {highlight}
                </span>
              </h2>

              <p className="max-w-xl text-sm leading-relaxed text-[#0F1115]/75 sm:text-base">
                {subheading}
              </p>
            </div>

            {/* Quick Book Selector Pills */}
            <div
              role="tablist"
              aria-label="Course module books"
              className="flex flex-wrap items-center gap-2"
            >
              {safeModules.map((mod, idx) => {
                const isSelected = mod.id === activeBook.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(mod.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-2 font-mono text-xs font-extrabold transition-all ${
                      isSelected
                        ? "bg-gradient-to-r from-[#0F1115] to-[#23438E] text-white shadow-md"
                        : "border border-[#23438E]/20 bg-white text-[#23438E] hover:border-[#23438E]/50 hover:bg-[#EEF4FF]"
                    }`}
                  >
                    0{idx + 1} • {mod.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5 INTERACTIVE 3D BOOKS SHELF */}
          <div
            style={{ perspective: 1600 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:items-stretch"
          >
            {safeModules.map((book, index) => {
              const isSelected = book.id === activeBook.id;

              return (
                <motion.button
                  key={book.id}
                  type="button"
                  onMouseEnter={() => setActiveId(book.id)}
                  onFocus={() => setActiveId(book.id)}
                  onClick={() => setActiveId(book.id)}
                  aria-pressed={isSelected}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.07,
                    ease: EASE,
                  }}
                  animate={{
                    y: isSelected ? -10 : 0,
                    rotateY: isSelected ? -6 : -14,
                    scale: isSelected ? 1.02 : 1,
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "left center",
                  }}
                  className={`group relative flex min-h-[270px] cursor-pointer flex-col justify-between overflow-hidden rounded-r-2xl rounded-l-md border text-left transition-shadow duration-300 ${
                    isSelected
                      ? "border-[#23438E] bg-gradient-to-br from-white via-[#F6F9FF] to-[#DCE6FA]/75 shadow-[14px_20px_38px_rgba(35,67,142,0.22)]"
                      : "border-[#23438E]/20 bg-gradient-to-br from-white via-[#F9FBFF] to-[#EEF4FF] shadow-[8px_12px_24px_rgba(35,67,142,0.1)] hover:border-[#23438E]/45 hover:shadow-[12px_16px_30px_rgba(35,67,142,0.16)]"
                  }`}
                >
                  {/* 3D Book Spine & Page-Edge Stack on Left */}
                  <div
                    aria-hidden="true"
                    style={{
                      background: `linear-gradient(180deg, ${book.spineFrom}, ${book.spineTo})`,
                    }}
                    className="relative flex w-full items-center justify-between px-4 py-2.5 text-white"
                  >
                    <span className="font-mono text-[10px] font-extrabold tracking-[0.18em] text-[#DCE6FA]">
                      {book.code}
                    </span>
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                      {book.weekLabel}
                    </span>
                  </div>

                  {/* Page Edge Ribbing Strip */}
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-full bg-gradient-to-r from-[#23438E]/30 via-[#DCE6FA] to-[#23438E]/20"
                  />

                  {/* Book Cover Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                            isSelected
                              ? "bg-gradient-to-br from-[#23438E] to-[#3B66C9] text-white shadow-md"
                              : "bg-[#EEF4FF] text-[#23438E] group-hover:bg-[#DCE6FA]"
                          }`}
                        >
                          <ModuleIcon icon={book.icon} className="h-4 w-4" />
                        </span>

                        <span className="font-mono text-[11px] font-extrabold text-[#23438E]/70">
                          0{index + 1} / 0{safeModules.length}
                        </span>
                      </div>

                      <h3 className="font-heading text-lg font-extrabold leading-snug tracking-tight text-[#0F1115]">
                        {book.title}
                      </h3>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#23438E]/15 pt-3">
                      <span
                        className={`font-mono text-[11px] font-extrabold uppercase tracking-wider ${
                          isSelected ? "text-[#23438E]" : "text-[#0F1115]/60"
                        }`}
                      >
                        {isSelected ? "Selected Volume" : "Inspect Chapter"}
                      </span>
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-200 ${
                          isSelected
                            ? "translate-x-0.5 bg-[#23438E] text-white"
                            : "bg-[#EEF4FF] text-[#23438E] group-hover:translate-x-0.5"
                        }`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* OPEN CHAPTER FOLIO PANEL (White + Royal Blue Gradient) */}
          <motion.div
            key={activeBook.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="grid grid-cols-1 gap-6 rounded-3xl border border-[#23438E]/20 bg-gradient-to-br from-white via-[#F5F9FF] to-[#DCE6FA]/70 p-6 shadow-[0_18px_45px_rgba(35,67,142,0.12)] sm:p-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="space-y-3 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#23438E] to-[#3B66C9] px-3.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-wider text-white">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Chapter 0{activeIndex + 1} • {activeBook.weekLabel}
                  </span>
                </span>
                <span className="font-mono text-xs font-bold text-[#23438E]">
                  {activeBook.shortTitle}
                </span>
              </div>

              <h3 className="font-heading text-2xl font-black tracking-tight text-[#0F1115] sm:text-3xl">
                {activeBook.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#0F1115]/80 sm:text-base">
                {activeBook.summary}
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#23438E]/15 bg-white/90 p-5 shadow-xs lg:col-span-5">
              <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#23438E]">
                Key Practical Outcomes
              </p>

              <ul className="space-y-2.5 text-xs font-semibold text-[#0F1115]/85 sm:text-sm">
                {activeBook.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-[#23438E] to-[#4E79DC]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0F1115] to-[#23438E] px-5 py-2.5 font-heading text-xs font-extrabold text-white transition-opacity hover:opacity-95 sm:text-sm"
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#DCE6FA]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default BusModulesBooksSection;