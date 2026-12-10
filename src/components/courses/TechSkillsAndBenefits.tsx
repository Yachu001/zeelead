"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

export interface SkillListItem {
  id: string;
  title: string;
  detail: string;
  badge?: string;
}

export interface TechSkillsAndBenefitsProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  syllabusTitle?: string;
  syllabusSubtitle?: string;
  syllabusSkills?: SkillListItem[];
  outOfSyllabusTitle?: string;
  outOfSyllabusSubtitle?: string;
  outOfSyllabusSkills?: SkillListItem[];
  ctaLabel?: string;
  ctaHref?: string;
}

const DEFAULT_SYLLABUS_SKILLS: SkillListItem[] = [
  {
    id: "electronics-schematics",
    title: "Electronics & Schematics",
    badge: "Module 01",
    detail:
      "Circuit fundamentals, SMD components, schematic & boardview reading, and methodical fault isolation.",
  },
  {
    id: "mobile-hardware-software",
    title: "Mobile Hardware & Software",
    badge: "Module 02",
    detail:
      "Displays, batteries, charging & power sections, plus Android/iOS flashing and system recovery.",
  },
  {
    id: "laptop-chip-level",
    title: "Laptop & Chip-Level Rework",
    badge: "Module 03",
    detail:
      "Laptop disassembly, thermals, BIOS/UEFI workflows, DC power supply checks, and micro-soldering.",
  },
  {
    id: "service-shop-workflows",
    title: "Repair & Service Workflows",
    badge: "Module 04",
    detail:
      "Device intake inspection, fault verification, spare parts checks, and structured bench standards.",
  },
];

const DEFAULT_OUT_OF_SYLLABUS_SKILLS: SkillListItem[] = [
  {
    id: "bench-safety-discipline",
    title: "ESD & Bench Safety Discipline",
    badge: "Added Benefit",
    detail:
      "Safe handling of hot air, soldering stations, and microscopes so delicate boards stay protected.",
  },
  {
    id: "diagnostic-problem-solving",
    title: "Fault-Finding Mindset",
    badge: "Beyond Syllabus",
    detail:
      "Breaking intermittent or tricky device issues into clear test steps instead of guesswork.",
  },
  {
    id: "hand-precision-focus",
    title: "Steady Hand Precision",
    badge: "Bench Habit",
    detail:
      "Building calm focus and accuracy for fine connectors, shields, adhesives, and tight tolerances.",
  },
  {
    id: "client-communication-business",
    title: "Client & Workshop Readiness",
    badge: "Career Growth",
    detail:
      "Explaining technical faults clearly, managing repair timelines, and preparing for shop or service roles.",
  },
];

export function TechSkillsAndBenefits({
  eyebrow = "SKILLS & ADDED BENEFITS • OFFLINE LAB",
  heading = "Skills From Syllabus & Out of Syllabus",
  subheading = "Core modules moving left-to-right alongside practical habits and added benefits moving right-to-left.",
  syllabusTitle = "Skills from Syllabus",
  syllabusSubtitle = "Core technical and service competencies covered across the course modules.",
  syllabusSkills = DEFAULT_SYLLABUS_SKILLS,
  outOfSyllabusTitle = "Out of Syllabus",
  outOfSyllabusSubtitle = "Added benefits and real-world bench habits beyond the syllabus.",
  outOfSyllabusSkills = DEFAULT_OUT_OF_SYLLABUS_SKILLS,
  ctaLabel = "Enquire for Upcoming Batch",
  ctaHref = "/contact",
}: TechSkillsAndBenefitsProps) {
  const syllabusLoopItems = [...syllabusSkills, ...syllabusSkills];
  const outOfSyllabusLoopItems = [...outOfSyllabusSkills, ...outOfSyllabusSkills];

  return (
    <section
      id="tech-skills-and-benefits"
      data-navbar-theme="light"
      aria-labelledby="tech-skills-benefits-heading"
      className="w-full py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#F8F7E6] via-[#F5F3E8] to-[#F8F7E6] text-[#152B23] border-y border-[#C8A065]/30 overflow-hidden"
    >
      <style>{`
        @keyframes zldSlideLeftToRight {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0%, 0, 0);
          }
        }

        @keyframes zldSlideRightToLeft {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .zld-carousel-ltr {
          display: flex;
          width: max-content;
          animation: zldSlideLeftToRight 34s linear infinite;
          will-change: transform;
        }

        .zld-carousel-rtl {
          display: flex;
          width: max-content;
          animation: zldSlideRightToLeft 34s linear infinite;
          will-change: transform;
        }

        .zld-carousel-track:hover .zld-carousel-ltr,
        .zld-carousel-track:hover .zld-carousel-rtl {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .zld-carousel-ltr,
          .zld-carousel-rtl {
            animation: none;
            transform: translate3d(0, 0, 0);
          }
        }
      `}</style>

      <div className="space-y-12 sm:space-y-0">
        {/* Section Header */}
        {/* CAROUSEL 1: SKILLS FROM SYLLABUS (MOVES LEFT TO RIGHT) */}
        <div className="space-y-1 ">

          <div className="zld-carousel-track relative w-full overflow-hidden py-1">
            <div className="zld-carousel-ltr">
              {syllabusLoopItems.map((item, idx) => (
                <article
                  key={`syl-${item.id}-${idx}`}
                  className="w-[290px] sm:w-[340px] lg:w-[370px] shrink-0 mr-4 sm:mr-5 rounded-[1.75rem] border-2 border-[#152B23] bg-[#FFFDF7] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_10px_26px_rgba(21,43,35,0.06)]"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#84CDA7]/35 border border-[#0D5C2F]/20 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0D5C2F]">
                        {item.badge || "Syllabus Skill"}
                      </span>
                      <Wrench
                        className="h-4 w-4 text-[#A54C2E]"
                        aria-hidden="true"
                      />
                    </div>

                    <h4 className="font-heading text-lg font-extrabold text-[#152B23] leading-snug">
                      {item.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-[#152B23]/80 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#152B23]/10 flex items-center justify-between text-[11px] font-bold text-[#152B23]/70">
                    <span>Hands-On Lab</span>
                    <span className="text-[#0D5C2F] font-extrabold">
                      Curriculum
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* CAROUSEL 2: OUT OF SYLLABUS (MOVES RIGHT TO LEFT) */}
        <div className="space-y-1 ">

          <div className="zld-carousel-track relative w-full overflow-hidden py-1">
            <div className="zld-carousel-rtl">
              {outOfSyllabusLoopItems.map((item, idx) => (
                <article
                  key={`extra-${item.id}-${idx}`}
                  className="w-[290px] sm:w-[340px] lg:w-[370px] shrink-0 mr-4 sm:mr-5 rounded-[1.75rem] border-2 border-[#071A10] bg-[#152B23] text-[#F8F7E6] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_14px_30px_rgba(21,43,35,0.14)]"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#EDD2A2] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#152B23]">
                        {item.badge || "Out of Syllabus"}
                      </span>
                      <CheckCircle2
                        className="h-4 w-4 text-[#84CDA7]"
                        aria-hidden="true"
                      />
                    </div>

                    <h4 className="font-heading text-lg font-extrabold text-[#F8F7E6] leading-snug">
                      {item.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-[#F8F7E6]/80 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/15 flex items-center justify-between text-[11px] font-bold text-[#F8F7E6]/75">
                    <span>Added Benefit</span>
                    <span className="text-[#84CDA7] font-extrabold">
                      Beyond Syllabus
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TechSkillsAndBenefits;