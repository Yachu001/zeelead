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
      className="w-full py-14 sm:py-18 lg:py-20 px-4 sm:px-[8%] lg:px-[12%] bg-white text-[#071A10]"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#071A10]/10 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D5C2F]">
              <Layers className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>The Zeelead Advantage</span>
            </div>

            <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#071A10]">
              Why Choose{" "}
              <span className="inline-block bg-[#82f525] rounded-tl-3xl rounded-br-3xl text-[#071A10] px-4 py-0.5 -rotate-1">
                Us
              </span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full gap-1.5 self-start sm:self-auto px-5 py-2.5 bg-[#071A10] hover:bg-[#82f525] text-white hover:text-[#071A10] font-heading font-bold text-xs sm:text-sm transition-colors"
          >
            <span>Book Counselling</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5">
          {/* Bento Card 1 (Wide Feature Card - 7 cols) */}
          <div className="md:col-span-2 lg:col-span-7 rounded-3xl bg-[#071A10] text-white border border-white/10 p-6 sm:p-8 flex flex-col justify-between min-h-[260px] relative overflow-hidden group">
            <div
              aria-hidden="true"
              className="pointer-events-none -right-12 -top-12 w-44 h-44 rounded-full bg-[#82f525]/15 blur-3xl absolute"
            />

            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#82f525]/15 text-[#82f525] border border-[#82f525]/30">
                <Wrench className="w-3.5 h-3.5" />
                <span>01 • Practical Labs</span>
              </span>
              <span className="text-xs font-semibold text-[#84CDA7]">
                Lab-First Model
              </span>
            </div>

            <div className="space-y-2.5 mt-8 max-w-xl">
              <h3 className="font-heading text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-snug">
                Built Like a Modern Workplace, Not a Lecture Hall
              </h3>
              <p className="text-xs sm:text-sm text-[#F8F7E6]/80 leading-relaxed">
                Every concept is applied immediately in structured lab
                sessions—whether diagnosing hardware on real benches, handling
                accounting workflows, or running daily business operations.
              </p>
            </div>
          </div>

          {/* Bento Card 2 (Lime Accent Highlight Card - 5 cols) */}
          <div className="lg:col-span-5 rounded-3xl bg-[#82f525] text-[#071A10] border border-[#071A10]/15 p-6 sm:p-8 flex flex-col justify-between min-h-[260px]">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#071A10] text-[#82f525]">
                <UserCheck className="w-3.5 h-3.5" />
                <span>02 • Mentorship</span>
              </span>
              <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#071A10]/70">
                Small Cohorts
              </span>
            </div>

            <div className="space-y-2.5 mt-8">
              <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#071A10] leading-snug">
                1-on-1 Mentor Reviews
              </h3>
              <p className="text-xs sm:text-sm font-medium text-[#071A10]/85 leading-relaxed">
                Dedicated weekly feedback sessions with experienced
                practitioners to resolve doubts early and sharpen practical
                execution.
              </p>
            </div>
          </div>

          {/* Bento Card 3 (4 cols) */}
          <div className="lg:col-span-4 rounded-3xl bg-[#152B23] text-white border border-white/10 p-6 flex flex-col justify-between min-h-[220px]">
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-2xl bg-white/[0.08] border border-white/10 flex items-center justify-center text-[#82f525]">
                <FolderKanban className="w-5 h-5" />
              </span>
              <span className="font-heading text-xs font-bold text-[#84CDA7]">
                03
              </span>
            </div>

            <div className="space-y-1.5 mt-6">
              <h3 className="font-heading text-lg font-extrabold text-white leading-snug">
                Live Capstone Projects
              </h3>
              <p className="text-xs sm:text-sm text-[#F8F7E6]/80 leading-relaxed">
                Build real, verifiable project deliverables that demonstrate
                what you can actually do to future employers.
              </p>
            </div>
          </div>

          {/* Bento Card 4 (Warm Cream Contrast Card - 4 cols) */}
          <div className="lg:col-span-4 rounded-3xl bg-[#F8F7E6] text-[#071A10] border border-[#071A10]/15 p-6 flex flex-col justify-between min-h-[220px]">
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-2xl bg-[#071A10] flex items-center justify-center text-[#82f525]">
                <Target className="w-5 h-5" />
              </span>
              <span className="font-heading text-xs font-extrabold text-[#0D5C2F]">
                04
              </span>
            </div>

            <div className="space-y-1.5 mt-6">
              <h3 className="font-heading text-lg font-extrabold text-[#071A10] leading-snug">
                Mock Interviews & Soft Skills
              </h3>
              <p className="text-xs sm:text-sm text-[#071A10]/80 leading-relaxed">
                Practical skill assessments, workplace communication drills, and
                confidence-building mock panels.
              </p>
            </div>
          </div>

          {/* Bento Card 5 (4 cols) */}
          <div className="md:col-span-2 lg:col-span-4 rounded-3xl bg-[#0D1F16] text-white border border-white/10 p-6 flex flex-col justify-between min-h-[220px]">
            <div className="flex items-center justify-between gap-2">
              <span className="w-10 h-10 rounded-2xl bg-[#82f525]/15 border border-[#82f525]/30 flex items-center justify-center text-[#82f525]">
                <Briefcase className="w-5 h-5" />
              </span>
              <span className="font-heading text-xs font-bold text-[#84CDA7]">
                05
              </span>
            </div>

            <div className="space-y-1.5 mt-6">
              <h3 className="font-heading text-lg font-extrabold text-white leading-snug">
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