"use client";

import Link from "next/link";
import { ArrowUpRight, Layers, Compass, Award } from "lucide-react";

const PILLARS = [
  {
    number: "01",
    title: "Structured Practical Labs",
    description:
      "Every module pairs clear fundamentals with guided lab practice so learners build real confidence from day one.",
    icon: Layers,
  },
  {
    number: "02",
    title: "Focused Mentor Support",
    description:
      "Small-group guidance and regular check-ins help students resolve doubts early and stay consistent.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Workplace-Ready Skills",
    description:
      "Practical assignments and real workflows prepare learners for modern technical, finance, and management roles.",
    icon: Award,
  },
];

export function InstitutionalHighlightSection() {
  return (
    <section
      id="zeelead-approach"
      data-navbar-theme="light"
      className="w-full bg-[#F8F7E6] text-[#152B23] py-20 sm:py-24 lg:py-28 px-4 sm:px-[8%] lg:px-[12%] border-t border-[#C8A065]/35"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#C8A065]/35 pb-8">
          <div className="space-y-2.5 max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#A54C2E]">
              Zeelead Institute of Advanced Learning
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-[#152B23]">
              Calm, Focused Learning Built for{" "}
              <span className="inline-block bg-[#84CDA7] text-[#152B23] px-3.5 py-0.5 rounded-xl -rotate-1">
                Real Growth
              </span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 self-start md:self-auto px-6 py-3 rounded-full bg-[#152B23] hover:bg-[#84CDA7] text-[#F8F7E6] hover:text-[#152B23] font-heading font-bold text-xs sm:text-sm transition-colors"
          >
            <span>Book Counselling</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Simple, Spacious Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                className="rounded-3xl bg-[#FFFDF7] border border-[#C8A065]/35 p-7 sm:p-8 flex flex-col justify-between gap-8 transition-colors hover:border-[#152B23]/40"
              >
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-2xl bg-[#152B23] text-[#84CDA7] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="font-heading text-xs font-extrabold tracking-widest uppercase px-3 py-1 rounded-full bg-[#EDD2A2]/50 text-[#152B23]">
                    {pillar.number}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-heading text-xl font-extrabold text-[#152B23] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#152B23]/80 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}