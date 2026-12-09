"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CalendarCheck,
  Clock,
  GraduationCap,
  Wrench,
} from "lucide-react";

export interface CourseMarqueeCard {
  id: string;
  label: string;
  value: string;
  detail: string;
  icon: "duration" | "mode" | "eligibility" | "recognition" | "lab";
}

const DEFAULT_MARQUEE_CARDS: CourseMarqueeCard[] = [
  {
    id: "duration",
    label: "DURATION",
    value: "6 MONTHS",
    detail: "Structured weekly lab & theory sprints at Manjeri campus",
    icon: "duration",
  },
  {
    id: "mode",
    label: "MODE",
    value: "100% OFFLINE",
    detail: "Full on-campus bench training with direct mentor supervision",
    icon: "mode",
  },
  {
    id: "eligibility",
    label: "ELIGIBILITY",
    value: "10TH / PLUS TWO",
    detail: "Any stream or higher • Age 17+ • No prior experience needed",
    icon: "eligibility",
  },
  {
    id: "lab",
    label: "PRACTICAL LAB",
    value: "HANDS-ON BENCH",
    detail: "Multimeters, DC power supplies, rework stations & schematics",
    icon: "lab",
  },
  {
    id: "recognition",
    label: "CERTIFICATION",
    value: "ZEELEAD CERTIFIED",
    detail: "Course completion certificate & practical lab skill record",
    icon: "recognition",
  },
];

interface CourseOverviewMarqueeSectionProps {
  cards?: CourseMarqueeCard[];
  eyebrow?: string;
  heading?: string;
  paragraphs?: string[];
  ctaLabel?: string;
  ctaHref?: string;
  personImageSrc?: string;
  personImageAlt?: string;
}

function renderCardIcon(type: CourseMarqueeCard["icon"]) {
  switch (type) {
    case "duration":
      return <Clock className="h-5 w-5" aria-hidden="true" />;
    case "mode":
      return <Building2 className="h-5 w-5" aria-hidden="true" />;
    case "eligibility":
      return <GraduationCap className="h-5 w-5" aria-hidden="true" />;
    case "lab":
      return <Wrench className="h-5 w-5" aria-hidden="true" />;
    case "recognition":
      return <Award className="h-5 w-5" aria-hidden="true" />;
  }
}

export function CourseOverviewMarqueeSection({
  cards = DEFAULT_MARQUEE_CARDS,
  eyebrow = "OUR PROGRAMME",
  heading = "WHAT IS OUR COURSE?",
  paragraphs = [
    "Mobile & Laptop Service Technician is Zeelead’s flagship practical hardware programme designed to prepare learners for real diagnostic and repair benches from day one rather than relying only on passive classroom notes.",
    "Conducted strictly as a full offline course at our Manjeri campus, every module pairs circuit fundamentals and schematic reading with hands-on smartphone servicing, OS recovery, laptop hardware care, and micro-soldering.",
    "By the time you complete the programme, you will have tested real components, followed structured workshop SOPs, and built the technical confidence needed for service centers or your own repair setup.",
  ],
  ctaLabel = "Book Free Counselling",
  ctaHref = "/contact",
  personImageSrc = "/images/hero-person.png",
  personImageAlt = "Zeelead student portrait",
}: CourseOverviewMarqueeSectionProps) {
  return (
    <section
      id="course-overview"
      data-navbar-theme="light"
      aria-labelledby="what-is-our-course-heading"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#F5F3E8] via-[#F8F7E6] to-[#F8F7E6] pt-10 pb-16 sm:pt-14 sm:pb-24 text-[#152B23]"
    >
      <style jsx>{`
        @keyframes courseCardsRunner {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-course-runner {
          display: flex;
          width: max-content;
          animation: courseCardsRunner 34s linear infinite;
        }
        .runner-viewport:hover .animate-course-runner,
        .runner-viewport:focus-within .animate-course-runner {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-course-runner {
            animation: none;
          }
        }
      `}</style>

      

      {/* 2. BELOW: "WHAT IS OUR COURSE?" + BOOK FREE COUNSELLING + RIGHT CUTOUT VISUAL */}
      <div className="mx-auto mt-10 sm:mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          {/* Left Content Column */}
          <div className="space-y-5 lg:col-span-7">
            <p className="font-heading text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] text-[#C8A065]">
              {eyebrow}
            </p>

            <h2
              id="what-is-our-course-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#152B23] leading-[1.08]"
            >
              {heading}
            </h2>

            <div className="space-y-4 pt-1 text-sm sm:text-[15px] leading-relaxed text-[#152B23]/85 max-w-2xl">
              {paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="pt-3">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] px-7 py-4 text-sm font-heading font-extrabold text-[#F8F7E6] shadow-[0_12px_28px_rgba(21,43,35,0.22)] transition-all hover:-translate-y-0.5"
              >
                <CalendarCheck className="h-4 w-4 text-[#84CDA7]" aria-hidden="true" />
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4 text-[#EDD2A2]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Geometric Split Shape + Student Portrait (Matching Reference Composition) */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] pt-6">
              {/* Two-Tone Angled Backdrop Shape (Timber Green + Straw/Twine) */}
              <div
                aria-hidden="true"
                style={{
                  clipPath: "polygon(0 18%, 52% 0, 100% 18%, 100% 100%, 0 100%)",
                }}
                className="absolute inset-x-3 bottom-0 h-[82%] rounded-b-3xl bg-gradient-to-r from-[#152B23] via-[#0D5C2F] to-[#C8A065] shadow-xl"
              />

              {/* Foreground Cutout Portrait */}
              <img
                src={personImageSrc}
                alt={personImageAlt}
                className="relative z-10 mx-auto h-[320px] sm:h-[370px] w-auto object-contain object-bottom select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}