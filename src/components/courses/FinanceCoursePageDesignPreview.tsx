"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  GraduationCap,
  HelpCircle,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import FinHero from "./FinHero";
import FinOurCourse from "./FinOurCourse";
import FinOurHighlights from "./FinOurHighlights";
import FinCareerPath from "./FinCareePath";
import FinMentors from "./FinMentors";
import FinCertification from "./FinCertification";
import FinSkillsSection from "./FinSkillsSection";

const SYLLABUS_MODULES = [
  {
    num: "01",
    shortLabel: "ERP & Books",
    title: "Practical Accounting & ERP Workflows",
    duration: "Weeks 1–5",
    topics: [
      "Day-to-day bookkeeping, vouchers, ledgers & bank reconciliation",
      "Hands-on Tally Prime & Zoho Books company operations",
      "Inventory valuation, billing cycles & payroll entries",
    ],
  },
  {
    num: "02",
    shortLabel: "GST & Tax",
    title: "Direct & Indirect Taxation Compliance",
    duration: "Weeks 6–11",
    topics: [
      "GST billing rules, input tax credit reconciliation & return filing",
      "TDS deductions, challans & statutory compliance calendars",
      "Income tax fundamentals & practical return preparation",
    ],
  },
  {
    num: "03",
    shortLabel: "MIS & Excel",
    title: "Financial Statements, MIS & Excel Modeling",
    duration: "Weeks 12–18",
    topics: [
      "Profit & loss statements, balance sheets & cash-flow analysis",
      "Excel financial models, ratio analysis & budget variance sheets",
      "Executive finance MIS dashboards & audit readiness",
    ],
  },
  {
    num: "04",
    shortLabel: "Capstone",
    title: "Corporate Finance & Live Accounting Capstone",
    duration: "Weeks 19–24",
    topics: [
      "Working capital management, payables/receivables & cost control",
      "Mock financial reviews, compliance checklists & reporting packs",
      "Capstone project: complete company books & financial report",
    ],
  },
];

const COURSE_HIGHLIGHTS = [
  {
    num: "01",
    title: "Live Accounting & Tax Labs",
    desc: "Work through realistic vouchers, reconciliations, and tax scenarios instead of memorizing theory.",
  },
  {
    num: "02",
    title: "ERP & Spreadsheet Fluency",
    desc: "Build practical speed with Tally Prime, Zoho Books, Excel financial models, and reporting workflows.",
  },
  {
    num: "03",
    title: "Guided Classroom Practice",
    desc: "Structured offline sessions with direct trainer feedback on ledgers, sheets, and monthly closings.",
  },
  {
    num: "04",
    title: "Interview & Accounting Prep",
    desc: "Practice real finance interview questions, entry tests, and case walk-throughs before graduating.",
  },
];

const WHERE_WE_WORK = {
  positions: [
    "Accounts Executive",
    "Junior Accountant",
    "Billing & GST Coordinator",
    "MIS & Finance Analyst",
    "Audit & Tax Assistant",
    "Accounts Payable / Receivable Lead",
  ],
  industries: [
    "Corporate & Trading Firms",
    "Retail Chains & Showrooms",
    "Healthcare & Hospitals",
    "Manufacturing & Logistics",
    "Tax & Accounting Consultancies",
    "Service & SME Enterprises",
  ],
};

const MENTORS = [
  {
    initials: "FA",
    name: "Head of Finance Department",
    role: "Commerce, ERP & Corporate Accounting Lead",
    focus: "Tally Prime • Zoho Books • Financial Statements",
    bio: "Guides learners through end-to-end company accounting, ledger accuracy, and month-end closing routines.",
  },
  {
    initials: "TX",
    name: "Taxation & Compliance Mentor",
    role: "Indirect & Direct Tax Specialist",
    focus: "GST Workflows • TDS • Statutory Filings",
    bio: "Breaks down tax rules and reconciliation steps into clear, repeatable workplace checklists.",
  },
  {
    initials: "FM",
    name: "Financial Reporting & Excel Mentor",
    role: "MIS, Cash Flow & Analytics Faculty",
    focus: "Excel Models • Ratios • MIS Dashboards",
    bio: "Helps turn raw accounting numbers into clear management summaries and decision sheets.",
  },
];

const CERTIFICATIONS = [
  {
    title: "Zeelead Practical Finance & Accounting Certificate",
    issuer: "Zeelead Institute of Advanced Learning • Manjeri",
    desc: "Awarded upon completing core accounting, taxation, and reporting modules plus lab evaluations.",
  },
  {
    title: "Verified Finance Capstone & Bookkeeping Portfolio",
    issuer: "Mentor-Reviewed Practical Credential",
    desc: "Includes completed company books, tax reconciliation sheets, and financial summary reports.",
  },
];

const WHAT_ELSE_WE_PROVIDE = [
  "1-on-1 mentor doubt-clearing and practical sheet reviews",
  "Resume crafting, interview mock rounds & workplace etiquette",
  "Structured practice datasets and real-style case exercises",
  "Post-course career guidance and hiring support",
  "Access to campus study hours and revision sessions",
  "Small batch sizes for individual attention",
];

const CAMPUS_ENVIRONMENT = [
  {
    title: "Finance & Analytics Lab",
    tag: "Lab Infra",
    desc: "Dedicated workstations set up for accounting software practice, spreadsheets, and case work.",
  },
  {
    title: "Seminar & Review Spaces",
    tag: "Campus Infra",
    desc: "Calm, well-lit rooms for group case discussions, balance-sheet reviews, and mentor sessions.",
  },
  {
    title: "Workshops, Case Sprints & Talks",
    tag: "Campus Events",
    desc: "Practical finance workshops, guest sessions, and peer presentations at our Manjeri campus.",
  },
];

const FAQS = [
  {
    q: "Who can join the Finance course at Zeelead?",
    a: "Plus Two, B.Com, BBA, M.Com, or graduates from other streams looking to build practical accounting and finance skills can apply.",
  },
  {
    q: "Do I need prior software or accounting experience?",
    a: "No. We start with core accounting fundamentals and guide you step by step through practical entries, ERP tools, and reporting.",
  },
  {
    q: "What is the duration and mode of the course?",
    a: "It is a 6-month structured program offered with practical campus sessions and guided learning at Manjeri.",
  },
  {
    q: "What certificates and career support do I get?",
    a: "You receive a Zeelead course completion certificate, a practical capstone portfolio, and interview/career support.",
  },
  {
    q: "How can I check upcoming batch dates and fees?",
    a: "Click Enquire Now or message/call our Manjeri admissions team for current batch schedules, fee options, and counselling slots.",
  },
];

export function FinanceCoursePageDesignPreview() {
  const [selectedMode, setSelectedMode] = useState<
    "Offline Campus" | "Hybrid Track"
  >("Offline Campus");
  const [activeRailIndex, setActiveRailIndex] = useState(0);
  const [openModule, setOpenModule] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const featuredModule = SYLLABUS_MODULES[activeRailIndex] ?? SYLLABUS_MODULES[0];

  return (
    <div
      data-navbar-theme="light"
      className="min-h-screen bg-[#fbb531] text-black font-sans antialiased selection:bg-black selection:text-[#fbb531]"
    >
      {/* 1. MINIMAL CLASSY HERO ON FULL #fbb531 */}
      <FinHero />
      <FinOurCourse />
      <FinOurHighlights />
      <FinCareerPath />
      <FinMentors />
      <FinCertification />
      <FinSkillsSection />

      {/* 2. WHAT IS THE COURSE & SYLLABUS */}
      {/* 3. OUR COURSE HIGHLIGHTS */}
      {/* 4. WHERE WE WORK & ROLES */}
      {/* 5. MENTORS */}
      {/* 6. CERTIFICATIONS YOU GET & 7. WHAT ELSE WE PROVIDE */}
      <section className="border-b border-black/20">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12 lg:py-24 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-black/65">
              <Award className="h-4 w-4" />
              <span>Certifications You Get</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-black">
              Credentials &amp; Portfolio Proof
            </h2>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-2xl border border-black/20 bg-white p-6"
                >
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-black" />
                    <div>
                      <h3 className="font-heading text-base font-extrabold text-black">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-semibold text-black/65 mt-0.5">
                        {cert.issuer}
                      </p>
                      <p className="mt-2 text-xs sm:text-sm text-black/80 leading-relaxed">
                        {cert.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-black/65">
              <Layers className="h-4 w-4" />
              <span>What Else We Provide</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-black">
              Support Beyond Classroom Hours
            </h2>

            <div className="rounded-2xl border border-black/20 bg-white p-6 space-y-3.5">
              {WHAT_ELSE_WE_PROVIDE.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-black" />
                  <span className="font-medium text-black/85">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. ENVIRONMENT, INFRASTRUCTURE & EVENTS */}
      <section className="border-b border-black/20">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12 lg:py-24">
          <div className="max-w-xl space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-black/65">
              Environment, Infra &amp; Events
            </p>
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
              Manjeri Campus Spaces &amp; Culture
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAMPUS_ENVIRONMENT.map((env) => (
              <div
                key={env.title}
                className="rounded-2xl border border-black/20 bg-white p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-2.5">
                  <span className="inline-block rounded-full bg-[#fbb531] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-black">
                    {env.tag}
                  </span>
                  <h3 className="font-heading text-lg font-extrabold text-black">
                    {env.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-black/75">
                    {env.desc}
                  </p>
                </div>
                <Users className="h-4 w-4 text-black/60" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="border-b border-black/20">
        <div className="mx-auto max-w-4xl px-6 py-16 sm:px-10 lg:px-12 lg:py-24">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-black/65">
            <HelpCircle className="h-4 w-4" />
            <span>FAQ</span>
          </div>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-8 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-black/20 bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
                  >
                    <span className="font-heading text-sm sm:text-base font-extrabold text-black">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-black transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-black/10 px-5 py-4 text-xs sm:text-sm leading-relaxed text-black/80 bg-[#fbb531]/15">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. ADMISSIONS & COUNSELLING CTA */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12 lg:py-20">
          <div className="rounded-3xl border border-black/25 bg-white p-8 sm:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-black/65">
                  Admissions &amp; Counselling
                </p>
                <h2 className="font-heading text-3xl font-extrabold tracking-tight text-black sm:text-4xl">
                  Ready to Start Your Finance Track?
                </h2>
                <p className="max-w-xl text-sm sm:text-base text-black/75">
                  Connect with our Manjeri admissions team for upcoming batch
                  dates, fee details, and course guidance.
                </p>

                <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3 text-xs">
                  <div className="flex items-center gap-2.5 rounded-xl border border-black/15 bg-[#fbb531]/20 p-3">
                    <Phone className="h-4 w-4 text-black shrink-0" />
                    <div>
                      <p className="text-black/60">Phone</p>
                      <p className="font-bold text-black">+91 62359 99666</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl border border-black/15 bg-[#fbb531]/20 p-3">
                    <MessageCircle className="h-4 w-4 text-black shrink-0" />
                    <div>
                      <p className="text-black/60">WhatsApp</p>
                      <p className="font-bold text-black">+91 62359 99666</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl border border-black/15 bg-[#fbb531]/20 p-3">
                    <Mail className="h-4 w-4 text-black shrink-0" />
                    <div className="min-w-0">
                      <p className="text-black/60">Email</p>
                      <p className="truncate font-bold text-black">
                        admissions@zeelead.in
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <Link
                  href="/contact"
                  className="inline-flex w-full sm:w-auto lg:w-64 items-center justify-center gap-2 rounded-full bg-black hover:bg-neutral-900 px-6 py-3.5 text-sm font-heading font-bold text-white transition-colors"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4 text-[#fbb531]" />
                </Link>

                <a
                  href="https://wa.me/916235999666?text=Hi%20Zeelead%2C%20I%20would%20like%20to%20know%20more%20about%20the%20Applied%20Corporate%20Finance%20%26%20Accounting%20course."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto lg:w-64 items-center justify-center gap-2 rounded-full border border-black/30 bg-[#fbb531]/30 hover:bg-[#fbb531]/55 px-6 py-3.5 text-sm font-heading font-bold text-black transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}