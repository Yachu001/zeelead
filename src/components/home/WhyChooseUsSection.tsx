"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Wrench,
  UserCheck,
  FolderKanban,
  Target,
  Briefcase,
  Layers,
} from "lucide-react";

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="w-full py-14 sm:py-18 lg:py-20 px-4 sm:px-[8%] lg:px-[12%] bg-[#F8F7E6] text-[#152B23]"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#C8A065]/35 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A54C2E]">
              <Layers className="w-3.5 h-3.5 text-[#152B23]" />
              <span>The Zeelead Advantage</span>
            </div>

            <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#152B23]">
              Why Choose{" "}
              <span className="inline-block bg-[#84CDA7] rounded-tl-3xl rounded-br-3xl text-[#152B23] px-4 py-0.5 -rotate-1">
                Us
              </span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full gap-1.5 self-start sm:self-auto px-5 py-2.5 bg-[#152B23] hover:bg-[#84CDA7] text-[#F8F7E6] hover:text-[#152B23] font-heading font-bold text-xs sm:text-sm transition-colors"
          >
            <span>Book Counselling</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5">
          {/* Bento Card 1 (Wide Feature Card - 7 cols) */}
          <div className="md:col-span-2 lg:col-span-7 rounded-3xl bg-[#152B23] text-[#F8F7E6] border border-[#C8A065]/30 p-6 sm:p-8 flex flex-col justify-between min-h-[260px] relative overflow-hidden group">
            <div
              aria-hidden="true"
              className="pointer-events-none -right-12 -top-12 w-44 h-44 rounded-full bg-[#84CDA7]/20 blur-3xl absolute"
            />

            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#84CDA7]/20 text-[#84CDA7] border border-[#84CDA7]/35">
                <Wrench className="w-3.5 h-3.5" />
                <span>01 • Practical Labs</span>
              </span>
              <span className="text-xs font-semibold text-[#EDD2A2]">
                Lab-First Model
              </span>
            </div>

            <div className="space-y-2.5 mt-8 max-w-xl">
              <h3 className="font-heading text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#F8F7E6] leading-snug">
                Built Like a Modern Workplace, Not a Lecture Hall
              </h3>
              <p className="text-xs sm:text-sm text-[#F8F7E6]/80 leading-relaxed">
                Every concept is applied immediately in structured lab
                sessions—whether diagnosing hardware on real benches, handling
                accounting workflows, or running daily business operations.
              </p>
            </div>
          </div>

          {/* Bento Card 2 (Vista Blue & Straw Highlight Card - 5 cols) */}
          <div className="lg:col-span-5 rounded-3xl bg-[#84CDA7] text-[#152B23] border border-[#152B23]/15 p-6 sm:p-8 flex flex-col justify-between min-h-[260px]">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#152B23] text-[#EDD2A2]">
                <UserCheck className="w-3.5 h-3.5 text-[#84CDA7]" />
                <span>02 • Mentorship</span>
              </span>
              <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#152B23]/75">
                Small Cohorts
              </span>
            </div>

            <div className="space-y-2.5 mt-8">
              <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#152B23] leading-snug">
                1-on-1 Mentor Reviews
              </h3>
              <p className="text-xs sm:text-sm font-medium text-[#152B23]/85 leading-relaxed">
                Dedicated weekly feedback sessions with experienced
                practitioners to resolve doubts early and sharpen practical
                execution.
              </p>
            </div>
          </div>

          {/* Bento Card 3 (4 cols) */}
          <div className="lg:col-span-4 rounded-3xl bg-[#152B23] text-[#F8F7E6] border border-[#C8A065]/30 p-6 flex flex-col justify-between min-h-[220px]">
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-2xl bg-[#F8F7E6]/10 border border-[#EDD2A2]/30 flex items-center justify-center text-[#84CDA7]">
                <FolderKanban className="w-5 h-5" />
              </span>
              <span className="font-heading text-xs font-bold text-[#EDD2A2]">
                03
              </span>
            </div>

            <div className="space-y-1.5 mt-6">
              <h3 className="font-heading text-lg font-extrabold text-[#F8F7E6] leading-snug">
                Live Capstone Projects
              </h3>
              <p className="text-xs sm:text-sm text-[#F8F7E6]/80 leading-relaxed">
                Build real, verifiable project deliverables that demonstrate
                what you can actually do to future employers.
              </p>
            </div>
          </div>

          {/* Bento Card 4 (Straw / Rum Swizzle Contrast Card - 4 cols) */}
          <div className="lg:col-span-4 rounded-3xl bg-[#EDD2A2]/45 text-[#152B23] border border-[#C8A065]/45 p-6 flex flex-col justify-between min-h-[220px]">
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-2xl bg-[#152B23] flex items-center justify-center text-[#84CDA7]">
                <Target className="w-5 h-5" />
              </span>
              <span className="font-heading text-xs font-extrabold text-[#A54C2E]">
                04
              </span>
            </div>

            <div className="space-y-1.5 mt-6">
              <h3 className="font-heading text-lg font-extrabold text-[#152B23] leading-snug">
                Mock Interviews &amp; Soft Skills
              </h3>
              <p className="text-xs sm:text-sm text-[#152B23]/80 leading-relaxed">
                Practical skill assessments, workplace communication drills, and
                confidence-building mock panels.
              </p>
            </div>
          </div>

          {/* Bento Card 5 (4 cols) */}
          <div className="md:col-span-2 lg:col-span-4 rounded-3xl bg-[#1D3A2F] text-[#F8F7E6] border border-[#84CDA7]/25 p-6 flex flex-col justify-between min-h-[220px]">
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-2xl bg-[#84CDA7]/15 border border-[#84CDA7]/35 flex items-center justify-center text-[#84CDA7]">
                <Briefcase className="w-5 h-5" />
              </span>
              <span className="font-heading text-xs font-bold text-[#EDD2A2]">
                05
              </span>
            </div>

            <div className="space-y-1.5 mt-6">
              <h3 className="font-heading text-lg font-extrabold text-[#F8F7E6] leading-snug">
                Dedicated Career Assistance
              </h3>
              <p className="text-xs sm:text-sm text-[#F8F7E6]/80 leading-relaxed">
                Resume structuring, portfolio presentation, and direct hiring
                guidance from classroom to career.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}