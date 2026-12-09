"use client";

import Link from "next/link";
import { ArrowUpRight, Compass, Cpu, Laptop, Wrench } from "lucide-react";

export interface QuadCardItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  meta: string;
  href: string;
}

const DEFAULT_QUAD_CARDS: [QuadCardItem, QuadCardItem, QuadCardItem] = [
  {
    id: "card-one",
    badge: "01 • Core Lab",
    title: "Mobile Board & Display Care",
    description:
      "Hands-on practice opening phones safely, replacing screens and batteries, and tracing charging or power faults.",
    meta: "100% Offline Bench",
    href: "#syllabus",
  },
  {
    id: "card-two",
    badge: "02 • Hardware Lab",
    title: "Laptop Diagnostics & Rework",
    description:
      "Troubleshoot power rails, cooling systems, keyboards, and motherboard faults using real diagnostic tools.",
    meta: "Guided Practice",
    href: "#syllabus",
  },
  {
    id: "card-three",
    badge: "03 • Career Path",
    title: "Service Center & Freelance Ready",
    description:
      "Build practical fault-finding speed and service habits suited for repair shops, technicians, or self-run benches.",
    meta: "Manjeri, Kerala",
    href: "/contact",
  },
];

interface QuadShowcaseSectionProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  cards?: [QuadCardItem, QuadCardItem, QuadCardItem];
}

export function QuadShowcaseSection({
  eyebrow = "COURSE PATHWAY • ZEELEAD MANJERI",
  title = "Built Around Real Bench Work",
  subtitle = "Four structured pieces connecting your training focus with practical mobile and laptop servicing.",
  cards = DEFAULT_QUAD_CARDS,
}: QuadShowcaseSectionProps) {
  const [cardOne, cardTwo, cardThree] = cards;

  return (
    <section
      id="quad-pathway"
      data-navbar-theme="light"
      aria-labelledby="quad-pathway-heading"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-gradient-to-b from-[#F5F3E8] via-[#F8F7E6] to-[#F5F3E8] text-[#152B23]"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
        {/* TOP-LEFT: TITLE PIECE */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#C8A065]/40 bg-[#FFFDF7] p-6 sm:p-8 lg:p-10 shadow-sm min-h-[260px]">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#C8A065]/45 bg-[#F8F7E6] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#A54C2E]">
            <Compass className="h-3.5 w-3.5 text-[#0D5C2F]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </span>

          <div className="my-auto py-4 space-y-3">
            <h2
              id="quad-pathway-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#152B23] leading-[1.08]"
            >
              {title}
            </h2>
            <p className="text-sm sm:text-base text-[#152B23]/80 leading-relaxed max-w-md">
              {subtitle}
            </p>
          </div>

          <div className="h-1 w-14 rounded-full bg-[#0D5C2F]" />
        </div>

        {/* TOP-RIGHT: ITEM CARD ONE */}
        <article className="flex flex-col justify-between rounded-3xl border-2 border-[#152B23] bg-[#152B23] text-[#F8F7E6] p-6 sm:p-8 lg:p-10 shadow-md min-h-[260px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#84CDA7]">
              {cardOne.badge}
            </span>
            <Cpu className="h-5 w-5 text-[#EDD2A2]" aria-hidden="true" />
          </div>

          <div className="my-auto py-4 space-y-2">
            <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#F8F7E6] leading-snug">
              {cardOne.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#F8F7E6]/80 leading-relaxed">
              {cardOne.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-white/15 text-xs">
            <span className="font-bold text-[#EDD2A2]">{cardOne.meta}</span>
            <Link
              href={cardOne.href}
              className="inline-flex items-center gap-1 font-extrabold text-[#84CDA7] hover:underline"
            >
              <span>Explore</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* BOTTOM-LEFT: ITEM CARD TWO */}
        <article className="flex flex-col justify-between rounded-3xl border border-[#152B23]/20 bg-[#84CDA7] text-[#071A10] p-6 sm:p-8 lg:p-10 shadow-sm min-h-[260px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#071A10]/80">
              {cardTwo.badge}
            </span>
            <Laptop className="h-5 w-5 text-[#071A10]" aria-hidden="true" />
          </div>

          <div className="my-auto py-4 space-y-2">
            <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#071A10] leading-snug">
              {cardTwo.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#071A10]/85 leading-relaxed">
              {cardTwo.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#071A10]/15 text-xs">
            <span className="font-bold text-[#071A10]">{cardTwo.meta}</span>
            <Link
              href={cardTwo.href}
              className="inline-flex items-center gap-1 font-extrabold text-[#071A10] hover:underline"
            >
              <span>Explore</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* BOTTOM-RIGHT: ITEM CARD THREE */}
        <article className="flex flex-col justify-between rounded-3xl border border-[#C8A065]/50 bg-[#EDD2A2] text-[#152B23] p-6 sm:p-8 lg:p-10 shadow-sm min-h-[260px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#A54C2E]">
              {cardThree.badge}
            </span>
            <Wrench className="h-5 w-5 text-[#152B23]" aria-hidden="true" />
          </div>

          <div className="my-auto py-4 space-y-2">
            <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#152B23] leading-snug">
              {cardThree.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#152B23]/85 leading-relaxed">
              {cardThree.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#152B23]/15 text-xs">
            <span className="font-bold text-[#152B23]">{cardThree.meta}</span>
            <Link
              href={cardThree.href}
              className="inline-flex items-center gap-1 font-extrabold text-[#0D5C2F] hover:underline"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}