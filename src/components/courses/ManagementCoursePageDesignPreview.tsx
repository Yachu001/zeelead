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
  Compass,
  FileSpreadsheet,
  GraduationCap,
  HelpCircle,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Presentation,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const TICKER_PILLARS = [
  "Operations Strategy",
  "Office Administration",
  "Team Leadership",
  "MIS & Reporting",
  "Client Relations",
  "Process SOPs",
];

const SYLLABUS_MODULES = [
  {
    num: "01",
    title: "Business Operations & Office Administration",
    duration: "Weeks 1–4",
    topics: [
      "Modern office workflows, SOP creation & daily operations management",
      "Documentation control, scheduling systems & vendor coordination",
      "Facility, inventory & administrative compliance fundamentals",
    ],
  },
  {
    num: "02",
    title: "Executive Communication & Stakeholder Management",
    duration: "Weeks 5–8",
    topics: [
      "Professional email drafting, meeting minutes & formal reporting",
      "Client onboarding, conflict resolution & service recovery",
      "Cross-team presentations and persuasive executive pitching",
    ],
  },
  {
    num: "03",
    title: "People Operations, HR & Team Leadership",
    duration: "Weeks 9–13",
    topics: [
      "Recruitment coordination, onboarding checklists & attendance tracking",
      "Team delegation, performance feedback & workplace ethics",
      "Managing small teams, shift rosters & service-level targets",
    ],
  },
  {
    num: "04",
    title: "Digital Office Suite & MIS Reporting",
    duration: "Weeks 14–18",
    topics: [
      "Advanced spreadsheets (pivot tables, lookups, trackers & KPI sheets)",
      "Project & task tracking boards, CRM basics & cloud collaboration",
      "Weekly management information system (MIS) dashboards",
    ],
  },
  {
    num: "05",
    title: "Project Execution, Budgeting & Capstone",
    duration: "Weeks 19–24",
    topics: [
      "Department budget tracking, purchase approvals & cost discipline",
      "Event and operational campaign planning from brief to review",
      "Live capstone: designing an end-to-end operations playbook",
    ],
  },
];

const COURSE_HIGHLIGHTS = [
  {
    tag: "01 • Practical Labs",
    title: "Operations & SOP Simulations",
    desc: "Build real SOPs, vendor trackers, and daily workflow checklists instead of memorizing textbook theory.",
    icon: Compass,
  },
  {
    tag: "02 • Data & Reporting",
    title: "MIS & Spreadsheet Mastery",
    desc: "Turn raw daily numbers into clear trackers, KPI summaries, and structured management reports.",
    icon: FileSpreadsheet,
  },
  {
    tag: "03 • People & Pitching",
    title: "Leadership & Client Handling",
    desc: "Practice team coordination, stakeholder updates, and clear business communication through roleplay.",
    icon: Presentation,
  },
  {
    tag: "04 • Career Ready",
    title: "Capstone & Mock Interviews",
    desc: "Graduate with a complete operations portfolio, resume polish, and structured interview practice.",
    icon: Sparkles,
  },
];

const WHERE_WE_WORK = {
  positions: [
    "Operations Coordinator",
    "Office & Admin Executive",
    "HR & People Operations Associate",
    "Client Relationship & Front-Office Lead",
    "Project & MIS Coordinator",
    "Store / Branch Operations Supervisor",
  ],
  industries: [
    "Corporate Offices & SMEs",
    "Retail Chains & Showrooms",
    "Healthcare & Hospital Admin",
    "Hospitality & Facility Management",
    "EdTech & Training Institutions",
    "Logistics & Trading Firms",
  ],
};

const MENTORS = [
  {
    initials: "AD",
    name: "Academic Director",
    role: "Leadership & Operations Strategy",
    score: "96%",
    focus: "Curriculum Design • Executive Communication • Career Direction",
    bio: "Guides learners on translating classroom management principles into structured daily workplace execution.",
  },
  {
    initials: "OM",
    name: "Operations & Admin Lead",
    role: "Senior Faculty — Business Administration",
    score: "94%",
    focus: "SOP Systems • MIS Reporting • Vendor & Office Operations",
    bio: "Mentors students through real-world office administration, spreadsheet trackers, and service quality workflows.",
  },
  {
    initials: "HR",
    name: "People & Communication Mentor",
    role: "Faculty — HR & Workplace Readiness",
    score: "95%",
    focus: "Team Coordination • Client Handling • Interview Coaching",
    bio: "Leads communication labs, team simulations, and mock interview panels for incoming cohorts.",
  },
];

const CERTIFICATIONS = [
  {
    title: "Zeelead Applied Management & Administration Certificate",
    issuer: "Zeelead Institute of Advanced Learning • Manjeri",
    desc: "Awarded upon completing all 5 core modules, MIS lab assignments, and the final operations capstone review.",
  },
  {
    title: "Verified Operations Capstone & MIS Portfolio Dossier",
    issuer: "Mentor-Evaluated Practical Credential",
    desc: "Includes your documented SOP manual, KPI spreadsheet trackers, and evaluated case-study presentations.",
  },
];

const WHAT_ELSE_WE_PROVIDE = [
  "1-on-1 weekly mentor feedback & progress check-ins",
  "Resume building, LinkedIn optimization & mock HR panels",
  "Spoken business English & executive presentation clinics",
  "Dedicated post-course career & placement assistance",
  "Access to campus study spaces & digital resource templates",
  "Small cohort sizes for personalized trainer attention",
];

const CAMPUS_ENVIRONMENT = [
  {
    title: "Collaborative Seminar & Case Rooms",
    tag: "Campus Infra",
    desc: "Modern discussion tables, presentation screens, and acoustic spaces built for group problem-solving.",
  },
  {
    title: "Digital Office & MIS Practice Lab",
    tag: "Workstation Lab",
    desc: "Hands-on systems configured for spreadsheet modeling, documentation workflows, and project tools.",
  },
  {
    title: "Leadership Talks, Debates & Campus Events",
    tag: "Peer Culture",
    desc: "Regular case-study sprints, guest practitioner sessions, and mock boardroom challenges.",
  },
];

const FAQS = [
  {
    q: "Who is eligible to join the Management & Administration course?",
    a: "Plus Two, Diploma, or Degree holders from any stream (Commerce, Arts, Science, or Engineering) can apply. No prior corporate work experience is required.",
  },
  {
    q: "What is the course duration and learning mode?",
    a: "The flagship track runs for 6 months at our Manjeri campus with structured classroom workshops, MIS tool labs, and capstone reviews.",
  },
  {
    q: "How is this different from a traditional theoretical management course?",
    a: "Every week centers on practical deliverables—writing real SOPs, building Excel MIS trackers, handling mock client escalations, and presenting solutions.",
  },
  {
    q: "Will I receive placement and interview support after completion?",
    a: "Yes. We provide resume workshops, mock HR and operations interviews, soft-skill coaching, and active job referral support.",
  },
  {
    q: "How do I check the upcoming batch date and fee structure?",
    a: "Click Enquire Now or connect with our admissions team via WhatsApp or phone for current intake dates, fee details, and campus visit slots.",
  },
];

export function ManagementCoursePageDesignPreview() {
  const [selectedTrack, setSelectedTrack] = useState<
    "Offline (Manjeri)" | "Weekend Executive"
  >("Offline (Manjeri)");
  const [openModule, setOpenModule] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div
      data-navbar-theme="light"
      className="min-h-screen bg-white text-[#0F172A] font-sans antialiased selection:bg-[#16A34A] selection:text-white"
    >
      {/* 1. SPLIT PORTFOLIO-STYLE HERO (Crisp White + Vibrant Green Accents + Circular Visual) */}
      <section className="relative overflow-hidden bg-white border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Greeting Pill + Bold Display Title + CTAs */}
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#16A34A]/35 bg-[#F0FDF4] px-3.5 py-1 text-xs font-bold text-[#15803D]">
                <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                <span>Zeelead Management School • {selectedTrack}</span>
              </div>

              <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[54px] leading-[1.08]">
                Build Sharp{" "}
                <span className="text-[#16A34A]">Management</span> &amp;{" "}
                <span className="text-[#0F172A]">Operations</span> Skills.
              </h1>

              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-600">
                Hands-on training in business operations, office administration,
                team coordination, and MIS reporting—designed to prepare you for
                real organizational roles in Manjeri and beyond.
              </p>

              {/* Track Selector Pills */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {(["Offline (Manjeri)", "Weekend Executive"] as const).map(
                  (tab) => {
                    const active = selectedTrack === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setSelectedTrack(tab)}
                        className={`rounded-full px-4 py-1.5 text-xs font-heading font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-[#16A34A] text-white shadow-sm shadow-green-600/25"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  }
                )}
              </div>

              {/* Primary & Secondary Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] hover:bg-[#15803D] px-6 py-3 text-sm font-heading font-bold text-white shadow-md shadow-green-600/20 transition-colors"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#what-is-course"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 px-6 py-3 text-sm font-heading font-semibold text-[#0F172A] transition-colors"
                >
                  <span>View Syllabus</span>
                </a>
              </div>

              {/* Quick Info Strip */}
              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#16A34A]" />6 Months
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-[#16A34A]" />
                  12th / Any Degree
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#16A34A]" />
                  Manjeri Campus
                </span>
              </div>
            </div>

            {/* Right Column: Circular Framed Visual + Floating Green Pills */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-72 h-72 sm:w-88 sm:h-88 flex items-center justify-center">
                {/* Soft Lime-Green Circular Backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute inset-2 rounded-full bg-gradient-to-tr from-[#DCFCE7] via-[#BBF7D0] to-[#F0FDF4] border border-[#16A34A]/20"
                />
                <img
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85"
                  alt="Management team collaborating on operations plan"
                  className="relative z-10 w-60 h-60 sm:w-72 sm:h-72 rounded-full object-cover object-center border-4 border-white shadow-xl"
                />

                {/* Floating Green Role Badges */}
                <span className="hidden sm:inline-flex items-center gap-1.5 absolute top-4 right-0 z-20 rounded-full bg-[#16A34A] px-3.5 py-1.5 text-xs font-heading font-bold text-white shadow-md">
                  Operations &amp; Admin
                </span>
                <span className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-5 left-0 z-20 rounded-full bg-[#0F172A] px-3.5 py-1.5 text-xs font-heading font-bold text-[#82f525] shadow-md">
                  6-Month Track
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* GREEN HORIZONTAL RIBBON BAR (Inspired by Reference Strip) */}
        <div className="bg-[#16A34A] text-white py-3 overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-heading font-bold tracking-wide">
            {TICKER_PILLARS.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-6">
                <span>{item}</span>
                {idx < TICKER_PILLARS.length - 1 && (
                  <span className="text-[#BBF7D0]">✦</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WHAT IS THE COURSE (Asymmetric Split with Circular Visual + Key Metrics) */}
      <section
        id="what-is-course"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Circular Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-76 sm:h-76 rounded-full bg-[#F0FDF4] border border-[#16A34A]/25 p-3 flex items-center justify-center shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=85"
                alt="Students working on management case studies"
                className="w-full h-full rounded-full object-cover object-center"
              />
              <span className="absolute -bottom-2 rounded-full bg-[#16A34A] px-4 py-1 text-xs font-heading font-bold text-white shadow">
                Practical First
              </span>
            </div>
          </div>

          {/* Right "What Is the Course" + Metrics + Syllabus */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="inline-block border-b-2 border-[#16A34A] pb-0.5 text-xs font-heading font-bold uppercase tracking-wider text-[#15803D]">
                What Is the Course
              </span>
              <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Turning Classroom Basics Into{" "}
                <span className="text-[#16A34A]">Workplace Execution</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                This course teaches how modern offices and business teams run day
                to day—covering SOP workflows, team coordination, MIS
                spreadsheets, client communication, and budgeting through
                practical exercises.
              </p>
            </div>

            {/* 3 Clean Metric Callouts */}
            <div className="grid grid-cols-3 gap-4 border-y border-slate-100 py-4">
              <div>
                <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#16A34A]">
                  05
                </p>
                <p className="text-xs font-medium text-slate-600">
                  Core Modules
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#16A34A]">
                  6 Mo
                </p>
                <p className="text-xs font-medium text-slate-600">
                  Program Duration
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#16A34A]">
                  100%
                </p>
                <p className="text-xs font-medium text-slate-600">
                  Guided Practice
                </p>
              </div>
            </div>

            {/* Interactive Module Accordion */}
            <div className="space-y-2.5">
              {SYLLABUS_MODULES.map((mod, idx) => {
                const isOpen = openModule === idx;
                return (
                  <div
                    key={mod.num}
                    className={`rounded-2xl border transition-all ${
                      isOpen
                        ? "border-[#16A34A] bg-[#F0FDF4]/50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenModule(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-extrabold text-[#16A34A]">
                          {mod.num}
                        </span>
                        <span className="font-heading text-sm font-bold text-[#0F172A]">
                          {mod.title}
                        </span>
                        <span className="hidden sm:inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {mod.duration}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#16A34A] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#16A34A]/15 px-4 py-3 pl-10">
                        <ul className="space-y-1.5">
                          {mod.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#16A34A]" />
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
        </div>
      </section>

      {/* 3. OUR COURSE HIGHLIGHTS (Top-Bar Accent Cards Inspired by Reference Services Row) */}
      <section className="bg-[#F8FAFC] border-y border-slate-200/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block border-b-2 border-[#16A34A] pb-0.5 text-xs font-heading font-bold uppercase tracking-wider text-[#15803D]">
                Our Course Highlights
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                How We Train for Real Roles
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] px-4 py-2 text-xs font-heading font-bold text-white transition-colors self-start sm:self-auto"
            >
              <span>Book Counselling</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COURSE_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs hover:border-[#16A34A] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-4 inline-flex flex-col items-start">
                      <span className="h-1 w-6 rounded-full bg-[#16A34A] mb-2.5" />
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#16A34A]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#15803D]">
                      {item.tag}
                    </span>
                    <h3 className="mt-1 font-heading text-base font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHERE WE WORK & WHAT WE WILL BE (Positions & Industries) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block border-b-2 border-[#16A34A] pb-0.5 text-xs font-heading font-bold uppercase tracking-wider text-[#15803D]">
            Where We Work &amp; Roles
          </span>
          <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
            Positions You Step Into &amp; Industries You Join
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3.5">
              <Briefcase className="h-5 w-5 text-[#16A34A]" />
              <h3 className="font-heading text-base font-bold text-[#0F172A]">
                Target Job Positions
              </h3>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {WHERE_WE_WORK.positions.map((role, i) => (
                <div
                  key={role}
                  className="flex items-center gap-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200/70 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#0F172A]"
                >
                  <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 font-mono text-[11px] font-bold text-[#15803D]">
                    0{i + 1}
                  </span>
                  <span>{role}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3.5">
              <Building2 className="h-5 w-5 text-[#16A34A]" />
              <h3 className="font-heading text-base font-bold text-[#0F172A]">
                Industries &amp; Workplaces
              </h3>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {WHERE_WE_WORK.industries.map((industry) => (
                <div
                  key={industry}
                  className="flex items-center gap-2.5 rounded-xl bg-[#F0FDF4]/60 border border-[#16A34A]/20 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#0F172A]"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#16A34A]" />
                  <span>{industry}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. MENTORS (Score Pill Badges Inspired by Reference Tool Cards) */}
      <section className="bg-[#F8FAFC] border-y border-slate-200/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block border-b-2 border-[#16A34A] pb-0.5 text-xs font-heading font-bold uppercase tracking-wider text-[#15803D]">
                Mentors
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Faculty Guiding Your Progress
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1 text-xs font-heading font-bold text-[#16A34A] hover:underline"
            >
              <span>About Zeelead</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {MENTORS.map((mentor) => (
              <div
                key={mentor.name}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F0FDF4] border border-[#16A34A]/25 font-heading text-sm font-extrabold text-[#15803D]">
                        {mentor.initials}
                      </div>
                      <div>
                        <h3 className="font-heading text-base font-bold text-[#0F172A]">
                          {mentor.name}
                        </h3>
                        <p className="text-xs font-medium text-slate-500">
                          {mentor.role}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#16A34A] px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                      {mentor.score}
                    </span>
                  </div>

                  <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-600">
                    {mentor.bio}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3 text-[11px] font-semibold text-[#15803D]">
                  {mentor.focus}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CERTIFICATIONS YOU GET + 7. WHAT ELSE WE PROVIDE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#15803D]">
            <Award className="h-4 w-4 text-[#16A34A]" />
            <span>Certifications You Get</span>
          </div>
          <h2 className="font-heading text-2xl font-extrabold text-[#0F172A]">
            Credentials &amp; Portfolio Proof
          </h2>

          <div className="space-y-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
              >
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#0F172A]">
                      {cert.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#16A34A] mt-0.5">
                      {cert.issuer}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {cert.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5 lg:col-span-6">
          <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#15803D]">
            <Layers className="h-4 w-4 text-[#16A34A]" />
            <span>What Else We Provide</span>
          </div>
          <h2 className="font-heading text-2xl font-extrabold text-[#0F172A]">
            Added Support Beyond Classes
          </h2>

          <div className="rounded-2xl border border-[#16A34A]/25 bg-[#F0FDF4]/60 p-6 space-y-3">
            {WHAT_ELSE_WE_PROVIDE.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                <span className="font-medium text-[#0F172A]">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OUR ENVIRONMENT, INFRASTRUCTURE & EVENTS */}
      <section className="bg-[#F8FAFC] border-y border-slate-200/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <span className="inline-block border-b-2 border-[#16A34A] pb-0.5 text-xs font-heading font-bold uppercase tracking-wider text-[#15803D]">
              Environment, Infra &amp; Events
            </span>
            <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
              Campus Spaces &amp; Student Activities
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CAMPUS_ENVIRONMENT.map((env) => (
              <div
                key={env.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#DCFCE7] px-3 py-0.5 text-[11px] font-bold text-[#15803D]">
                    {env.tag}
                  </span>
                  <h3 className="mt-3 font-heading text-base font-bold text-[#0F172A]">
                    {env.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                    {env.desc}
                  </p>
                </div>
                <Users className="mt-4 h-4 w-4 text-[#16A34A]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#15803D]">
          <HelpCircle className="h-4 w-4 text-[#16A34A]" />
          <span>FAQ</span>
        </div>
        <h2 className="mt-1.5 font-heading text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
          Frequently Asked Questions
        </h2>

        <div className="mt-7 space-y-2.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? "border-[#16A34A] bg-[#F0FDF4]/40"
                    : "border-slate-200 bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <span className="font-heading text-sm sm:text-base font-bold text-[#0F172A]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#16A34A] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#16A34A]/15 px-5 py-3.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. ADMISSIONS & COUNSELLING CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#16A34A]/25 bg-[#F0FDF4] p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-block rounded-full bg-white border border-[#16A34A]/30 px-3 py-1 text-xs font-bold text-[#15803D]">
                Admissions &amp; Counselling
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Ready to Start Your Management Journey?
              </h2>
              <p className="max-w-xl text-sm text-slate-600">
                Connect with our Manjeri admissions desk for batch dates, fee
                details, and one-on-one course guidance.
              </p>

              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3 text-xs">
                <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white p-3">
                  <Phone className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <div>
                    <p className="text-slate-500">Phone</p>
                    <p className="font-semibold text-[#0F172A]">
                      +91 62359 99666
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white p-3">
                  <MessageCircle className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <div>
                    <p className="text-slate-500">WhatsApp</p>
                    <p className="font-semibold text-[#0F172A]">
                      +91 62359 99666
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200 bg-white p-3">
                  <Mail className="h-4 w-4 text-[#16A34A] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-slate-500">Email</p>
                    <p className="truncate font-semibold text-[#0F172A]">
                      admissions@zeelead.in
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <Link
                href="/contact"
                className="inline-flex w-full sm:w-auto lg:w-64 items-center justify-center gap-2 rounded-full bg-[#16A34A] hover:bg-[#15803D] px-5 py-3.5 text-sm font-heading font-bold text-white shadow-md transition-colors"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href="https://wa.me/916235999666?text=Hi%20Zeelead%2C%20I%20would%20like%20to%20know%20more%20about%20the%20Management%20%26%20Business%20Administration%20course."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto lg:w-64 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white hover:bg-slate-50 px-5 py-3.5 text-sm font-heading font-bold text-[#0F172A] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}