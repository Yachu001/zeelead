"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Minus, Plus } from "lucide-react";

export interface FinFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FinFaqSectionProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  faqs?: FinFaqItem[];
}

const DEFAULT_FIN_FAQS: FinFaqItem[] = [
  {
    id: "eligibility-background",
    question: "Do I need a commerce degree or prior accounting knowledge to join?",
    answer:
      "No prior accounting or software experience is required. Learners from Plus Two, B.Com, BBA, M.Com, or non-commerce backgrounds start from core double-entry accounting principles and build up to practical workflows.",
  },
  {
    id: "erp-tools-covered",
    question: "Which accounting and finance tools will I practice on?",
    answer:
      "You practice hands-on with Tally Prime, Zoho Books, Microsoft Excel (formulas, pivot tables, reconciliations, and MIS sheets), and practical GST/TDS return workflows.",
  },
  {
    id: "tax-compliance-practice",
    question: "How are GST, TDS, and financial statements covered?",
    answer:
      "Sessions focus on realistic invoices, purchase and sales registers, input tax credit checks, TDS entries, and preparing profit & loss statements and balance sheets.",
  },
  {
    id: "learning-format-campus",
    question: "How are classes and practical ledger reviews conducted?",
    answer:
      "Training takes place at our Manjeri campus through guided ledger practice, company book exercises, and mentor reviews on your sheets and entries.",
  },
  {
    id: "certifications-portfolio",
    question: "What certificates and records do I earn on completion?",
    answer:
      "You earn the Zeelead Completion Certificate along with practical records covering ledger & tax assessments, GST/TDS compliance logs, and a Financial MIS & Reporting Capstone.",
  },
  {
    id: "admissions-batch-details",
    question: "How can I check batch dates, timings, or book counselling?",
    answer:
      "Reach out through our contact page or visit the Manjeri campus to check upcoming batch schedules, fee details, and guidance for your career goals.",
  },
];

// Shared column template so the header, rows and answers line up like a ledger page.
const LEDGER_COLS = "grid grid-cols-[4.25rem_1fr_2.75rem] sm:grid-cols-[6rem_1fr_3.5rem]";

export function FinFaqSection({
  eyebrow = "FREQUENTLY ASKED QUESTIONS",
  heading = "Finance Course FAQs",
  subheading = "Quick answers on eligibility, accounting tools, tax practice, and admissions.",
  faqs = DEFAULT_FIN_FAQS,
}: FinFaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  if (!faqs || faqs.length === 0) return null;

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="fin-faq"
      data-navbar-theme="dark"
      aria-labelledby="fin-faq-heading"
      className="w-full border-y border-[#C8A065]/25 bg-[#071A10] px-4 py-16 text-[#F8F7E6] sm:px-8 sm:py-20 lg:px-14 lg:py-24"
    >
      <div className="mx-auto max-w-4xl space-y-10">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#84CDA7]/30 bg-[#152B23] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#84CDA7]">
              <BookOpen className="h-3.5 w-3.5 text-[#EDD2A2]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </span>

            <h2
              id="fin-faq-heading"
              className="font-heading text-3xl font-black leading-[1.08] tracking-tight text-[#F8F7E6] sm:text-4xl lg:text-5xl"
            >
              {heading}
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-[#F8F7E6]/75 sm:text-base">
              {subheading}
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-[#84CDA7] px-5 py-2.5 font-heading text-xs font-extrabold text-[#071A10] transition-colors hover:bg-[#EDD2A2] sm:self-auto sm:text-sm"
          >
            <span>Book Counselling</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Ledger */}
        <div className="overflow-hidden rounded-2xl border border-[#C8A065]/35 bg-[#0D2119] shadow-[0_24px_60px_-32px_rgba(0,0,0,0.9)]">
          {/* Column heads */}
          <div
            className={`${LEDGER_COLS} border-b-2 border-double border-[#C8A065]/45 bg-[#152B23] font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#EDD2A2] sm:text-[11px]`}
            aria-hidden="true"
          >
            <span className="border-r border-[#C8A065]/30 py-2.5 text-center">Vch No.</span>
            <span className="px-4 py-2.5 sm:px-5">Particulars</span>
            <span className="py-2.5" />
          </div>

          {/* Entries */}
          <div>
            {faqs.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `fin-faq-panel-${item.id}`;
              const buttonId = `fin-faq-btn-${item.id}`;
              const voucher = `V-${String(idx + 1).padStart(2, "0")}`;

              return (
                <div
                  key={item.id}
                  className={`border-b border-[#C8A065]/15 transition-colors last:border-b-0 ${
                    isOpen ? "bg-[#152B23]/70" : "hover:bg-[#152B23]/40"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className={`${LEDGER_COLS} w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#84CDA7]`}
                    >
                      <span className="flex items-start justify-center border-r border-[#C8A065]/30 py-4 font-mono text-xs font-extrabold text-[#EDD2A2] sm:py-5">
                        {voucher}
                      </span>
                      <span className="px-4 py-4 font-heading text-sm font-extrabold leading-snug text-[#F8F7E6] sm:px-5 sm:py-5 sm:text-base">
                        {item.question}
                      </span>
                      <span className="flex items-start justify-center pt-4 sm:pt-[1.15rem]">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-md border transition-colors ${
                            isOpen
                              ? "border-[#84CDA7] bg-[#84CDA7] text-[#071A10]"
                              : "border-[#C8A065]/40 text-[#84CDA7]"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Plus className="h-4 w-4" aria-hidden="true" />
                          )}
                        </span>
                      </span>
                    </button>
                  </h3>

                  {/* Answer, shown as the voucher "narration" */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className={LEDGER_COLS}>
                        <span className="border-r border-[#C8A065]/30" aria-hidden="true" />
                        <p className="px-4 pb-5 text-xs leading-relaxed text-[#F8F7E6]/85 sm:px-5 sm:pb-6 sm:text-sm">
                          <span className="mr-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#84CDA7]">
                            Narration:
                          </span>
                          {item.answer}
                        </p>
                        <span aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ledger footer */}
          <div className="flex flex-col gap-2 border-t-2 border-double border-[#C8A065]/45 bg-[#152B23] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#EDD2A2]">
              Closing balance · {faqs.length} entries
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#84CDA7] transition-colors hover:text-[#EDD2A2] sm:text-sm"
            >
              <span>Still unsure? Ask our admissions team</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinFaqSection;