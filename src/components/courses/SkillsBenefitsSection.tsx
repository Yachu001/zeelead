"use client";

import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

export interface SkillBenefitPair {
  id: string;
  skillTitle: string;
  skillSummary: string;
  skillImage: string;
  benefitTitle: string;
  benefitSummary: string;
  benefitAccentHex: string;
  benefitTextHex: string;
  href?: string;
}

const DEFAULT_PAIRS: SkillBenefitPair[] = [
  {
    id: "chip-diagnostics",
    skillTitle: "Chip-Level Diagnostics",
    skillSummary:
      "Trace power rails, check shorts safely with DC power supply, and locate faulty ICs without guesswork.",
    skillImage:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=85",
    benefitTitle: "Schematic & Boardview Reading",
    benefitSummary:
      "Follow circuit blocks, test points, and signal lines faster on real mobile and laptop logic boards.",
    benefitAccentHex: "#152B23",
    benefitTextHex: "#F8F7E6",
    href: "#syllabus",
  },
  {
    id: "mobile-servicing",
    skillTitle: "Smartphone Servicing",
    skillSummary:
      "Perform safe housing opening, display/battery replacements, charging port care, and clean reassembly.",
    skillImage:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=1000&q=85",
    benefitTitle: "ESD & Thermal Discipline",
    benefitSummary:
      "Build steady hot-air and soldering habits that protect delicate flex cables, shields, and surrounding parts.",
    benefitAccentHex: "#84CDA7",
    benefitTextHex: "#071A10",
    href: "#syllabus",
  },
  {
    id: "laptop-hardware",
    skillTitle: "Laptop & Rework Care",
    skillSummary:
      "Diagnose no-display, charging, keyboard, hinge, and cooling faults across everyday consumer laptops.",
    skillImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85",
    benefitTitle: "Structured Bench Checklists",
    benefitSummary:
      "Follow step-by-step intake, fault-isolation, and post-repair testing routines used on real service benches.",
    benefitAccentHex: "#EDD2A2",
    benefitTextHex: "#152B23",
    href: "#syllabus",
  },
  {
    id: "os-workflows",
    skillTitle: "OS & Service Workflows",
    skillSummary:
      "Handle firmware recovery, driver/OS diagnostics, data-safe checks, and clear customer fault explanations.",
    skillImage:
      "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=1000&q=85",
    benefitTitle: "Lab Mentorship & Support",
    benefitSummary:
      "Get direct daily feedback from mentors at our Manjeri campus as you practice on real hardware.",
    benefitAccentHex: "#0D5C2F",
    benefitTextHex: "#F8F7E6",
    href: "/contact",
  },
];

interface SkillsBenefitsSectionProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  items?: SkillBenefitPair[];
}

export function SkillsBenefitsSection({
  eyebrow = "WHAT YOU LEARN • OFFLINE LAB",
  heading = "Skills & Added Benefits",
  subheading = "Core mobile and laptop service skills paired with practical bench habits that support real workshop work.",
  items = DEFAULT_PAIRS,
}: SkillsBenefitsSectionProps) {
  const pairs = items.slice(0, 4);

  return (
    <section
      id="skills-benefits"
      data-navbar-theme="light"
      aria-labelledby="skills-benefits-heading"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-gradient-to-b from-[#F8F7E6] via-[#F5F3E8] to-[#F8F7E6] text-[#152B23] border-y border-[#C8A065]/30"
    >
      <div className="mx-auto max-w-7xl space-y-10 sm:space-y-12">
        {/* Header */}
        <div className="max-w-2xl space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A065]/50 bg-[#FFFDF7] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#A54C2E] shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-[#0D5C2F]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </span>

          <h2
            id="skills-benefits-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#152B23] leading-[1.08]"
          >
            {heading}
          </h2>

          <p className="text-sm sm:text-base text-[#152B23]/80 leading-relaxed">
            {subheading}
          </p>
        </div>

        {/* 4 Images + 4 Content Blocks (2 Rows x 4 Columns on Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {pairs.map((pair, idx) => {
            const isEvenRow = idx % 2 === 1;

            const imageCard = (
              <div
                key={`${pair.id}-img`}
                className="group relative h-60 sm:h-64 overflow-hidden rounded-3xl border border-[#152B23]/15 bg-[#071A10] shadow-sm"
              >
                <img
                  src={pair.skillImage}
                  alt={pair.skillTitle}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071A10]/85 via-[#071A10]/35 to-transparent p-4"
                >
                  <p className="font-heading text-sm font-extrabold text-[#F8F7E6]">
                    {pair.skillTitle}
                  </p>
                </div>
              </div>
            );

            const contentCard = (
              <div
                key={`${pair.id}-benefit`}
                style={{
                  backgroundColor: pair.benefitAccentHex,
                  color: pair.benefitTextHex,
                }}
                className="flex h-60 sm:h-64 flex-col justify-between rounded-3xl border border-[#152B23]/15 p-5 sm:p-6 shadow-sm"
              >
                <div className="space-y-2">
                  <p className="text-[10px] font-extrabold uppercase tracking-widest opacity-75">
                    0{idx + 1} • Skill &amp; Benefit
                  </p>
                  <h3 className="font-heading text-lg sm:text-xl font-extrabold leading-snug">
                    {pair.benefitTitle}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed opacity-85 line-clamp-3">
                    {pair.skillSummary} {pair.benefitSummary}
                  </p>
                </div>

                <Link
                  href={pair.href || "#syllabus"}
                  className="inline-flex w-fit items-center gap-1 text-xs font-extrabold underline underline-offset-4 hover:opacity-80"
                >
                  <span>Learn more</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            );

            return isEvenRow ? [contentCard, imageCard] : [imageCard, contentCard];
          })}
        </div>
      </div>
    </section>
  );
}