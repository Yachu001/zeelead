"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";

export interface TechFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TechFaqProps {
  eyebrow?: string;
  headingPrefix?: string;
  headingHighlight?: string;
  subheading?: string;
  guidanceEyebrow?: string;
  guidanceTitle?: string;
  guidanceCopy?: string;
  ctaLabel?: string;
  ctaHref?: string;
  faqs?: TechFaqItem[];
}

const DEFAULT_TECH_FAQS: TechFaqItem[] = [
  {
    id: "courses-overview",
    question:
      "What does the Mobile & Laptop Service Technician programme cover at the Manjeri campus?",
    answer:
      "Learners train hands-on in electronics fundamentals, schematic reading, smartphone hardware and software servicing, laptop diagnostics and thermals, and supervised chip-level rework at our Manjeri campus.",
  },
  {
    id: "prior-experience",
    question: "Do I need prior electronics or repair experience to join?",
    answer:
      "No prior hardware or circuit background is required. Sessions start from circuit basics, component identification, and bench safety before progressing into mobile and laptop troubleshooting.",
  },
  {
    id: "practical-training",
    question: "How does practical training work during classes?",
    answer:
      "Every module pairs mentor-guided explanations with direct bench work using multimeters, DC power supplies, schematics, and rework tools so learners build real fault-finding habits.",
  },
  {
    id: "guidance-support",
    question: "Will I get personal guidance and doubt support?",
    answer:
      "Yes. Mentors work closely with students during lab sessions to review diagnostics, clarify doubts early, and build steady repair and workshop discipline.",
  },
  {
    id: "batch-counselling",
    question:
      "How can I check batch schedules, eligibility, or book counselling?",
    answer:
      "Click Book Counselling to connect with our admissions team for upcoming batch dates, eligibility details, and guidance on choosing the right training path.",
  },
];

export function TechFaq({
  eyebrow = "ANSWERS & GUIDANCE",
  headingPrefix = "Frequently Asked",
  headingHighlight = "Questions",
  subheading = "Clear answers about our practical hardware modules, lab sessions, mentorship, and admissions process at the Manjeri campus.",
  guidanceEyebrow = "PERSONAL GUIDANCE",
  guidanceTitle = "Need help choosing the right track?",
  guidanceCopy = "Speak directly with our academic counsellors to review batch timings, course fit, and campus visits.",
  ctaLabel = "Book Counselling",
  ctaHref = "/contact",
  faqs = DEFAULT_TECH_FAQS,
}: TechFaqProps) {
  const [openId, setOpenId] = useState<string>("");

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="tech-faq"
      data-navbar-theme="dark"
      aria-labelledby="tech-faq-heading"
      className="w-full py-20 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-14 bg-[#071A10] text-[#F8F7E6] border-t border-[#C8A065]/25"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* LEFT COLUMN: Title, Intro & Dark Guidance Card */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="space-y-3">
            <p className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-[#EDD2A2]">
              {eyebrow}
            </p>

            <h2
              id="tech-faq-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-[1.08] text-[#F8F7E6]"
            >
              {headingPrefix}{" "}
              <span className="inline-block bg-[#84CDA7] text-[#071A10] px-3.5 py-0.5 rounded-xl -rotate-1">
                {headingHighlight}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#F8F7E6]/75 leading-relaxed pt-1">
              {subheading}
            </p>
          </div>

          {/* Left Guidance Callout Card */}
          <div className="rounded-3xl bg-[#152B23] border border-[#C8A065]/35 p-6 sm:p-7 space-y-4 shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
            <div className="space-y-1.5">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#EDD2A2]">
                {guidanceEyebrow}
              </p>
              <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#F8F7E6] leading-snug">
                {guidanceTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#F8F7E6]/75 leading-relaxed">
                {guidanceCopy}
              </p>
            </div>

            <div className="pt-1">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#84CDA7] hover:bg-[#EDD2A2] px-5 py-3 text-xs sm:text-sm font-heading font-extrabold text-[#071A10] transition-colors"
              >
                <span>{ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Numbered Questions List with + / - Expanders */}
        <div className="lg:col-span-7 divide-y divide-[#C8A065]/25 border-y border-[#C8A065]/25">
          {faqs.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `tech-faq-panel-${item.id}`;
            const triggerId = `tech-faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                className={`transition-colors duration-200 ${
                  isOpen
                    ? "bg-[#152B23] rounded-2xl my-2 px-5 sm:px-6 border border-[#84CDA7]/40"
                    : "px-2 sm:px-3 hover:bg-[#0F1F19]/65"
                }`}
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-5 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                      <span
                        className={`font-mono text-xs font-extrabold tracking-wider shrink-0 transition-colors ${
                          isOpen ? "text-[#84CDA7]" : "text-[#EDD2A2]"
                        }`}
                      >
                        0{idx + 1}
                      </span>

                      <span className="font-heading text-base sm:text-lg lg:text-[19px] font-extrabold text-[#F8F7E6] leading-snug group-hover:text-[#84CDA7] transition-colors">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`h-9 w-9 rounded-full shrink-0 flex items-center justify-center border transition-all duration-200 ${
                        isOpen
                          ? "bg-[#84CDA7] border-[#84CDA7] text-[#071A10]"
                          : "bg-[#152B23] border-[#C8A065]/40 text-[#F8F7E6] group-hover:border-[#84CDA7] group-hover:text-[#84CDA7]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pl-8 sm:pl-10 pr-2 text-xs sm:text-sm text-[#F8F7E6]/80 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TechFaq;