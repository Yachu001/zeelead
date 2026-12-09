"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

export type SkillsFilter = "all" | "curriculum" | "extra";

export interface CurriculumSkillItem {
  id: string;
  code: string;
  title: string;
  category: string;
  summary: string;
}

export interface ExtraBenefitItem {
  id: string;
  title: string;
  tag: string;
  description: string;
}

const DEFAULT_CURRICULUM_SKILLS: CurriculumSkillItem[] = [
  {
    id: "electronics-schematics",
    code: "01",
    title: "Electronics & Schematics",
    category: "Core Curriculum",
    summary:
      "Circuit fundamentals, SMD components, boardview reading, and methodical fault isolation.",
  },
  {
    id: "mobile-repair",
    code: "02",
    title: "Mobile Hardware & Software",
    category: "Core Curriculum",
    summary:
      "Display, battery, charging & power diagnostics alongside Android/iOS flashing and recovery.",
  },
  {
    id: "laptop-chip-level",
    code: "03",
    title: "Laptop & Chip-Level Rework",
    category: "Core Curriculum",
    summary:
      "Power rail tracing, BIOS/UEFI workflows, thermal servicing, and precision hot-air/micro-soldering.",
  },
];

const DEFAULT_EXTRA_BENEFITS: ExtraBenefitItem[] = [
  {
    id: "bench-discipline",
    title: "Lab & ESD Safety Habits",
    tag: "Outside Curriculum",
    description:
      "Safe heat/tool handling, anti-static bench routines, and clean device reassembly discipline.",
  },
  {
    id: "customer-shop-craft",
    title: "Client & Workshop Craft",
    tag: "Added Benefit",
    description:
      "Clear fault explanations, honest service estimates, time management, and shop workflow basics.",
  },
];

export interface TechSkillsSectionProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  curriculumSkills?: CurriculumSkillItem[];
  extraBenefits?: ExtraBenefitItem[];
  ctaHref?: string;
  ctaLabel?: string;
}

export function TechSkillsSection({
  eyebrow = "SKILLS & ADDED BENEFITS • MOBILE & LAPTOP LAB",
  heading = "Skills You Study & Beyond the Syllabus",
  subheading = "Core hardware and software modules paired with practical bench habits, diagnostic thinking, and service skills outside the textbook.",
  curriculumSkills = DEFAULT_CURRICULUM_SKILLS,
  extraBenefits = DEFAULT_EXTRA_BENEFITS,
  ctaHref = "/contact",
  ctaLabel = "Book Counselling",
}: TechSkillsSectionProps) {
  const [filter, setFilter] = useState<SkillsFilter>("all");
  const [activeSkillId, setActiveSkillId] = useState<string>(
    curriculumSkills[0]?.id ?? ""
  );

  const featuredSkill =
    curriculumSkills.find((item) => item.id === activeSkillId) ??
    curriculumSkills[0];

  const showCurriculum = filter === "all" || filter === "curriculum";
  const showExtra = filter === "all" || filter === "extra";

  return (
    <section
      id="tech-skills-benefits"
      data-navbar-theme="light"
      aria-labelledby="tech-skills-heading"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-gradient-to-b from-[#F8F7E6] via-[#F5F3E8] to-[#F8F7E6] text-[#152B23] border-y border-[#C8A065]/30"
    >
      <div className="mx-auto max-w-7xl space-y-10 sm:space-y-12">
        {/* Top Section Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A065]/50 bg-[#FFFDF7] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#A54C2E] shadow-2xs">
              <Sparkles
                className="h-3.5 w-3.5 text-[#0D5C2F]"
                aria-hidden="true"
              />
              <span>{eyebrow}</span>
            </span>

            <h2
              id="tech-skills-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#152B23] leading-[1.08]"
            >
              {heading}
            </h2>

            <p className="text-sm sm:text-base text-[#152B23]/80 leading-relaxed">
              {subheading}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter skills and added benefits"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[#C8A065]/45 bg-[#FFFDF7] p-1.5 self-start shadow-2xs"
          >
            {(
              [
                { id: "all", label: "All (Curriculum + Extras)" },
                { id: "curriculum", label: "In Curriculum" },
                { id: "extra", label: "Outside Syllabus" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-heading font-extrabold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#152B23] text-[#F8F7E6]"
                      : "text-[#152B23]/75 hover:text-[#152B23]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modular Bento Grid Inspired by Reference Layout (3 Columns on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {/* COLUMN 1 (4 cols): Visual Bench Panel + Outside-Syllabus Quick Action Block */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="group relative h-72 sm:h-80 overflow-hidden rounded-[2rem] border-2 border-[#152B23] bg-[#071A10] shadow-md">
              <img
                src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=85"
                alt="Technician diagnosing hardware on a bench at Zeelead"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A10]/90 via-[#071A10]/25 to-transparent"
              />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#F8F7E6] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#152B23] shadow-xs">
                  100% Practical Lab
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#84CDA7] text-[#071A10] shadow-xs">
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#84CDA7]">
                  {featuredSkill?.category ?? "Core Curriculum"}
                </p>
                <h3 className="font-heading text-lg font-extrabold text-[#F8F7E6] leading-snug">
                  {featuredSkill?.title ?? "Hardware & Board Diagnostics"}
                </h3>
                <p className="text-xs text-[#F8F7E6]/80 line-clamp-2">
                  {featuredSkill?.summary}
                </p>
              </div>
            </div>

            {/* Outside-Syllabus Highlight Tile */}
            <div
              className={`rounded-[2rem] border p-5 sm:p-6 flex flex-col justify-between gap-4 transition-opacity ${
                showExtra
                  ? "border-[#152B23]/20 bg-[#EDD2A2] text-[#152B23] opacity-100"
                  : "border-[#152B23]/10 bg-[#FFFDF7] text-[#152B23]/55 opacity-60"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#152B23] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#F8F7E6]">
                  <Award
                    className="h-3 w-3 text-[#EDD2A2]"
                    aria-hidden="true"
                  />
                  <span>Beyond Syllabus</span>
                </span>
                <Link
                  href={ctaHref}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#152B23] text-[#84CDA7] hover:bg-[#0D5C2F] transition-colors"
                  aria-label={ctaLabel}
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-heading text-xl font-extrabold leading-tight">
                  {extraBenefits[0]?.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#152B23]/85">
                  {extraBenefits[0]?.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#152B23]/15 pt-3 text-xs font-extrabold">
                <span>{ctaLabel}</span>
                <span className="text-[#A54C2E]">Manjeri Campus</span>
              </div>
            </div>
          </div>

          {/* COLUMN 2 (4 cols): Top Focus Banner + Center Curriculum List Card */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="rounded-[2rem] border border-[#C8A065]/45 bg-[#FFFDF7] p-5 sm:p-6 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#84CDA7]/35 border border-[#0D5C2F]/25 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0D5C2F]">
                  Syllabus + Extras
                </span>
                <BookOpen
                  className="h-4 w-4 text-[#A54C2E]"
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-1">
                <p className="inline-block bg-[#84CDA7] text-[#071A10] px-2.5 py-0.5 rounded-lg font-heading text-xs font-extrabold uppercase tracking-wider">
                  Practical Mastery
                </p>
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#152B23] leading-tight">
                  Core Technical Skills &amp; Added Benefits
                </h3>
              </div>
            </div>

            {/* Interactive Curriculum Modules Card */}
            <div
              className={`flex-1 rounded-[2rem] border-2 p-5 sm:p-6 flex flex-col justify-between gap-4 transition-opacity ${
                showCurriculum
                  ? "border-[#152B23] bg-[#FFFDF7] opacity-100 shadow-sm"
                  : "border-[#152B23]/10 bg-[#FFFDF7]/60 opacity-50"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#152B23]/10 pb-3">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#A54C2E]">
                    What You Will Study
                  </span>
                  <Cpu
                    className="h-4 w-4 text-[#0D5C2F]"
                    aria-hidden="true"
                  />
                </div>

                <div className="space-y-2.5">
                  {curriculumSkills.map((skill) => {
                    const isSelected = skill.id === featuredSkill?.id;
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setActiveSkillId(skill.id)}
                        className={`w-full text-left rounded-2xl border p-3.5 transition-all cursor-pointer ${
                          isSelected
                            ? "border-[#152B23] bg-[#152B23] text-[#F8F7E6]"
                            : "border-[#C8A065]/35 bg-[#F8F7E6] text-[#152B23] hover:border-[#152B23]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-heading text-sm font-extrabold">
                            {skill.code}. {skill.title}
                          </span>
                          <span
                            className={`text-[10px] font-extrabold uppercase ${
                              isSelected ? "text-[#84CDA7]" : "text-[#A54C2E]"
                            }`}
                          >
                            {isSelected ? "Active" : "View"}
                          </span>
                        </div>
                        <p
                          className={`mt-1 text-xs leading-snug ${
                            isSelected
                              ? "text-[#F8F7E6]/80"
                              : "text-[#152B23]/75"
                          }`}
                        >
                          {skill.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <div className="rounded-xl bg-[#84CDA7]/30 border border-[#0D5C2F]/20 px-3 py-2 text-center text-[11px] font-extrabold text-[#152B23]">
                  Mobile &amp; Laptop
                </div>
                <div className="rounded-xl bg-[#152B23] px-3 py-2 text-center text-[11px] font-extrabold text-[#F8F7E6]">
                  Chip-Level Lab
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 3 (4 cols): Top Brand Pill + Dark Feature Tile + Added Benefit Pills */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="rounded-[2rem] border border-[#152B23]/15 bg-[#84CDA7] text-[#071A10] px-6 py-5 flex items-center justify-between shadow-xs">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#071A10]/75">
                  Zeelead • Manjeri
                </p>
                <p className="font-heading text-xl font-extrabold tracking-tight">
                  Skill + Mindset
                </p>
              </div>
              <Layers className="h-6 w-6 text-[#071A10]" aria-hidden="true" />
            </div>

            {/* Dark Timber Green Feature Card */}
            <div
              className={`rounded-[2rem] border-2 border-[#071A10] bg-[#152B23] text-[#F8F7E6] p-6 flex flex-col justify-between gap-4 shadow-md transition-opacity ${
                showExtra ? "opacity-100" : "opacity-55"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#84CDA7]">
                  {extraBenefits[1]?.tag ?? "Added Benefit"}
                </span>
                <span className="rounded-md bg-[#0D5C2F] px-2 py-0.5 font-mono text-[10px] font-bold text-[#EDD2A2]">
                  LAB 2027
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-heading text-2xl font-extrabold leading-tight text-[#F8F7E6]">
                  {extraBenefits[1]?.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#F8F7E6]/80">
                  {extraBenefits[1]?.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/15 pt-3 text-xs">
                <span className="font-bold text-[#EDD2A2]">
                  Outside Curriculum Growth
                </span>
                <ShieldCheck
                  className="h-4 w-4 text-[#84CDA7]"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Bottom Summary Chips Card */}
            <div className="rounded-[2rem] border border-[#C8A065]/45 bg-[#FFFDF7] p-5 space-y-3 shadow-xs">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#A54C2E]">
                Other Skills Outside Curriculum
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Fault Diagnosis",
                  "Hand Precision",
                  "Problem Solving",
                  "Customer Care",
                  "Shop Basics",
                ].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#152B23]/20 bg-[#F8F7E6] px-3 py-1 text-[11px] font-bold text-[#152B23]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TechSkillsSection;