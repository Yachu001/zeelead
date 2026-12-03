"use client";

import { useState } from "react";
import {
  Wrench,
  Cpu,
  Smartphone,
  Laptop,
  Microscope,
  CheckCircle2,
  ChevronDown,
  Phone,
  MessageCircle,
  Mail,
  Sparkles,
  Clock,
  GraduationCap,
  Calendar,
  ArrowRight,
  ShieldCheck,
  Briefcase,
  Layers,
  HelpCircle,
  MapPin,
} from "lucide-react";

const SYLLABUS_MODULES = [
  {
    num: "01",
    title: "Electronics Fundamentals",
    duration: "Weeks 1–3",
    topics: [
      "Voltage, current, resistance, continuity & circuit behavior",
      "SMD resistors, capacitors, inductors, diodes, MOSFETs & ICs",
      "Schematic & boardview reading + fault isolation logic",
    ],
  },
  {
    num: "02",
    title: "Mobile Hardware Repair",
    duration: "Weeks 4–8",
    topics: [
      "Display assemblies, touch digitizers, batteries & charging flexes",
      "Charging IC, backlight, audio, camera & network section diagnostics",
      "Safe teardown, adhesive removal, waterproofing & reassembly",
    ],
  },
  {
    num: "03",
    title: "Mobile Software",
    duration: "Weeks 9–11",
    topics: [
      "Android & iOS architecture, boot states & diagnostic modes",
      "Firmware flashing, partition management & system recovery",
      "Backup, data preservation workflows & post-repair testing",
    ],
  },
  {
    num: "04",
    title: "Laptop Hardware",
    duration: "Weeks 12–16",
    topics: [
      "Laptop disassembly, hinges, LCD panels, keyboards & cooling systems",
      "RAM, NVMe/SSD storage, battery health & DC jack servicing",
      "Thermal paste application, airflow optimization & stress testing",
    ],
  },
  {
    num: "05",
    title: "Chip-Level Repair",
    duration: "Weeks 17–21",
    topics: [
      "Motherboard power rails, short-circuit detection & thermal checks",
      "Micro-soldering under stereo microscope & hot air rework",
      "BIOS/UEFI flashing, IC reballing & board-level restoration",
    ],
  },
  {
    num: "06",
    title: "Customer Service and Business",
    duration: "Weeks 22–24",
    topics: [
      "Intake inspection, transparent fault estimates & customer updates",
      "Spare parts sourcing, quality checks & warranty handling",
      "Setting up & running a reliable repair bench or service shop",
    ],
  },
];

const TOOLS_GROUPS = [
  {
    category: "Bench",
    items: [
      "Soldering Station",
      "Hot Air Rework",
      "Precision Screwdrivers",
      "Microscope",
    ],
  },
  {
    category: "Testing",
    items: [
      "Multimeter",
      "DC Power Supply",
      "Battery Tester",
      "POST Card",
    ],
  },
  {
    category: "Technologies",
    items: [
      "Android",
      "iOS Basics",
      "Windows",
      "BIOS/UEFI",
      "Schematics",
    ],
  },
];

const CAREER_ROLES = [
  "Mobile Repair Technician",
  "Laptop Service Engineer",
  "Chip-Level Specialist",
  "Technical Support Executive",
  "Spare Parts & Sales",
  "Own Repair Business",
];

const SKILLS_IMPROVED = [
  "Fault diagnosis",
  "Micro soldering",
  "Circuit reading",
  "Problem solving",
  "Attention to detail",
  "Hand precision",
  "Customer communication",
  "Time management",
  "Business basics",
];

const HIGHLIGHTS = [
  {
    title: "Practical-First Learning",
    desc: "Every concept is paired with live bench diagnostics and real device fault-finding rather than passive theory.",
  },
  {
    title: "Offline & Online Options",
    desc: "Train hands-on at our Manjeri lab or join guided live sessions with structured practical assignments.",
  },
  {
    title: "Guided Lab Work",
    desc: "Step-by-step trainer supervision while working with soldering stations, meters, power supplies, and boards.",
  },
  {
    title: "Course Certificate",
    desc: "Earn a Zeelead course completion certificate upon finishing practical lab milestones and assessments.",
  },
];

const FAQS = [
  {
    q: "Do I need previous electronics or repair experience?",
    a: "No prior repair experience is required. We start from electronics basics, component identification, and safe tool handling before moving into board-level diagnostics.",
  },
  {
    q: "What are the duration, next batch date, and fee details?",
    a: "The program runs for 6 months (open to 10th, Plus Two, or above) with the next intake starting soon. Exact batch dates and fee/installment options are shared directly during counselling.",
  },
  {
    q: "How does online study work for a practical tech course?",
    a: "Online learners attend live guided sessions on schematics, diagnostics, and software workflows alongside structured home/bench tasks, with campus lab sessions available for hands-on practice.",
  },
  {
    q: "Do I need to buy my own tools or tool kit?",
    a: "All essential lab instruments—soldering stations, hot air rework, microscopes, multimeters, DC power supplies, battery testers, and POST cards—are provided at the campus lab during training.",
  },
  {
    q: "Will I receive a certificate after completing the course?",
    a: "Yes. Learners receive a Zeelead course certificate upon completing the modules, practical lab tasks, and final skill evaluation.",
  },
];

const ENROLL_STEPS = [
  {
    step: "01",
    title: "Enquire",
    desc: "Reach out by call, WhatsApp, or enquiry form and select your preferred Offline or Online mode.",
  },
  {
    step: "02",
    title: "Counselling",
    desc: "Speak with an advisor to review eligibility, lab structure, batch timings, and career goals.",
  },
  {
    step: "03",
    title: "Register",
    desc: "Submit basic ID/qualification details and complete the admission & fee process with our team.",
  },
  {
    step: "04",
    title: "Start Learning",
    desc: "Begin hands-on lab and module sessions from Day 1 with guided mentor support.",
  },
];

export function TechCoursePageDesignPreview() {
  const [mode, setMode] = useState<"Offline" | "Online">("Offline");
  const [openModule, setOpenModule] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased selection:bg-[#2563EB] selection:text-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#090D16] text-white border-b border-blue-500/20">
        {/* Electric Blue Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#2563EB]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Course Name, Badge, Brief, Mode Switch, CTAs */}
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/40 bg-[#2563EB]/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
                <Sparkles className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span>100% practical-based</span>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                  Zeelead Tech School • Hardware &amp; Diagnostics
                </p>
                <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[52px] leading-[1.08]">
                  Mobile &amp; Laptop{" "}
                  <span className="bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#93C5FD] bg-clip-text text-transparent">
                    Service Technician
                  </span>
                </h1>
                <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
                  Master real-world smartphone and laptop servicing—from
                  electronics basics and schematic reading to micro-soldering,
                  software recovery, and repair shop operations.
                </p>
              </div>

              {/* Offline / Online Switch */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Learning Mode:
                </span>
                <div className="inline-flex rounded-full border border-blue-400/30 bg-[#111827] p-1">
                  {(["Offline", "Online"] as const).map((tab) => {
                    const active = mode === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setMode(tab)}
                        className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? "bg-[#2563EB] text-white shadow-md shadow-blue-600/30"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs text-blue-300/90">
                  {mode === "Offline"
                    ? "Hands-on lab benches at Manjeri Campus"
                    : "Live guided sessions + practical bench tasks"}
                </span>
              </div>

              {/* Primary & Secondary Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition-colors"
                >
                  <span>Enquire now</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#syllabus"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-400/35 bg-[#111827] hover:bg-blue-950/60 px-6 py-3.5 text-sm font-semibold text-blue-100 transition-colors"
                >
                  <span>View syllabus</span>
                </a>
              </div>
            </div>

            {/* Right Column: Technical Bench Illustration Panel */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border border-blue-400/30 bg-gradient-to-br from-[#111E36] via-[#0E172A] to-[#090D16] p-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-blue-500/20 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-300">
                      Diagnostic Bench Preview ({mode})
                    </span>
                  </div>
                  <span className="rounded-md bg-[#2563EB]/20 px-2.5 py-1 text-[11px] font-bold text-blue-200">
                    LAB READY
                  </span>
                </div>

                {/* Stylized Tech Illustration Grid */}
                <div className="mt-5 grid grid-cols-2 gap-3.5">
                  <div className="rounded-2xl border border-blue-500/25 bg-[#090D16]/80 p-4 space-y-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#60A5FA]">
                      <Smartphone className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-bold text-white">
                      Mobile Servicing
                    </p>
                    <p className="text-[11px] text-slate-400 leading-snug">
                      Display, power rails, IC &amp; OS recovery
                    </p>
                  </div>

                  <div className="rounded-2xl border border-blue-500/25 bg-[#090D16]/80 p-4 space-y-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#60A5FA]">
                      <Laptop className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-bold text-white">
                      Laptop &amp; BIOS Lab
                    </p>
                    <p className="text-[11px] text-slate-400 leading-snug">
                      Motherboard faults, thermals &amp; UEFI
                    </p>
                  </div>

                  <div className="rounded-2xl border border-blue-500/25 bg-[#090D16]/80 p-4 space-y-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#60A5FA]">
                      <Microscope className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-bold text-white">
                      Micro-Soldering
                    </p>
                    <p className="text-[11px] text-slate-400 leading-snug">
                      Precision rework &amp; schematic tracing
                    </p>
                  </div>

                  <div className="rounded-2xl border border-blue-500/25 bg-[#090D16]/80 p-4 space-y-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#60A5FA]">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-bold text-white">
                      Shop &amp; Client Care
                    </p>
                    <p className="text-[11px] text-slate-400 leading-snug">
                      Diagnosis reports, parts &amp; workflows
                    </p>
                  </div>
                </div>

                {/* Schematic Pulse Bar */}
                <div className="mt-5 flex items-center justify-between rounded-2xl border border-blue-500/20 bg-[#2563EB]/10 px-4 py-3 text-xs">
                  <span className="font-semibold text-blue-200">
                    Selected Track: {mode} Mode
                  </span>
                  <span className="font-mono text-[11px] text-[#60A5FA]">
                    6 MODULES • LAB FOCUSED
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK OVERVIEW STRIP (Duration, Eligibility, Next Batch Date, Real Photo) */}
      <section className="mx-auto max-w-7xl px-4 -mt-8 relative z-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-blue-200/80 bg-white shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Real Lab Photo */}
            <div className="relative min-h-[240px] lg:col-span-5">
              <img
                src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85"
                alt="Technician inspecting hardware on a practical lab bench"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090D16]/75 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-3 py-1 text-xs font-bold text-white shadow">
                <MapPin className="h-3.5 w-3.5" />
                <span>Manjeri Campus Lab</span>
              </span>
            </div>

            {/* Duration, Eligibility, Next Batch Date */}
            <div className="grid grid-cols-1 divide-y divide-slate-100 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-7">
              <div className="flex flex-col justify-center p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  <Clock className="h-4 w-4" />
                  <span>Duration</span>
                </div>
                <p className="mt-2 text-2xl font-extrabold text-[#0F172A]">
                  6 Months
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Structured daily/scheduled practical lab &amp; theory blocks
                </p>
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  <GraduationCap className="h-4 w-4" />
                  <span>Eligibility</span>
                </div>
                <p className="mt-2 text-xl font-extrabold text-[#0F172A] leading-snug">
                  10th / Plus Two or Above
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Open to beginners &amp; career switchers—no prior tech degree needed
                </p>
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-7 bg-blue-50/50">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  <Calendar className="h-4 w-4" />
                  <span>Next Batch Date</span>
                </div>
                <p className="mt-2 text-xl font-extrabold text-[#0F172A]">
                  Upcoming Intake
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Admissions open • Confirm exact batch date with counselling
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW TO GET ENROLLED */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            Admission Steps
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            How to Get Enrolled
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Simple four-step admission process with clear guidance on documents
            and fee options.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ENROLL_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-[#2563EB]/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-xs font-extrabold text-white">
                  {item.step}
                </span>
                {idx < ENROLL_STEPS.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 text-blue-400 lg:block" />
                )}
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Documents & Fee Process Note */}
        <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-blue-200/80 bg-blue-50/60 p-5 sm:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              Documents Required
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-700">
              Valid ID proof, passport-size photographs, and basic qualification
              copy (10th / Plus Two / Degree as applicable).
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
              Fee Process
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-700">
              Transparent admission fee structure shared during counselling, with
              guided registration and flexible batch payment options.
            </p>
          </div>
        </div>
      </section>

      {/* 4. CAREER SCOPE */}
      <section className="bg-[#090D16] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                Where This Leads
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Career Scope
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Practical hardware and software servicing skills open doors across
                service centers, retail operations, and independent repair work.
              </p>
            </div>
            <Briefcase className="h-8 w-8 text-[#3B82F6] shrink-0" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAREER_ROLES.map((role, i) => (
              <div
                key={role}
                className="flex items-center gap-3.5 rounded-2xl border border-blue-500/25 bg-[#111827] p-4 hover:border-[#3B82F6] transition-colors"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/20 font-mono text-xs font-bold text-[#60A5FA]">
                  0{i + 1}
                </span>
                <span className="text-sm font-bold text-white">{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SYLLABUS BRIEF */}
      <section id="syllabus" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            Curriculum Overview
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            Syllabus Brief
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Six structured modules taking you from foundational electronics to
            board-level diagnostics and repair business operations.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {SYLLABUS_MODULES.map((mod, idx) => {
            const isOpen = openModule === idx;
            return (
              <div
                key={mod.num}
                className={`overflow-hidden rounded-2xl border bg-white transition-all ${
                  isOpen
                    ? "border-[#2563EB] shadow-md shadow-blue-600/5"
                    : "border-slate-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenModule(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/10 font-mono text-xs font-extrabold text-[#2563EB]">
                      {mod.num}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#0F172A] sm:text-lg">
                        {mod.num}. {mod.title}
                      </h3>
                      <p className="text-xs text-slate-500">{mod.duration}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#2563EB] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-blue-50/30 px-5 py-4 pl-16 sm:pl-18">
                    <ul className="space-y-2">
                      {mod.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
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
      </section>

      {/* 6. TOOLS AND TECHNOLOGIES */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Lab Equipment &amp; Stack
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Tools and Technologies
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Real bench instruments, testing meters, and system technologies
                used during practical sessions.
              </p>
            </div>
            <Wrench className="h-7 w-7 text-[#2563EB]" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TOOLS_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-blue-200/70 bg-[#F8FAFC] p-6"
              >
                <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                  <Layers className="h-4 w-4 text-[#2563EB]" />
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                    {group.category}
                  </h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] shadow-2xs"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SKILLS YOU IMPROVE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            Technical &amp; Workplace Growth
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            Skills You Improve
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Core capabilities built through guided lab practice and real-world
            service workflows.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          {SKILLS_IMPROVED.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/25 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] shadow-2xs hover:border-[#2563EB] hover:bg-blue-50/50 transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
              <span>{skill}</span>
            </span>
          ))}
        </div>
      </section>

      {/* 8. COURSE HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-blue-200/80 bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/50 p-6 sm:p-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            <ShieldCheck className="h-4 w-4" />
            <span>Why This Course Stands Out</span>
          </div>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            Course Highlights
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs"
              >
                <h3 className="text-base font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#2563EB]">
            <HelpCircle className="h-4 w-4" />
            <span>Common Questions</span>
          </div>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-7 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer"
                  >
                    <span className="text-sm font-bold text-[#0F172A] sm:text-base">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#2563EB] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-200/80 bg-white px-4 py-3.5 sm:px-5 text-xs sm:text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. CONTACT */}
      <section id="contact" className="bg-[#090D16] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-blue-500/30 bg-gradient-to-r from-[#111E36] via-[#0F172A] to-[#111827] p-6 sm:p-10 shadow-2xl">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-7">
                <span className="inline-block rounded-full bg-[#2563EB]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
                  Admissions &amp; Counselling
                </span>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Talk to Our Admissions Team
                </h2>
                <p className="max-w-xl text-sm text-slate-300">
                  Have questions about batch timings, fee options, or whether
                  this course fits your goals? Connect with us directly.
                </p>

                <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3 text-xs">
                  <div className="flex items-center gap-2.5 rounded-xl border border-blue-500/20 bg-[#090D16]/70 p-3">
                    <Phone className="h-4 w-4 text-[#60A5FA] shrink-0" />
                    <div>
                      <p className="text-slate-400">Phone</p>
                      <p className="font-semibold text-white">+91 62359 99666</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl border border-blue-500/20 bg-[#090D16]/70 p-3">
                    <MessageCircle className="h-4 w-4 text-[#60A5FA] shrink-0" />
                    <div>
                      <p className="text-slate-400">WhatsApp</p>
                      <p className="font-semibold text-white">+91 62359 99666</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl border border-blue-500/20 bg-[#090D16]/70 p-3">
                    <Mail className="h-4 w-4 text-[#60A5FA] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-slate-400">Email</p>
                      <p className="truncate font-semibold text-white">
                        admissions@zeelead.in
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <a
                  href="/contact"
                  className="inline-flex w-full sm:w-auto lg:w-64 items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition-colors"
                >
                  <span>Counselling request</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="https://wa.me/916235999666?text=Hi%20Zeelead%2C%20I%20would%20like%20to%20know%20more%20about%20the%20Mobile%20%26%20Laptop%20Service%20Technician%20course."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto lg:w-64 items-center justify-center gap-2 rounded-xl border border-blue-400/35 bg-[#090D16] hover:bg-blue-950/60 px-5 py-3.5 text-sm font-semibold text-blue-100 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#60A5FA]" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="/contact"
                  className="inline-flex w-full sm:w-auto lg:w-64 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-200 transition-colors"
                >
                  <span>Go to Contact Page</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}