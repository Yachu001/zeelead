"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileSpreadsheet,
  GraduationCap,
  HelpCircle,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";

const SYLLABUS_MODULES = [
  {
    num: "01",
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
    tag: "01 • Hands-On Books",
    title: "Live Accounting & Tax Labs",
    desc: "Work through realistic vouchers, reconciliations, and tax scenarios instead of only memorizing accounting rules.",
  },
  {
    tag: "02 • Industry Tools",
    title: "ERP & Spreadsheet Fluency",
    desc: "Build practical speed with Tally Prime, Zoho Books, Excel financial sheets, and reporting workflows.",
  },
  {
    tag: "03 • Manjeri Campus",
    title: "Guided Classroom Practice",
    desc: "Structured offline sessions with step-by-step trainer reviews on every ledger, sheet, and report.",
  },
  {
    tag: "04 • Job-Focused",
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
    bio: "Guides students through end-to-end company accounting, ledger accuracy, and month-end closing routines.",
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
    bio: "Helps learners turn raw accounting numbers into clear management summaries and decision sheets.",
  },
];

const CERTIFICATIONS = [
  {
    title: "Zeelead Practical Finance & Accounting Certificate",
    issuer: "Zeelead Institute of Advanced Learning • Manjeri",
    desc: "Awarded upon completing core accounting, taxation, and reporting modules plus practical lab evaluations.",
  },
  {
    title: "Verified Finance Capstone & Bookkeeping Portfolio",
    issuer: "Mentor-Reviewed Practical Credential",
    desc: "Showcases your completed company books, tax reconciliation sheets, and financial summary reports.",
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
    title: "Bright Finance & Analytics Lab",
    tag: "Lab Infra",
    desc: "Dedicated workstations set up for accounting software practice, spreadsheets, and case exercises.",
  },
  {
    title: "Interactive Seminar & Review Spaces",
    tag: "Campus Infra",
    desc: "Clean, well-lit rooms for group case discussions, balance-sheet walk-throughs, and mentor reviews.",
  },
  {
    title: "Workshops, Case Challenges & Talks",
    tag: "Campus Events",
    desc: "Practical finance sprints, guest sessions, and peer presentations at our Manjeri campus.",
  },
];

const FAQS = [
  {
    q: "Who can join the Finance course at Zeelead?",
    a: "Plus Two, B.Com, BBA, M.Com, or graduates from other backgrounds looking to build practical accounting and finance skills can apply.",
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
  const [selectedMode, setSelectedMode] = useState<"Offline Campus" | "Hybrid Track">(
    "Offline Campus"
  );
  const [openModule, setOpenModule] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div
      data-navbar-theme="light"
      className="min-h-screen bg-[#FAF7FF] text-[#1E1B4B] font-sans antialiased selection:bg-[#7C3AED] selection:text-white"
    >
      {/* 1. HERO SECTION (Light & Glossy Purple) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F7F2FF] via-[#EFE6FF] to-[#E5D8FF] border-b border-purple-200/80">
        {/* Glossy Lavender & Violet Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-20 h-96 w-96 rounded-full bg-[#A855F7]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-8 h-80 w-80 rounded-full bg-[#6366F1]/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Course Name + Subtitle + Enquire Now & View Syllabus */}
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-300/80 bg-white/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#6D28D9] shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#7C3AED]" />
                <span>Zeelead Finance School • Practical Accounting &amp; Tax</span>
              </div>

              <div className="space-y-3.5">
                <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-5xl lg:text-[52px] leading-[1.08]">
                  Applied Corporate{" "}
                  <span className="bg-gradient-to-r from-[#7C3AED] via-[#6D28D9] to-[#4F46E5] bg-clip-text text-transparent">
                    Finance &amp; Accounting
                  </span>
                </h1>
                <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-[#3B3561]">
                  Build practical mastery in business bookkeeping, GST &amp; tax
                  workflows, ERP accounting tools, and financial reporting—so
                  you are ready for real finance teams from day one.
                </p>
              </div>

              {/* Mode Switch */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                  Format:
                </span>
                <div className="inline-flex rounded-full border border-purple-200 bg-white/85 backdrop-blur-md p-1 shadow-2xs">
                  {(["Offline Campus", "Hybrid Track"] as const).map((tab) => {
                    const active = selectedMode === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setSelectedMode(tab)}
                        className={`rounded-full px-4 py-1.5 text-xs font-heading font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white shadow-sm"
                            : "text-[#4C4479] hover:text-[#6D28D9]"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary & Secondary Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] hover:from-[#6D28D9] hover:to-[#5B21B6] px-6 py-3.5 text-sm font-heading font-extrabold text-white shadow-lg shadow-purple-600/25 transition-all hover:scale-[1.02]"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#what-is-course"
                  className="inline-flex items-center gap-2 rounded-full border border-purple-300 bg-white/85 backdrop-blur-md hover:bg-purple-50 px-6 py-3.5 text-sm font-heading font-bold text-[#4C1D95] transition-colors"
                >
                  <span>View Syllabus</span>
                </a>
              </div>

              {/* Key Pills */}
              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-semibold text-[#4C4479]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#7C3AED]" />6 Months
                  Practical
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-[#7C3AED]" />
                  Plus Two / Any Degree
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#7C3AED]" />
                  Manjeri Campus
                </span>
              </div>
            </div>

            {/* Right Column: Glossy Purple Glass Visual Card */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative rounded-3xl border border-white/80 bg-white/75 backdrop-blur-xl p-5 sm:p-6 shadow-[0_20px_50px_rgba(109,40,217,0.14)]"
              >
                <div className="flex items-center justify-between border-b border-purple-100 pb-3.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                    Finance Lab • {selectedMode}
                  </span>
                  <span className="rounded-full bg-purple-100 border border-purple-200 px-2.5 py-0.5 text-[11px] font-bold text-[#6D28D9]">
                    PRACTICAL TRACK
                  </span>
                </div>

                <div className="relative mt-4 overflow-hidden rounded-2xl border border-purple-200/80 aspect-[16/10]">
                  <img
                    src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1100&q=85"
                    alt="Finance and accounting workspace with charts and calculations"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2E1065]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white">
                    <span className="font-heading font-bold">
                      Accounting, Tax &amp; MIS Reporting
                    </span>
                    <span className="rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-extrabold text-[#6D28D9]">
                      4 MODULES
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  <div className="rounded-2xl border border-purple-200/70 bg-gradient-to-b from-white to-purple-50/70 p-3 text-center">
                    <Calculator className="mx-auto h-4 w-4 text-[#7C3AED]" />
                    <p className="mt-1.5 text-[11px] font-bold text-[#1E1B4B]">
                      ERP &amp; Books
                    </p>
                    <p className="text-[10px] text-[#5B528A]">Tally &amp; Zoho</p>
                  </div>

                  <div className="rounded-2xl border border-purple-200/70 bg-gradient-to-b from-white to-purple-50/70 p-3 text-center">
                    <FileSpreadsheet className="mx-auto h-4 w-4 text-[#7C3AED]" />
                    <p className="mt-1.5 text-[11px] font-bold text-[#1E1B4B]">
                      GST &amp; Tax
                    </p>
                    <p className="text-[10px] text-[#5B528A]">Compliance</p>
                  </div>

                  <div className="rounded-2xl border border-purple-200/70 bg-gradient-to-b from-white to-purple-50/70 p-3 text-center">
                    <TrendingUp className="mx-auto h-4 w-4 text-[#7C3AED]" />
                    <p className="mt-1.5 text-[11px] font-bold text-[#1E1B4B]">
                      Financial MIS
                    </p>
                    <p className="text-[10px] text-[#5B528A]">Reports &amp; Excel</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT IS THE COURSE SECTION + SYLLABUS */}
      <section
        id="what-is-course"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#7C3AED]">
              What Is the Course
            </span>
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-3xl">
              Practical Corporate Finance &amp; Accounting
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#3B3561]">
              Every business—from retail stores and service firms to growing
              corporations—depends on accurate bookkeeping, timely tax
              compliance, and clear financial reports.
            </p>
            <p className="text-sm leading-relaxed text-[#4C4479]">
              This course focuses on how real finance teams operate: recording
              transactions cleanly, reconciling accounts and taxes, preparing
              financial statements, and building Excel MIS summaries.
            </p>

            <div className="rounded-3xl border border-purple-200/80 bg-white/90 backdrop-blur-md p-5 space-y-3 shadow-xs">
              <div className="flex items-center justify-between text-xs border-b border-purple-100 pb-2.5">
                <span className="font-semibold text-[#5B528A]">Duration</span>
                <span className="font-heading font-bold text-[#1E1B4B]">
                  6 Months (4 Modules)
                </span>
              </div>
              <div className="flex items-center justify-between text-xs border-b border-purple-100 pb-2.5">
                <span className="font-semibold text-[#5B528A]">Eligibility</span>
                <span className="font-heading font-bold text-[#1E1B4B]">
                  Plus Two / Any Degree
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#5B528A]">
                  Selected Mode
                </span>
                <span className="font-heading font-bold text-[#7C3AED]">
                  {selectedMode}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            <div className="flex items-center justify-between pb-1">
              <h3 className="font-heading text-lg font-extrabold text-[#1E1B4B]">
                Course Syllabus Breakdown
              </h3>
              <span className="text-xs font-bold text-[#7C3AED]">
                Click a module
              </span>
            </div>

            {SYLLABUS_MODULES.map((mod, idx) => {
              const isOpen = openModule === idx;
              return (
                <div
                  key={mod.num}
                  className={`overflow-hidden rounded-2xl border transition-all ${
                    isOpen
                      ? "border-[#7C3AED] bg-white shadow-md shadow-purple-600/5"
                      : "border-purple-200/75 bg-white/80"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenModule(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] font-mono text-xs font-extrabold text-white">
                        {mod.num}
                      </span>
                      <div>
                        <h4 className="font-heading text-sm sm:text-base font-bold text-[#1E1B4B]">
                          {mod.title}
                        </h4>
                        <p className="text-xs font-semibold text-[#7C3AED]">
                          {mod.duration}
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#7C3AED] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-purple-100 bg-purple-50/50 px-5 py-4 pl-16">
                      <ul className="space-y-2">
                        {mod.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3B3561]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. OUR COURSE HIGHLIGHTS */}
      <section className="border-y border-purple-200/70 bg-gradient-to-r from-[#F4EEFF] via-white to-[#F3ECFF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#7C3AED]">
              Program Strengths
            </span>
            <h2 className="mt-1.5 font-heading text-2xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-3xl">
              Our Course Highlights
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COURSE_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white bg-white/85 backdrop-blur-md p-6 shadow-sm hover:border-purple-300 transition-colors"
              >
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#7C3AED]">
                  {item.tag}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#1E1B4B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4C4479]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHERE WE WORK & WHAT WE WILL BE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#7C3AED]">
            Roles &amp; Sectors
          </span>
          <h2 className="mt-1.5 font-heading text-2xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-3xl">
            Where You Will Work &amp; Roles You Step Into
          </h2>
          <p className="mt-2 text-sm text-[#4C4479]">
            Practical accounting and finance skills apply across commercial,
            corporate, retail, and advisory teams.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-purple-200/80 bg-white/90 p-6 sm:p-7 shadow-xs">
            <div className="flex items-center gap-2.5 border-b border-purple-100 pb-4">
              <Briefcase className="h-5 w-5 text-[#7C3AED]" />
              <h3 className="font-heading text-lg font-bold text-[#1E1B4B]">
                Positions You Can Target
              </h3>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {WHERE_WE_WORK.positions.map((role, i) => (
                <div
                  key={role}
                  className="flex items-center gap-2.5 rounded-2xl border border-purple-100 bg-[#FAF7FF] px-3.5 py-3 text-xs sm:text-sm font-semibold text-[#1E1B4B]"
                >
                  <span className="font-mono text-xs font-bold text-[#7C3AED]">
                    0{i + 1}
                  </span>
                  <span>{role}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-purple-200/80 bg-white/90 p-6 sm:p-7 shadow-xs">
            <div className="flex items-center gap-2.5 border-b border-purple-100 pb-4">
              <Building2 className="h-5 w-5 text-[#6D28D9]" />
              <h3 className="font-heading text-lg font-bold text-[#1E1B4B]">
                Industries You Can Work In
              </h3>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {WHERE_WE_WORK.industries.map((industry) => (
                <div
                  key={industry}
                  className="flex items-center gap-2.5 rounded-2xl border border-purple-100 bg-[#FAF7FF] px-3.5 py-3 text-xs sm:text-sm font-semibold text-[#1E1B4B]"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#7C3AED]" />
                  <span>{industry}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. MENTORS */}
      <section className="border-y border-purple-200/70 bg-white/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#7C3AED]">
                Faculty Guidance
              </span>
              <h2 className="mt-1.5 font-heading text-2xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-3xl">
                Mentors
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 text-xs font-heading font-bold text-[#7C3AED] hover:underline"
            >
              <span>About Zeelead</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MENTORS.map((mentor) => (
              <div
                key={mentor.name}
                className="rounded-3xl border border-purple-200/80 bg-gradient-to-b from-white to-[#FAF7FF] p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] font-heading text-sm font-extrabold text-white shadow-sm">
                      {mentor.initials}
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#1E1B4B]">
                        {mentor.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#7C3AED]">
                        {mentor.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#4C4479]">
                    {mentor.bio}
                  </p>
                </div>
                <div className="mt-4 border-t border-purple-100 pt-3 text-[11px] font-bold text-[#5B528A]">
                  {mentor.focus}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CERTIFICATIONS YOU GET + 7. WHAT OTHER WE PROVIDE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#7C3AED]">
            <Award className="h-4 w-4" />
            <span>Credentials</span>
          </div>
          <h2 className="font-heading text-2xl font-extrabold text-[#1E1B4B]">
            Certifications You Get
          </h2>

          <div className="space-y-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="rounded-3xl border border-purple-200/80 bg-white/90 p-5 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#7C3AED]" />
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#1E1B4B]">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#7C3AED] mt-0.5">
                      {cert.issuer}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-[#4C4479] leading-relaxed">
                      {cert.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5 lg:col-span-6">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#7C3AED]">
            <Layers className="h-4 w-4" />
            <span>Additional Support</span>
          </div>
          <h2 className="font-heading text-2xl font-extrabold text-[#1E1B4B]">
            What Else We Provide
          </h2>

          <div className="rounded-3xl border border-purple-200/80 bg-gradient-to-br from-[#F3ECFF] via-white to-[#EDE4FF] p-6 space-y-3.5 shadow-xs">
            {WHAT_ELSE_WE_PROVIDE.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
                <span className="font-medium text-[#1E1B4B]">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OUR ENVIRONMENT, INFRASTRUCTURE & EVENTS */}
      <section className="border-t border-purple-200/70 bg-white/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#7C3AED]">
              Campus Experience
            </span>
            <h2 className="mt-1.5 font-heading text-2xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-3xl">
              Our Environment, Infrastructure &amp; Events
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="relative overflow-hidden rounded-3xl border border-purple-200/80 min-h-[260px] lg:col-span-5 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85"
                alt="Learners collaborating in a bright campus session"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E1065]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-purple-200">
                  Manjeri Campus
                </p>
                <p className="font-heading text-base font-bold">
                  Labs, Case Workshops &amp; Student Events
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
              {CAMPUS_ENVIRONMENT.map((env) => (
                <div
                  key={env.title}
                  className="rounded-3xl border border-purple-200/80 bg-[#FAF7FF] p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block rounded-full bg-purple-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#6D28D9]">
                      {env.tag}
                    </span>
                    <h3 className="mt-3 font-heading text-base font-bold text-[#1E1B4B]">
                      {env.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4C4479]">
                      {env.desc}
                    </p>
                  </div>
                  <Users className="mt-4 h-4 w-4 text-[#7C3AED]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="border-t border-purple-200/70 bg-[#FAF7FF] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#7C3AED]">
            <HelpCircle className="h-4 w-4" />
            <span>Quick Answers</span>
          </div>
          <h2 className="mt-1.5 font-heading text-2xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-3xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-7 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`overflow-hidden rounded-2xl border transition-all ${
                    isOpen
                      ? "border-[#7C3AED] bg-white shadow-sm"
                      : "border-purple-200/80 bg-white/80"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer"
                  >
                    <span className="font-heading text-sm sm:text-base font-bold text-[#1E1B4B]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#7C3AED] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-purple-100 bg-purple-50/40 px-4 py-3.5 sm:px-5 text-xs sm:text-sm leading-relaxed text-[#4C4479]">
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
      <section className="bg-[#FAF7FF] pb-16 pt-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-purple-300/80 bg-gradient-to-r from-[#EDE4FF] via-[#F5F0FF] to-[#E9DFFF] p-6 sm:p-10 shadow-lg">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-7">
                <span className="inline-block rounded-full bg-white/90 border border-purple-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                  Admissions &amp; Counselling
                </span>
                <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1E1B4B] sm:text-3xl">
                  Ready to Build a Practical Finance Career?
                </h2>
                <p className="max-w-xl text-sm text-[#4C4479]">
                  Talk to our Manjeri admissions team to check batch dates, fee
                  details, and eligibility for the Finance program.
                </p>

                <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3 text-xs">
                  <div className="flex items-center gap-2.5 rounded-2xl border border-purple-200/80 bg-white/85 p-3">
                    <Phone className="h-4 w-4 text-[#7C3AED] shrink-0" />
                    <div>
                      <p className="text-[#6D28D9]">Phone</p>
                      <p className="font-semibold text-[#1E1B4B]">
                        +91 62359 99666
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-2xl border border-purple-200/80 bg-white/85 p-3">
                    <MessageCircle className="h-4 w-4 text-[#7C3AED] shrink-0" />
                    <div>
                      <p className="text-[#6D28D9]">WhatsApp</p>
                      <p className="font-semibold text-[#1E1B4B]">
                        +91 62359 99666
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-2xl border border-purple-200/80 bg-white/85 p-3">
                    <Mail className="h-4 w-4 text-[#7C3AED] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[#6D28D9]">Email</p>
                      <p className="truncate font-semibold text-[#1E1B4B]">
                        admissions@zeelead.in
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <Link
                  href="/contact"
                  className="inline-flex w-full sm:w-auto lg:w-64 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] hover:from-[#6D28D9] hover:to-[#5B21B6] px-5 py-3.5 text-sm font-heading font-extrabold text-white shadow-md transition-colors"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href="https://wa.me/916235999666?text=Hi%20Zeelead%2C%20I%20would%20like%20to%20know%20more%20about%20the%20Applied%20Corporate%20Finance%20%26%20Accounting%20course."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto lg:w-64 items-center justify-center gap-2 rounded-full border border-purple-300 bg-white/90 hover:bg-purple-50 px-5 py-3.5 text-sm font-heading font-bold text-[#4C1D95] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#7C3AED]" />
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