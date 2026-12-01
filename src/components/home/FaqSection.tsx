"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, HelpCircle, MessageSquareText } from "lucide-react";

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
  const [selectedId, setSelectedId] = useState<string>(faqs[0]?.id ?? "");

  if (!faqs || faqs.length === 0) return null;

  const selectedFaq = faqs.find((item) => item.id === selectedId) ?? faqs[0];
  const selectedIndex = faqs.findIndex((item) => item.id === selectedFaq.id);

  return (
    <section
      id="faq"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-[8%] lg:px-[12%] bg-[#071A10] text-[#F8F7E6]"
    >
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#84CDA7]">
              <HelpCircle className="w-3.5 h-3.5 text-[#82f525]" />
              <span>Answers &amp; Guidance</span>
            </div>

            <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-white">
              {headingPrefix}{" "}
              <span className="inline-block bg-[#82f525] text-[#071A10] px-3.5 py-0.5 rounded-xl -rotate-1">
                {headingHighlight}
              </span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 self-start sm:self-auto px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-[#82f525] border border-white/15 hover:border-[#82f525] text-white hover:text-[#071A10] font-heading font-bold text-xs sm:text-sm transition-colors"
          >
            <span>Still Have Questions?</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* MAIN SPLIT: Left Title + Answer Text Area | Right Questions List */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT SIDE (6 cols): Title + Answer Display Text Area */}
          <div className="lg:col-span-6 rounded-3xl bg-[#0B1C14] border border-white/12 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-2xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#82f525]/15 text-[#82f525] border border-[#82f525]/30">
                  <MessageSquareText className="w-3.5 h-3.5" />
                  <span>{selectedFaq.tag || "Answer"}</span>
                </span>

                <span className="font-heading text-xs font-bold text-[#84CDA7]">
                  0{selectedIndex + 1} / 0{faqs.length}
                </span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl lg:text-[26px] font-extrabold text-white leading-snug">
                {selectedFaq.question}
              </h3>

              {/* Answer Text Area Box */}
              <div
                role="region"
                aria-live="polite"
                aria-label="Selected question answer"
                className="w-full min-h-[190px] sm:min-h-[220px] rounded-2xl bg-[#152B23] border border-white/12 p-5 sm:p-6 text-sm sm:text-base text-[#F8F7E6]/90 leading-relaxed"
              >
                {selectedFaq.answer}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
              <span className="text-xs text-[#F8F7E6]/65">
                Select any question on the right to view its answer.
              </span>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#82f525] hover:underline"
              >
                <span>Book Counselling</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE (6 cols): Questions List */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            {faqs.map((item, idx) => {
              const isSelected = item.id === selectedFaq.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className={`w-full text-left rounded-2xl px-5 py-4 border transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? "bg-[#152B23] border-[#82f525] text-white shadow-lg"
                      : "bg-[#0B1C14]/80 hover:bg-[#10271C] border-white/10 hover:border-white/25 text-[#F8F7E6]/85"
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      className={`font-heading text-xs font-extrabold pt-0.5 shrink-0 ${
                        isSelected ? "text-[#82f525]" : "text-[#84CDA7]"
                      }`}
                    >
                      0{idx + 1}
                    </span>

                    <span
                      className={`font-heading text-sm sm:text-base font-bold leading-snug ${
                        isSelected ? "text-white" : "text-[#F8F7E6]/90"
                      }`}
                    >
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-[#82f525] text-[#071A10]"
                        : "bg-white/[0.06] text-white/75"
                    }`}
                  >
                    <ChevronRight
                      className={`w-4 h-4 transition-transform ${
                        isSelected ? "rotate-90" : ""
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}