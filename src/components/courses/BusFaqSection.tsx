"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";

export interface BusFaqItem {
  question: string;
  answer: string;
}

export interface BusFaqSectionProps {
  title?: string;
  brief?: string;
  items?: BusFaqItem[];
  ctaLabel?: string;
  ctaHref?: string;
}

// TODO: confirm format, eligibility and certificate answers before publishing
const DEFAULT_FAQS: BusFaqItem[] = [
  {
    question: "How long is the course?",
    answer: "The course runs for 24 weeks, divided into five modules.",
  },
  {
    question: "What will I study?",
    answer:
      "Operations and office administration, leadership and team management, market strategy and growth, analytics and MIS reporting, and a live business simulation capstone.",
  },
  {
    question: "Who can join?",
    answer: "Anyone who has passed 12th standard or above can apply.",
  },
  {
    question: "How are the classes conducted?",
    answer:
      "Classroom sessions are combined with practical work such as SOPs, trackers, roleplay and management reports.",
  },
  {
    question: "Will I get a certificate?",
    answer: "Yes. You receive a certificate when you complete the course.",
  },
  {
    question: "Which roles can I apply for afterwards?",
    answer:
      "The course prepares you for roles such as Operations Coordinator, Office & Admin Executive, HR & People Operations Associate, Front-Office Lead, Project & MIS Coordinator and Branch Operations Supervisor.",
  },
  {
    question: "Where is the campus?",
    answer: "JSS Building, CH Baypass Junction, Manjeri, Malappuram, 676121.",
  },
  {
    question: "What are the fees and the next batch date?",
    answer: "Send us an enquiry and our team will share the current fee and batch details.",
  },
];

export function BusFaqSection({
  title = "Frequently Asked Questions",
  brief = "Quick answers about the Business Management course.",
  items = DEFAULT_FAQS,
  ctaLabel = "Ask Us a Question",
  ctaHref = "/contact",
}: BusFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <MotionConfig reducedMotion="user">
      <section
        data-navbar-theme="dark"
        aria-labelledby="bus-faq-heading"
        className="w-full bg-gradient-to-b from-[#12291F] to-[#071A10] px-4 py-16 text-[#F8F7E6] sm:px-8 lg:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <header className="self-start lg:sticky lg:top-28">
            <h2 id="bus-faq-heading" className="font-heading text-3xl font-black tracking-tight sm:text-5xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F8F7E6]/75">{brief}</p>
            <Link
              href={ctaHref}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#84CDA7] px-6 py-3 text-sm font-bold text-[#071A10] transition-colors hover:bg-[#EDD2A2]"
            >
              {ctaLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </header>

          <ul className="space-y-3">
            {items.map((item, i) => {
              const open = openIndex === i;
              return (
                <li
                  key={item.question}
                  className={`rounded-2xl transition-colors ${open ? "bg-[#F8F7E6] text-[#152B23]" : "bg-white/5"}`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`bus-faq-q-${i}`}
                      aria-expanded={open}
                      aria-controls={`bus-faq-a-${i}`}
                      onClick={() => setOpenIndex(open ? null : i)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl p-5 text-left font-bold focus-visible:outline-2 focus-visible:outline-[#84CDA7]"
                    >
                      {item.question}
                      <Plus
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={`bus-faq-a-${i}`}
                        role="region"
                        aria-labelledby={`bus-faq-q-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-[#152B23]/80">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}

export default BusFaqSection;