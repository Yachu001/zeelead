"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  Award,
  CheckCircle2,
  MessageSquareCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

export interface FinToolGroup {
  category: string;
  tools: string[];
}

export interface FinAddedBenefitItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
}

export interface FinSoftSkillItem {
  id: string;
  title: string;
  detail: string;
}

export interface FinSkillsSectionProps {
  eyebrow?: string;
  heading?: string;
  toolGroups?: FinToolGroup[];
  addedBenefits?: FinAddedBenefitItem[];
  softSkills?: FinSoftSkillItem[];
}

const DEFAULT_TOOL_GROUPS: FinToolGroup[] = [
  {
    category: "Accounting & ERP",
    tools: [
      "Tally Prime",
      "Zoho Books",
      "Vouchers & Ledgers",
      "Bank Reconciliation",
    ],
  },
  {
    category: "Spreadsheets & MIS",
    tools: [
      "Microsoft Excel",
      "Pivot Tables",
      "MIS Sheets",
      "Cash Flow & Ratios",
    ],
  },
  {
    category: "Tax & Statements",
    tools: [
      "GST Invoicing & Returns",
      "ITC Check",
      "TDS Basics",
      "P&L & Balance Sheet",
    ],
  },
];

const DEFAULT_BENEFITS: FinAddedBenefitItem[] = [
  {
    id: "mentor-reviews",
    title: "1-on-1 Mentor & Sheet Reviews",
    tag: "Benefit",
    summary: "Direct feedback on ledger entries and Excel sheets.",
  },
  {
    id: "case-datasets",
    title: "Practice Datasets & Case Labs",
    tag: "Benefit",
    summary: "Realistic bookkeeping sets and month-end exercises.",
  },
  {
    id: "resume-interviews",
    title: "Resume & Mock Interviews",
    tag: "Career",
    summary: "Finance resume prep and accounting interview practice.",
  },
  {
    id: "study-hours",
    title: "Campus Study & Post-Course Help",
    tag: "Career",
    summary: "Guided revision hours and ongoing career support.",
  },
];

const DEFAULT_SOFT_SKILLS: FinSoftSkillItem[] = [
  {
    id: "detail",
    title: "Attention to Detail",
    detail: "Catching ledger and tax mismatches early.",
  },
  {
    id: "deadlines",
    title: "Deadline Discipline",
    detail: "Staying on top of monthly close and filing dates.",
  },
  {
    id: "communication",
    title: "Clear Communication",
    detail: "Sharing numbers and account updates simply.",
  },
  {
    id: "ownership",
    title: "Problem-Solving & Ownership",
    detail: "Tracing entries cleanly from start to report.",
  },
  {
    id: "etiquette",
    title: "Office Etiquette",
    detail: "Confidentiality, follow-ups, and workplace habits.",
  },
  {
    id: "calm-focus",
    title: "Peak-Cycle Calmness",
    detail: "Staying organized during month-end and audits.",
  },
];

const LIGHT_BLOCKS = [
  "bg-[#FFFDF7] text-[#152B23] border-[#C8A065]/50",
  "bg-[#E6F7EE] text-[#152B23] border-[#84CDA7]",
  "bg-[#FBF3E2] text-[#152B23] border-[#EDD2A2]",
];

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FinSkillsSection({
  eyebrow = "TOOLS, BENEFITS & SOFT SKILLS",
  heading = "Tools, Added Benefits & Soft Skills",
  toolGroups = DEFAULT_TOOL_GROUPS,
  addedBenefits = DEFAULT_BENEFITS,
  softSkills = DEFAULT_SOFT_SKILLS,
}: FinSkillsSectionProps) {
  const [selectedId, setSelectedId] = useState(addedBenefits[0]?.id ?? "");

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="fin-skills"
        data-navbar-theme="light"
        aria-labelledby="fin-skills-heading"
        className="relative w-full overflow-hidden border-y border-[#C8A065]/35 bg-[#F8F7E6] px-6 py-14 text-[#152B23] sm:px-10 lg:px-16 lg:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#84CDA7]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/5 h-80 w-80 rounded-full bg-[#EDD2A2]/45 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl space-y-10">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: SMOOTH_EASE }}
            className="space-y-2.5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A065]/50 bg-[#FFFDF7] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#A54C2E] shadow-2xs">
              <Sparkles
                className="h-3.5 w-3.5 text-[#0D5C2F]"
                aria-hidden="true"
              />
              <span>{eyebrow}</span>
            </span>
            <h2
              id="fin-skills-heading"
              className="font-heading text-3xl font-black tracking-tight text-[#152B23] sm:text-4xl lg:text-5xl"
            >
              {heading}
            </h2>
          </motion.div>

          {/* Tools Covered */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#0D5C2F]">
              <Wrench className="h-4 w-4 text-[#A54C2E]" aria-hidden="true" />
              <span>Tools Covered</span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {toolGroups.map((group, idx) => (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: SMOOTH_EASE,
                  }}
                  whileHover={{ y: -4 }}
                  className={`rounded-3xl border p-5 shadow-[0_10px_24px_rgba(21,43,35,0.07)] transition-shadow hover:shadow-[0_16px_32px_rgba(21,43,35,0.12)] ${
                    LIGHT_BLOCKS[idx % LIGHT_BLOCKS.length]
                  }`}
                >
                  <p className="font-mono text-xs font-black uppercase tracking-[0.16em] text-[#0D5C2F]">
                    {group.category}
                  </p>
                  <ul className="mt-3.5 space-y-2">
                    {group.tools.map((tool) => (
                      <li
                        key={tool}
                        className="flex items-center gap-2 rounded-xl bg-[#FFFDF7]/85 border border-[#C8A065]/25 px-3 py-1.5 text-xs sm:text-sm font-bold text-[#152B23]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#0D5C2F]"
                          aria-hidden="true"
                        />
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Added Benefits */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#A54C2E]">
              <Award className="h-4 w-4 text-[#0D5C2F]" aria-hidden="true" />
              <span>Added Benefits</span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {addedBenefits.map((benefit, idx) => {
                const active = selectedId === benefit.id;
                return (
                  <motion.button
                    key={benefit.id}
                    type="button"
                    onClick={() => setSelectedId(benefit.id)}
                    aria-pressed={active}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.07,
                      ease: SMOOTH_EASE,
                    }}
                    whileHover={{ y: -4 }}
                    className={`text-left rounded-3xl border p-5 shadow-[0_10px_24px_rgba(21,43,35,0.07)] transition-all cursor-pointer ${
                      LIGHT_BLOCKS[idx % LIGHT_BLOCKS.length]
                    } ${
                      active
                        ? "ring-2 ring-[#0D5C2F] shadow-[0_14px_28px_rgba(13,92,47,0.16)]"
                        : "hover:shadow-[0_16px_32px_rgba(21,43,35,0.12)]"
                    }`}
                  >
                    <span className="rounded-full bg-[#152B23] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#F8F7E6]">
                      {benefit.tag}
                    </span>
                    <h3 className="mt-3 font-heading text-base font-extrabold leading-snug">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#152B23]/80">
                      {benefit.summary}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#0D5C2F]">
              <MessageSquareCheck
                className="h-4 w-4 text-[#A54C2E]"
                aria-hidden="true"
              />
              <span>Soft Skills You Build</span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {softSkills.map((skill, idx) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: SMOOTH_EASE,
                  }}
                  whileHover={{ y: -3 }}
                  className={`rounded-2xl border p-4 shadow-[0_8px_20px_rgba(21,43,35,0.06)] transition-shadow hover:shadow-[0_14px_26px_rgba(21,43,35,0.11)] ${
                    LIGHT_BLOCKS[idx % LIGHT_BLOCKS.length]
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0D5C2F]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-heading text-sm font-extrabold">
                        {skill.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#152B23]/80">
                        {skill.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default FinSkillsSection;