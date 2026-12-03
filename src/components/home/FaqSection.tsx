"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  tag?: string;
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    id: "courses-overview",
    tag: "Courses",
    question: "What courses does Zeelead offer at the Manjeri campus?",
    answer:
      "We focus on practical, campus-led programmes across three core tracks: Mobile & Laptop Service Technician (Tech), Finance & Accounting (Finance), and Management & Administration (Management). Each track emphasizes hands-on lab work, real tools, and structured mentor guidance.",
  },
  {
    id: "eligibility",
    tag: "Eligibility",
    question: "Do I need prior technical or finance experience to join?",
    answer:
      "No prior advanced experience is required to get started. Our programmes begin with clear fundamentals and practical lab exercises so beginners and career switchers can build confidence step by step.",
  },
  {
    id: "learning-mode",
    tag: "Campus & Labs",
    question: "How does practical training work during classes?",
    answer:
      "Sessions combine guided explanations with direct lab practice, real-world exercises, and regular mentor check-ins. Instead of relying only on passive notes, learners practice workflows and troubleshoot real tasks.",
  },
  {
    id: "mentorship",
    tag: "Mentorship",
    question: "Will I get personal guidance and doubt support?",
    answer:
      "Yes. Our mentors and instructors work closely with learners to clarify doubts early, review practical work, and help build strong study and workplace habits throughout the programme.",
  },
  {
    id: "admissions-counselling",
    tag: "Admissions",
    question: "How can I check batch schedules, fees, or book counselling?",
    answer:
      "You can book a counselling session through our Contact page or reach out via WhatsApp for current batch timings, eligibility details, and guidance on choosing the right track for your goals.",
  },
];

interface FaqSectionProps {
  faqs?: FaqItem[];
  headingPrefix?: string;
  headingHighlight?: string;
}

export function FaqSection({
  faqs = DEFAULT_FAQS,
  headingPrefix = "Frequently Asked",
  headingHighlight = "Questions",
}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>("");

  if (!faqs || faqs.length === 0) return null;

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="faq"
      data-navbar-theme="light"
      className="w-full py-20 sm:py-24 lg:py-28 px-4 sm:px-[8%] lg:px-[12%] bg-[#F8F7E6] text-[#152B23] border-t border-[#C8A065]/35"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* LEFT COLUMN (5 cols): Editorial Header & Direct Counselling Prompt */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#A54C2E]">
              Answers &amp; Guidance
            </span>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-[#152B23]">
              {headingPrefix}{" "}
              <span className="inline-block bg-[#84CDA7] text-[#152B23] px-3 py-0.5 rounded-xl -rotate-1">
                {headingHighlight}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#152B23]/75 leading-relaxed pt-1">
              Clear answers about our practical programmes, lab sessions,
              mentorship, and admissions process at the Manjeri campus.
            </p>
          </div>

          <div className="rounded-3xl bg-[#152B23] text-[#F8F7E6] p-6 sm:p-7 space-y-4 border border-[#C8A065]/30">
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#EDD2A2]">
                Personal Guidance
              </p>
              <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#F8F7E6]">
                Need help choosing the right track?
              </h3>
              <p className="text-xs sm:text-sm text-[#F8F7E6]/80 leading-relaxed">
                Speak directly with our academic counsellors to review batch
                timings, course fit, and campus visits.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#152B23] font-heading font-bold text-xs sm:text-sm transition-colors"
            >
              <span>Book Counselling</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN (7 cols): Clean Classy Accordion List (All Initially Closed) */}
        <div className="lg:col-span-7 divide-y divide-[#C8A065]/35 border-y border-[#C8A065]/35">
          {faqs.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                className={`transition-colors duration-300 ${
                  isOpen
                    ? "bg-[#FFFDF7] rounded-2xl my-2 px-5 sm:px-6 border border-[#C8A065]/40 shadow-xs"
                    : "px-2 sm:px-3"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-5 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-heading text-xs font-extrabold tracking-wider shrink-0 transition-colors ${
                          isOpen ? "text-[#A54C2E]" : "text-[#C8A065]"
                        }`}
                      >
                        0{idx + 1}
                      </span>

                      <span className="font-heading text-base sm:text-lg lg:text-[19px] font-extrabold text-[#152B23] leading-snug group-hover:text-[#A54C2E] transition-colors">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center border transition-all duration-300 ${
                        isOpen
                          ? "bg-[#152B23] border-[#152B23] text-[#84CDA7]"
                          : "bg-transparent border-[#C8A065]/60 text-[#152B23] group-hover:border-[#152B23]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pl-8 sm:pl-9 pr-2 space-y-3">
                        {item.tag && (
                          <span className="inline-block text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#EDD2A2]/55 text-[#152B23]">
                            {item.tag}
                          </span>
                        )}
                        <p className="text-sm sm:text-[15px] text-[#152B23]/80 leading-relaxed">
                          {item.answer}
                        </p>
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