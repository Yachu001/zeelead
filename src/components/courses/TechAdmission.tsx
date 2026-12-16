"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  PhoneCall,
  Rocket,
  Sparkles,
} from "lucide-react";

export interface AdmissionStepItem {
  num: string;
  pillTitle: string;
  pillSubtitle: string;
  title: string;
  description: string;
  tip: string;
  accentClass: string;
}

const DEFAULT_ADMISSION_STEPS: AdmissionStepItem[] = [
  {
    num: "1",
    pillTitle: "Enquire",
    pillSubtitle: "Request Offline Info",
    title: "Submit Your Enquiry",
    description:
      "Reach out via our enquiry desk or WhatsApp to express interest in the upcoming offline Mobile & Laptop Service Technician batch.",
    tip: "Keep your preferred contact number active so our admissions advisor can reach you quickly.",
    accentClass: "from-[#F8F7E6] to-[#FFFDF7]",
  },
  {
    num: "2",
    pillTitle: "Counselling",
    pillSubtitle: "Check Eligibility",
    title: "Attend Counselling Session",
    description:
      "Speak with our team to verify 10th / +2 (any stream) eligibility, offline lab timings, required documents, and fee options.",
    tip: "Bring any questions about the 100% offline lab format, tools, or batch schedule.",
    accentClass: "from-[#E4F7EE] to-[#F8F7E6]",
  },
  {
    num: "3",
    pillTitle: "Register",
    pillSubtitle: "Confirm Campus Seat",
    title: "Complete Registration",
    description:
      "Submit your basic qualification details, ID proof, and registration formalities to lock in your seat for the offline intake.",
    tip: "Confirming early helps reserve your bench spot before batch seats fill up.",
    accentClass: "from-[#FAF1DC] to-[#F8F7E6]",
  },
  {
    num: "4",
    pillTitle: "Start Lab",
    pillSubtitle: "Begin Offline Training",
    title: "Step Into the Offline Lab",
    description:
      "Join onboarding at our Manjeri campus and start hands-on practical training with tools, schematics, and mentor guidance.",
    tip: "Arrive ready for Day 1 bench orientation and foundational tool safety.",
    accentClass: "from-[#E8F2FF] to-[#F8F7E6]",
  },
];

interface TechAdmissionProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  steps?: AdmissionStepItem[];
  ctaLabel?: string;
  ctaHref?: string;
}

export function TechAdmission({
  eyebrow = "ADMISSIONS • 100% FULL OFFLINE",
  heading = "How to Get Enrolled",
  subheading = "Four clear steps from your first enquiry to hands-on bench training at our Manjeri campus.",
  steps = DEFAULT_ADMISSION_STEPS,
  ctaLabel = "Book Free Counselling",
  ctaHref = "/contact",
}: TechAdmissionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeStep = steps[selectedIndex] ?? steps[0];

  return (
    <section
      id="tech-admission"
      data-navbar-theme="dark"
      aria-labelledby="tech-admission-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#071A10] via-[#152B23] to-[#0D5C2F] text-[#F8F7E6] py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-10 border-y border-[#C8A065]/35"
    >
      {/* Ambient Dark Forest & Brand Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#84CDA7]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/5 h-80 w-80 rounded-full bg-[#EDD2A2]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl space-y-10">
        {/* Centered Header on Dark Background */}
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#84CDA7]/35 bg-[#071A10]/70 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#84CDA7]">
            <Sparkles className="h-3.5 w-3.5 text-[#EDD2A2]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </span>

          <h2
            id="tech-admission-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#F8F7E6] leading-[1.08]"
          >
            {heading}
          </h2>

          <p className="text-sm sm:text-base text-[#F8F7E6]/80 leading-relaxed">
            {subheading}
          </p>
        </div>

        {/* Light-Themed Multi-Segment Step Pill Bar */}
        <div className="mx-auto w-full max-w-5xl rounded-full border-2 border-[#C8A065]/55 bg-[#F8F7E6] p-1.5 sm:p-2 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
          <div
            role="tablist"
            aria-label="Admission steps"
            className="flex sm:grid sm:grid-cols-4 items-center justify-between gap-1 sm:gap-1.5"
          >
            {steps.map((step, idx) => {
              const isSelected = idx === selectedIndex;
              const isCompleted = idx < selectedIndex;

              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndex(idx)}
                  className={`group flex items-center rounded-full transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "flex-1 sm:flex-none justify-center sm:justify-start gap-2 px-3 sm:px-3.5 py-2 sm:py-2.5 bg-[#152B23] text-[#F8F7E6] shadow-md text-left"
                      : "shrink-0 sm:shrink justify-center sm:justify-start sm:gap-2.5 px-2.5 sm:px-3.5 py-2 sm:py-2.5 bg-[#FFFDF7] text-[#152B23] hover:bg-[#EDD2A2]/45 border border-[#C8A065]/30 text-center sm:text-left"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-extrabold transition-colors ${
                      isSelected
                        ? "bg-[#84CDA7] text-[#071A10]"
                        : isCompleted
                        ? "bg-[#0D5C2F] text-[#F8F7E6]"
                        : "bg-[#152B23] text-[#F8F7E6]"
                    }`}
                  >
                    {isCompleted && !isSelected ? (
                      <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    ) : (
                      step.num
                    )}
                  </span>

                  {/* Mobile: Show title ONLY for active step; Desktop (sm+): Always show title & subtitle */}
                  <div className={`min-w-0 ${isSelected ? "block" : "hidden sm:block"}`}>
                    <p
                      className={`font-heading text-xs sm:text-sm font-extrabold whitespace-nowrap sm:truncate ${
                        isSelected ? "text-[#F8F7E6]" : "text-[#152B23]"
                      }`}
                    >
                      {step.pillTitle}
                    </p>
                    <p
                      className={`hidden sm:block text-[10px] truncate ${
                        isSelected ? "text-[#84CDA7]" : "text-[#152B23]/65"
                      }`}
                    >
                      {step.pillSubtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Light-Themed Active Step Card */}
        <div className="mx-auto max-w-4xl space-y-4">
          <div
            className={`rounded-3xl border border-[#C8A065]/50 bg-gradient-to-br ${activeStep.accentClass} text-[#152B23] p-6 sm:p-8 shadow-[0_22px_55px_rgba(0,0,0,0.4)]`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C8A065]/30 pb-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#152B23] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#84CDA7]">
                <ClipboardCheck className="h-3.5 w-3.5 text-[#EDD2A2]" aria-hidden="true" />
                <span>
                  Step 0{activeStep.num} • {activeStep.pillTitle}
                </span>
              </div>

              <span className="text-xs font-bold uppercase tracking-wider text-[#A54C2E]">
                Step {activeStep.num} of {steps.length}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8 space-y-2.5">
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#152B23]">
                  {activeStep.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#152B23]/80">
                  {activeStep.description}
                </p>
              </div>

              <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-stretch justify-end gap-2.5">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] px-5 py-3 text-xs sm:text-sm font-heading font-extrabold text-[#F8F7E6] shadow-md transition-colors"
                >
                  <PhoneCall className="h-4 w-4 text-[#84CDA7]" aria-hidden="true" />
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 text-[#EDD2A2]" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev + 1) % steps.length)
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#152B23]/25 bg-[#FFFDF7] hover:bg-[#EDD2A2]/45 px-4 py-2.5 text-xs font-heading font-bold text-[#152B23] transition-colors cursor-pointer"
                >
                  <Rocket className="h-3.5 w-3.5 text-[#0D5C2F]" aria-hidden="true" />
                  <span>Next Step</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}