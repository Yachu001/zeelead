"use client";

import { useState } from "react";
import {
  Award,
  BookOpen,
  Check,
  Compass,
  Cpu,
  Hand,
  Laptop,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";

export interface TechSkillItem {
  id: string;
  name: string;
  icon:
    | "cpu"
    | "smartphone"
    | "laptop"
    | "wrench"
    | "shield"
    | "compass"
    | "hand"
    | "message";
}

export interface TechSkillsProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  fromSyllabusTitle?: string;
  fromSyllabusLabel?: string;
  fromSyllabusSkills?: TechSkillItem[];
  outOfSyllabusTitle?: string;
  outOfSyllabusLabel?: string;
  outOfSyllabusSkills?: TechSkillItem[];
}

const DEFAULT_FROM_SYLLABUS: TechSkillItem[] = [
  { id: "electronics", name: "Electronics & Schematics", icon: "cpu" },
  { id: "mobile", name: "Mobile Hardware & Software", icon: "smartphone" },
  { id: "laptop", name: "Laptop & Chip-Level Repair", icon: "laptop" },
  { id: "workflows", name: "Service & Bench Workflows", icon: "wrench" },
];

const DEFAULT_OUT_OF_SYLLABUS: TechSkillItem[] = [
  { id: "safety", name: "ESD & Bench Safety Habits", icon: "shield" },
  { id: "diagnostics", name: "Structured Fault Diagnosis", icon: "compass" },
  { id: "precision", name: "Steady Hand Precision", icon: "hand" },
  { id: "communication", name: "Client & Workshop Readiness", icon: "message" },
];

function renderSkillIcon(icon: TechSkillItem["icon"]) {
  switch (icon) {
    case "cpu":
      return <Cpu className="h-4 w-4" aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className="h-4 w-4" aria-hidden="true" />;
    case "laptop":
      return <Laptop className="h-4 w-4" aria-hidden="true" />;
    case "wrench":
      return <Wrench className="h-4 w-4" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-4 w-4" aria-hidden="true" />;
    case "compass":
      return <Compass className="h-4 w-4" aria-hidden="true" />;
    case "hand":
      return <Hand className="h-4 w-4" aria-hidden="true" />;
    case "message":
      return <MessageSquare className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Check className="h-4 w-4" aria-hidden="true" />;
  }
}

export function TechSkills({
  eyebrow = "CAPABILITIES & ADDED STRENGTHS",
  heading = "Skills You Will Build",
  subheading = "Core modules covered in the curriculum alongside practical bench habits developed beyond the syllabus.",
  fromSyllabusTitle = "From Syllabus",
  fromSyllabusLabel = "Curriculum",
  fromSyllabusSkills = DEFAULT_FROM_SYLLABUS,
  outOfSyllabusTitle = "Out of Syllabus",
  outOfSyllabusLabel = "Added Benefits",
  outOfSyllabusSkills = DEFAULT_OUT_OF_SYLLABUS,
}: TechSkillsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="tech-skills"
      data-navbar-theme="light"
      aria-labelledby="tech-skills-heading"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#F8F7E6] text-[#152B23] border-y border-[#C8A065]/35"
    >
      <div className="mx-auto max-w-7xl space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A065]/50 bg-[#FFFDF7] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0D5C2F]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{eyebrow}</span>
          </span>

          <h2
            id="tech-skills-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#152B23] leading-[1.08]"
          >
            {heading}
          </h2>

          <p className="text-sm sm:text-base text-[#152B23]/75 leading-relaxed">
            {subheading}
          </p>
        </div>

        {/* Two-Column Editorial Split: From Syllabus & Out of Syllabus */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* LEFT: FROM SYLLABUS */}
          <div className="rounded-[2rem] border border-[#C8A065]/45 bg-[#FFFDF7] p-6 sm:p-8 shadow-[0_10px_30px_rgba(21,43,35,0.04)] space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-[#152B23]/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0D5C2F] text-[#F8F7E6]">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#152B23] tracking-tight">
                  {fromSyllabusTitle}
                </h3>
              </div>

              <span className="rounded-full bg-[#E6F7EE] border border-[#0D5C2F]/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0D5C2F]">
                {fromSyllabusLabel}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {fromSyllabusSkills.map((item) => {
                const isSelected = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={isSelected}
                    className={`group flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "border-[#0D5C2F] bg-[#E6F7EE] shadow-xs"
                        : "border-[#C8A065]/35 bg-[#F8F7E6]/70 hover:border-[#0D5C2F] hover:bg-[#E6F7EE]/55"
                    }`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0D5C2F] text-[#F8F7E6] transition-transform duration-200 group-hover:scale-105">
                      {renderSkillIcon(item.icon)}
                    </span>

                    <span className="font-heading text-sm font-extrabold text-[#152B23] leading-snug">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: OUT OF SYLLABUS */}
          <div className="rounded-[2rem] border border-[#C8A065]/45 bg-[#FFFDF7] p-6 sm:p-8 shadow-[0_10px_30px_rgba(21,43,35,0.04)] space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-[#152B23]/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#152B23] text-[#EDD2A2]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#152B23] tracking-tight">
                  {outOfSyllabusTitle}
                </h3>
              </div>

              <span className="rounded-full bg-[#EDD2A2]/65 border border-[#C8A065]/45 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#152B23]">
                {outOfSyllabusLabel}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {outOfSyllabusSkills.map((item) => {
                const isSelected = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={isSelected}
                    className={`group flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "border-[#A54C2E] bg-[#EDD2A2]/45 shadow-xs"
                        : "border-[#C8A065]/35 bg-[#F5F3E8]/80 hover:border-[#A54C2E] hover:bg-[#EDD2A2]/30"
                    }`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#152B23] text-[#EDD2A2] transition-transform duration-200 group-hover:scale-105">
                      {renderSkillIcon(item.icon)}
                    </span>

                    <span className="font-heading text-sm font-extrabold text-[#152B23] leading-snug">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TechSkills;