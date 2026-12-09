"use client";

import { FormEvent, useState } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  GraduationCap,
  Layers,
  MapPin,
  MessageCircle,
  Monitor,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { CourseOverviewMarqueeSection } from "./CourseOverviewMarqueeSection";
import TechHeroSection from "./TechHeroSection";
import { TechOurCourse } from "./TechOurCourse";
import { PhoneCourseCarouselSection } from "./PhoneCourseCarouselSection";
import { TechAdmission } from "./TechAdmission";
import { TechMentors } from "./TechMentors";
import { SkillsBenefitsSection } from "./SkillsBenefitsSection";
import { QuadShowcaseSection } from "./QuadShowcaseSection";
import TechSkillsSection from "./TechSkillsSection";

/**
 * DUMMY CONTENT — Move this object/types into `data/mobileCourse.ts` when wiring Payload CMS.
 * Target Launch Context: Educational institute launching in 2027 (placeholder/dummy data).
 */
const MOBILE_COURSE_DATA = {
  placeholderNav: {
    brand: "NEXTGEN ACADEMY",
    tag: "2027 LAUNCH • PLACEHOLDER NAV",
    links: [
      { label: "Quick Facts", href: "#quick-facts" },
      { label: "Syllabus", href: "#syllabus" },
      { label: "Careers", href: "#careers" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  placeholderFooter: {
    brand: "NEXTGEN ACADEMY",
    note: "Placeholder footer — replace with shared site footer.",
    copyright: "© 2027 NextGen Academy (Dummy Content). All rights reserved.",
  },
  hero: {
    sticker: "2027 INTAKE • HANDS-ON LAB",
    courseName: "MOBILE & LAPTOP TECHNOLOGY",
    overview:
      "Practical diagnostics, component-level servicing, OS recovery, and bench workflows for aspiring hardware technicians—built for our 2027 campus & hybrid launch.",
    studentCutoutPng:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85",
    studentAlt: "Cut-out placeholder photo of a student in a technical training program",
    primaryCta: "Enquire Now",
    secondaryCta: "View Syllabus",
  },
  marqueeItems: [
    "CHIP-LEVEL DIAGNOSTICS",
    "6-MONTH PRACTICAL TRACK",
    "ONLINE & LAB MODES",
    "COURSE COMPLETION CERTIFICATE",
    "SCHEMATIC & BOARDVIEW READING",
    "2027 LAUNCH COHORT",
  ],
  quickFacts: [
    {
      label: "Duration",
      value: "6 Months",
      detail: "Structured weekly lab & theory sprints",
      icon: "clock" as const,
    },
    {
      label: "Mode",
      value: "Offline / Online",
      detail: "Campus bench labs & guided live sessions",
      icon: "mode" as const,
    },
    {
      label: "Eligibility",
      value: "10th / +2 / Any Stream",
      detail: "Beginner-friendly, no prior repair background needed",
      icon: "eligibility" as const,
    },
    {
      label: "Batch Start",
      value: "2027 Cohort",
      detail: "Early enquiries open for upcoming 2027 batches",
      icon: "start" as const,
    },
  ],
  timelineModules: [
    {
      step: "01",
      period: "WEEKS 1–4",
      title: "Electronics & Circuit Foundations",
      summary:
        "Measure voltage, current, and resistance accurately; read schematics and identify SMD faults safely.",
      deliverables: ["Multimeter lab drills", "Component fault log"],
    },
    {
      step: "02",
      period: "WEEKS 5–10",
      title: "Smartphone Hardware & Display Servicing",
      summary:
        "Handle display assemblies, batteries, charging flexes, cameras, and power rail checks with precision.",
      deliverables: ["Teardown & reassembly checklist", "Power-rail diagnostic sheet"],
    },
    {
      step: "03",
      period: "WEEKS 11–14",
      title: "Mobile Software, Flashing & Diagnostics",
      summary:
        "Work with Android & iOS system states, diagnostic utilities, firmware flashing, and data-safe workflows.",
      deliverables: ["Firmware recovery workflow", "Pre/post-service QA report"],
    },
    {
      step: "04",
      period: "WEEKS 15–19",
      title: "Laptop Hardware & Thermal Architecture",
      summary:
        "Service motherboards, RAM, NVMe storage, keyboards, hinges, cooling fans, and thermal paste application.",
      deliverables: ["Thermal stress benchmark", "Hardware upgrade audit"],
    },
    {
      step: "05",
      period: "WEEKS 20–24",
      title: "Board-Level Rework & Service Operations",
      summary:
        "Practice hot-air/soldering station care, BIOS/UEFI basics, customer intake estimates, and shop standards.",
      deliverables: ["Capstone fault-finding bench test", "Service estimate SOP"],
    },
  ],
  studyModes: {
    Offline: {
      headline: "On-Campus Practical Bench Training",
      description:
        "Work directly at shared diagnostic benches with multimeters, DC power supplies, soldering stations, microscopes, and practice devices under trainer guidance.",
      points: [
        "Guided daily hands-on bench practice",
        "In-person trainer feedback on tool handling & safety",
        "Peer troubleshooting labs & practical checkpoints",
      ],
    },
    Online: {
      headline: "Live Guided Sessions + Structured Practice",
      description:
        "Join interactive online sessions covering schematics, diagnostic logic, software workflows, and step-by-step home/bench assignments with scheduled lab reviews.",
      points: [
        "Live instructor-led schematic & fault walkthroughs",
        "Recorded session recaps & weekly practical tasks",
        "Clear milestone reviews before advancing modules",
      ],
    },
  },
  skillsBento: {
    coreSkills: [
      {
        title: "Board & Component Fault Finding",
        desc: "Isolate shorts, power issues, and hardware faults methodically instead of guessing parts.",
      },
      {
        title: "Smartphone & Laptop Servicing",
        desc: "Safe disassembly, display/battery/storage servicing, thermal care, and clean reassembly.",
      },
      {
        title: "OS & Diagnostic Workflows",
        desc: "Structured software troubleshooting, system checks, and post-repair verification.",
      },
    ],
    addedBenefits: [
      {
        title: "Schematic & Boardview Literacy",
        desc: "Read block diagrams and test points with greater speed and confidence.",
      },
      {
        title: "Customer Communication & Estimates",
        desc: "Explain technical issues clearly and prepare transparent service notes.",
      },
      {
        title: "Workshop Safety & Tool Discipline",
        desc: "ESD awareness, safe heat/tool habits, and organized bench routines.",
      },
      {
        title: "Capstone Bench Evaluation",
        desc: "Complete practical diagnostic tasks reviewed by course mentors.",
      },
    ],
  },
  careerPaths: {
    disclaimer:
      "Career paths shown below reflect common roles in the electronics service ecosystem—course completion builds practical skills and does not guarantee employment or placement.",
    roles: [
      {
        role: "Mobile Service Technician",
        focus: "Smartphone hardware & software diagnostics at service counters.",
      },
      {
        role: "Laptop Support Technician",
        focus: "Notebook hardware servicing, upgrades, thermals & OS support.",
      },
      {
        role: "Junior Board-Level Assistant",
        focus: "Assisted diagnostics, component testing & rework preparation.",
      },
      {
        role: "Technical Helpdesk / QA Executive",
        focus: "Device intake inspection, fault logging & quality verification.",
      },
      {
        role: "Parts & Accessories Specialist",
        focus: "Identifying compatible components, batteries, screens & tools.",
      },
      {
        role: "Independent Repair Bench (Future)",
        focus: "Foundational service & client-care habits for small repair setups.",
      },
    ],
    industries: [
      "Authorized & Multi-Brand Service Centers",
      "IT & Laptop Repair Workshops",
      "Retail Electronics & Refurbish Labs",
      "Corporate IT & Device Support Desks",
      "Spare Parts & Hardware Distributors",
    ],
  },
  environment: [
    {
      title: "Dedicated Repair & Diagnostic Benches",
      caption: "Dummy photo — organized stations for hands-on hardware practice.",
      image:
        "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=85",
    },
    {
      title: "Electronics & Circuit Testing Zone",
      caption: "Dummy photo — multimeters, power supplies & circuit inspection.",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85",
    },
    {
      title: "Collaborative Mentor & Lab Space",
      caption: "Dummy photo — small-group guidance and practical review sessions.",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=85",
    },
  ],
  mentors: [
    {
      name: "Arjun Krishnan (Dummy)",
      role: "Lead Hardware & Diagnostics Mentor",
      expertise: "Motherboard fault tracing, power rails & lab safety",
      photo:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=85",
    },
    {
      name: "Neha Pillai (Dummy)",
      role: "Mobile Systems & Servicing Mentor",
      expertise: "Smartphone servicing, display/battery care & OS recovery",
      photo:
        "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=85",
    },
    {
      name: "Fazil Rahman (Dummy)",
      role: "Laptop & Lab Operations Mentor",
      expertise: "Laptop hardware, thermal systems & structured bench SOPs",
      photo:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=85",
    },
  ],
  certifications: [
    {
      badge: "CERTIFICATE 01",
      title: "Course Completion Certificate",
      issuer: "NextGen Academy (Dummy)",
      desc: "Awarded upon completing core modules, attendance/participation milestones, and practical lab evaluations.",
    },
    {
      badge: "PRACTICAL RECORD",
      title: "Lab Skill & Diagnostic Assessment Summary",
      issuer: "Department of Mobile & Laptop Tech (Dummy)",
      desc: "Documents practical bench exercises, troubleshooting habits, and module completion for your personal portfolio.",
    },
  ],
  admissionSteps: [
    {
      num: "01",
      title: "Submit Enquiry",
      desc: "Fill out the enquiry form or message on WhatsApp with your preferred Offline or Online learning mode.",
    },
    {
      num: "02",
      title: "Attend Counselling Call",
      desc: "Speak with an admissions advisor to clarify eligibility, 2027 batch schedules, tools, and fee details.",
    },
    {
      num: "03",
      title: "Complete Registration",
      desc: "Share basic qualification details and confirm your seat under the guided registration process.",
    },
    {
      num: "04",
      title: "Start 2027 Batch",
      desc: "Receive onboarding details, orientation schedule, and module kick-off guidance ahead of batch start.",
    },
  ],
  faqs: [
    {
      q: "Do I need prior repair or electronics experience to join?",
      a: "No. The curriculum starts from basic electronics and safe tool handling before progressing into mobile and laptop hardware and software workflows.",
    },
    {
      q: "Can I switch or choose between Offline and Online study?",
      a: "You can select your preferred mode during enquiry and counselling. Offline sessions focus on hands-on bench work, while Online sessions deliver live guided instruction and structured assignments.",
    },
    {
      q: "When does the program start?",
      a: "This program is designed for our upcoming 2027 launch batches. Exact cohort start dates and fee details are confirmed directly during counselling.",
    },
    {
      q: "What happens after I submit the enquiry form?",
      a: "An advisor follows up with course details, batch updates, and answers to your questions. (This demo form runs client-side validation only until connected to the backend.)",
    },
  ],
  contact: {
    phoneDisplay: "+91 90000 00000 (Dummy)",
    emailDisplay: "admissions@example-2027.edu (Dummy)",
    locationDisplay: "Campus & Hybrid Cohort — 2027 Launch",
    whatsappNumber: "919000000000",
  },
};


export function TechCoursePageDesignPreview() {
  const [studyMode, setStudyMode] = useState<"Offline" | "Online">("Offline");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Enquiry form state (client-side validation only)
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [mode, setMode] = useState<"Offline" | "Online">("Offline");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    mode: string;
  } | null>(null);

  const handleEnquirySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedData(null);

    const trimmedName = name.trim();
    const digitsOnlyPhone = phone.replace(/\D/g, "");
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setFormError("Please enter your full name (at least 2 characters).");
      return;
    }
    if (digitsOnlyPhone.length < 7) {
      setFormError("Please enter a valid phone or WhatsApp number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    setFormError(null);

    // TODO: Connect to backend API / Payload CMS lead endpoint (client-side validation only)
    setSubmittedData({ name: trimmedName, mode });
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  const whatsappPrefillUrl = `https://wa.me/${
    MOBILE_COURSE_DATA.contact.whatsappNumber
  }?text=${encodeURIComponent(
    `Hello, I would like to enquire about the Mobile & Laptop Technology course (${mode} mode) for 2027.`
  )}`;

  const activeStudy = MOBILE_COURSE_DATA.studyModes[studyMode];

  return (
    <div
      style={
        {
          "--brand-blue": "#3155ff",
          "--brand-lime": "#c8ff3d",
          "--brand-offwhite": "#F5F4ef",
          "--brand-ink": "#101010",
          fontFamily: '"Inter", sans-serif',
        } as React.CSSProperties
      }
      className="min-h-screen bg-[var(--brand-offwhite)] text-[var(--brand-ink)] antialiased selection:bg-[var(--brand-lime)] selection:text-[var(--brand-ink)]"
    >
      {/* Display font helper ("Unbounded") + motion/marquee rules */}
      <style>{`
        .font-display-unbounded {
          font-family: "Unbounded", system-ui, sans-serif;
          font-weight: 900;
          text-transform: uppercase;
        }
        @keyframes course-marquee-scroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-course-marquee {
          display: flex;
          width: max-content;
          animation: course-marquee-scroll 24s linear infinite;
        }
        .marquee-wrapper:hover .animate-course-marquee {
          animation-play-state: paused;
        }
        @keyframes gentle-float-in {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-gentle-in {
          animation: gentle-float-in 0.55s ease-out both;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-course-marquee,
          .animate-gentle-in {
            animation: none !important;
          }
        }
      `}</style>

     

      <main>
        {/* 1. HERO SECTION — ELECTRIC BLUE (#2410E8) */}
        <TechHeroSection />
        <TechOurCourse />
        <TechAdmission />
        <TechMentors />
        <TechSkillsSection />

        
        <section
          aria-labelledby="course-hero-heading"
          className="relative overflow-hidden bg-[var(--brand-blue)] text-[var(--brand-offwhite)] pt-25 sm:pt-24 lg:pt-29"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              {/* Left / Overlapping Headline & CTAs */}
              <div className="relative z-20 space-y-6 pb-8 sm:pb-12 lg:col-span-8 lg:pb-16 animate-gentle-in">
                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-lime)] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand-ink)] shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{MOBILE_COURSE_DATA.hero.sticker}</span>
                </div>

                <h1
                  id="course-hero-heading"
                  className="font-display-unbounded text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight text-[var(--brand-offwhite)]"
                >
                  {MOBILE_COURSE_DATA.hero.courseName}
                </h1>

                <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[var(--brand-offwhite)]/90">
                  {MOBILE_COURSE_DATA.hero.overview}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <a
                    href="#syllabus"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-lime)] px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[var(--brand-ink)] hover:bg-[var(--brand-offwhite)] transition-colors"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>{MOBILE_COURSE_DATA.hero.secondaryCta}</span>
                  </a>

                  <a
                    href="#enquire"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--brand-offwhite)] bg-transparent px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[var(--brand-offwhite)] hover:bg-[var(--brand-offwhite)] hover:text-[var(--brand-blue)] transition-colors"
                  >
                    <span>{MOBILE_COURSE_DATA.hero.primaryCta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Cut-out Student Photo: Below headline on mobile, overlapping letters on desktop */}
              <div className="relative z-10 flex justify-center lg:col-span-4 lg:-ml-20 xl:-ml-28 self-end">
                <div className="relative w-64 sm:w-80 lg:w-[410px] rounded-t-3xl lg:rounded-none overflow-hidden">
                  <img
                    src={MOBILE_COURSE_DATA.hero.studentCutoutPng}
                    alt={MOBILE_COURSE_DATA.hero.studentAlt}
                    className="block h-72 sm:h-88 lg:h-[460px] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
          

        {/* 2. TILTED LIME MARQUEE BAND — LIME (#CCFF00) ON INK (#0B0B14) */}
        <section
          aria-label="Course highlights and certifications marquee"
          className="relative z-30 -my-3 overflow-hidden bg-[var(--brand-ink)] py-4 border-y-2 border-[var(--brand-ink)]"
        >
          <div className="marquee-wrapper -rotate-1 overflow-hidden bg-[var(--brand-lime)] py-2.5 text-[var(--brand-ink)]">
            <div className="animate-course-marquee flex items-center gap-8">
              {[...MOBILE_COURSE_DATA.marqueeItems, ...MOBILE_COURSE_DATA.marqueeItems].map(
                (label, index) => (
                  <span
                    key={`${label}-${index}`}
                    className="inline-flex items-center gap-3 font-display-unbounded text-xs sm:text-sm tracking-wide whitespace-nowrap"
                  >
                    <span>{label}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--brand-blue)]"
                    />
                  </span>
                )
              )}
            </div>
          </div>
        </section>

        {/* 3. QUICK FACTS — OFF-WHITE (#F5F5F0) */}
        <section
          id="quick-facts"
          aria-labelledby="quick-facts-heading"
          className="bg-[var(--brand-offwhite)] py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-[var(--brand-ink)] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand-lime)]">
                  At a Glance
                </span>
                <h2
                  id="quick-facts-heading"
                  className="mt-3 font-display-unbounded text-2xl sm:text-4xl text-[var(--brand-ink)]"
                >
                  QUICK FACTS
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MOBILE_COURSE_DATA.quickFacts.map((fact) => {
                const IconComp =
                  fact.icon === "clock"
                    ? Clock
                    : fact.icon === "mode"
                    ? Monitor
                    : fact.icon === "eligibility"
                    ? GraduationCap
                    : Calendar;
                return (
                  <div
                    key={fact.label}
                    className="rounded-3xl border-2 border-[var(--brand-ink)] bg-white p-6 shadow-[4px_4px_0px_#2410E8] flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-blue)]">
                        {fact.label}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-blue)] text-[var(--brand-lime)]">
                        <IconComp className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <div>
                      <p className="font-display-unbounded text-lg sm:text-xl text-[var(--brand-ink)]">
                        {fact.value}
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-[var(--brand-ink)]/75 leading-relaxed">
                        {fact.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. OUR COURSE (MODULE TIMELINE + ONLINE/OFFLINE TOGGLE) — ELECTRIC BLUE (#2410E8) */}
        <section
          id="syllabus"
          aria-labelledby="our-course-heading"
          className="bg-[var(--brand-blue)] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-[var(--brand-offwhite)]"
        >
          <div className="mx-auto max-w-7xl space-y-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="space-y-3">
                <span className="inline-block rounded-full bg-[var(--brand-lime)] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand-ink)]">
                  Curriculum &amp; Format
                </span>
                <h2
                  id="our-course-heading"
                  className="font-display-unbounded text-2xl sm:text-4xl lg:text-5xl text-[var(--brand-offwhite)]"
                >
                  OUR COURSE
                </h2>
              </div>

              {/* Online / Offline Toggle */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--brand-lime)]">
                  How You Will Study — Select Mode:
                </p>
                <div
                  role="group"
                  aria-label="Study mode toggle"
                  className="inline-flex rounded-full border-2 border-[var(--brand-lime)] bg-[var(--brand-ink)] p-1"
                >
                  {(["Offline", "Online"] as const).map((option) => {
                    const selected = studyMode === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setStudyMode(option)}
                        className={`rounded-full px-5 py-2 text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                          selected
                            ? "bg-[var(--brand-lime)] text-[var(--brand-ink)]"
                            : "text-[var(--brand-offwhite)] hover:text-[var(--brand-lime)]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* "How You Will Study" Mode Panel */}
            <div className="rounded-3xl border-2 border-[var(--brand-lime)] bg-[var(--brand-ink)] p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="space-y-2 lg:col-span-7">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[var(--brand-lime)]">
                    {studyMode} Study Track
                  </span>
                  <h3 className="font-display-unbounded text-xl sm:text-2xl text-[var(--brand-offwhite)]">
                    {activeStudy.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--brand-offwhite)]/85">
                    {activeStudy.description}
                  </p>
                </div>
                <ul className="space-y-2.5 lg:col-span-5">
                  {activeStudy.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--brand-offwhite)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-lime)]"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* "What You Will Study" — Module Timeline */}
            <div className="space-y-5">
              <h3 className="font-display-unbounded text-lg sm:text-2xl text-[var(--brand-lime)]">
                WHAT YOU WILL STUDY — MODULE TIMELINE
              </h3>

              <ol className="relative space-y-4 border-l-2 border-[var(--brand-lime)] pl-6 sm:pl-8">
                {MOBILE_COURSE_DATA.timelineModules.map((mod) => (
                  <li
                    key={mod.step}
                    className="relative rounded-3xl border-2 border-[var(--brand-offwhite)]/20 bg-[var(--brand-offwhite)] p-5 sm:p-6 text-[var(--brand-ink)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[33px] sm:-left-[41px] top-6 flex h-4 w-4 rounded-full border-2 border-[var(--brand-ink)] bg-[var(--brand-lime)]"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[var(--brand-blue)] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-lime)]">
                        Module {mod.step} • {mod.period}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {mod.deliverables.map((del) => (
                          <span
                            key={del}
                            className="rounded-full border border-[var(--brand-ink)]/25 bg-white px-3 py-0.5 text-[11px] font-semibold text-[var(--brand-ink)]"
                          >
                            {del}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h4 className="mt-3 font-display-unbounded text-base sm:text-xl text-[var(--brand-ink)]">
                      {mod.title}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--brand-ink)]/80">
                      {mod.summary}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 5. SKILLS AND ADDED BENEFITS (BENTO GRID) — OFF-WHITE (#F5F5F0) */}
        <section
          aria-labelledby="skills-heading"
          className="bg-[var(--brand-offwhite)] py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl space-y-10">
            <div className="space-y-2">
              <span className="inline-block rounded-full bg-[var(--brand-blue)] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand-lime)]">
                Capabilities &amp; Extras
              </span>
              <h2
                id="skills-heading"
                className="font-display-unbounded text-2xl sm:text-4xl lg:text-5xl text-[var(--brand-ink)]"
              >
                SKILLS &amp; ADDED BENEFITS
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Core Skills Column */}
              <div className="space-y-4 rounded-3xl border-2 border-[var(--brand-ink)] bg-[var(--brand-ink)] p-6 text-[var(--brand-offwhite)] lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display-unbounded text-base sm:text-xl text-[var(--brand-lime)]">
                    CORE TECHNICAL SKILLS
                  </h3>
                  <Wrench className="h-5 w-5 text-[var(--brand-lime)]" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-1 gap-3.5">
                  {MOBILE_COURSE_DATA.skillsBento.coreSkills.map((skill) => (
                    <div
                      key={skill.title}
                      className="rounded-2xl border border-[var(--brand-offwhite)]/15 bg-white/5 p-4"
                    >
                      <p className="text-sm font-extrabold text-[var(--brand-offwhite)]">
                        {skill.title}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[var(--brand-offwhite)]/75">
                        {skill.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Added Benefits Bento Column */}
              <div className="space-y-4 rounded-3xl border-2 border-[var(--brand-ink)] bg-white p-6 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display-unbounded text-base sm:text-xl text-[var(--brand-blue)]">
                    ADDED BENEFITS
                  </h3>
                  <Layers className="h-5 w-5 text-[var(--brand-blue)]" aria-hidden="true" />
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {MOBILE_COURSE_DATA.skillsBento.addedBenefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="rounded-2xl border border-[var(--brand-ink)]/15 bg-[var(--brand-offwhite)] p-4 flex flex-col justify-between"
                    >
                      <p className="text-sm font-extrabold text-[var(--brand-ink)]">
                        {benefit.title}
                      </p>
                      <p className="mt-1.5 text-xs text-[var(--brand-ink)]/75 leading-relaxed">
                        {benefit.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CAREER PATHS — ELECTRIC BLUE (#2410E8) */}
        <section
          id="careers"
          aria-labelledby="careers-heading"
          className="bg-[var(--brand-blue)] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-[var(--brand-offwhite)]"
        >
          <div className="mx-auto max-w-7xl space-y-10">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-block rounded-full bg-[var(--brand-lime)] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand-ink)]">
                  Roles &amp; Sectors
                </span>
                <Briefcase className="h-6 w-6 text-[var(--brand-lime)]" aria-hidden="true" />
              </div>
              <h2
                id="careers-heading"
                className="font-display-unbounded text-2xl sm:text-4xl lg:text-5xl text-[var(--brand-offwhite)]"
              >
                CAREER PATHS
              </h2>
              <p className="max-w-3xl text-xs sm:text-sm text-[var(--brand-offwhite)]/85 leading-relaxed">
                {MOBILE_COURSE_DATA.careerPaths.disclaimer}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MOBILE_COURSE_DATA.careerPaths.roles.map((item, idx) => (
                <div
                  key={item.role}
                  className="rounded-3xl border-2 border-[var(--brand-offwhite)]/20 bg-[var(--brand-offwhite)] p-5 text-[var(--brand-ink)] flex flex-col justify-between gap-3"
                >
                  <span className="inline-flex w-fit rounded-full bg-[var(--brand-ink)] px-3 py-1 text-[11px] font-extrabold text-[var(--brand-lime)]">
                    ROLE 0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display-unbounded text-sm sm:text-base text-[var(--brand-ink)]">
                      {item.role}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[var(--brand-ink)]/75">
                      {item.focus}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Industry Chips */}
            <div className="space-y-3 pt-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-lime)]">
                Relevant Industries
              </p>
              <div className="flex flex-wrap gap-2.5">
                {MOBILE_COURSE_DATA.careerPaths.industries.map((industry) => (
                  <span
                    key={industry}
                    className="rounded-full border border-[var(--brand-lime)]/60 bg-[var(--brand-ink)] px-4 py-2 text-xs font-bold text-[var(--brand-lime)]"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. LEARNING ENVIRONMENT GALLERY — OFF-WHITE (#F5F5F0) */}
        <section
          aria-labelledby="environment-heading"
          className="bg-[var(--brand-offwhite)] py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl space-y-8">
            <div className="space-y-2">
              <span className="inline-block rounded-full bg-[var(--brand-ink)] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand-lime)]">
                Lab &amp; Workspace
              </span>
              <h2
                id="environment-heading"
                className="font-display-unbounded text-2xl sm:text-4xl text-[var(--brand-ink)]"
              >
                LEARNING ENVIRONMENT
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {MOBILE_COURSE_DATA.environment.map((space) => (
                <figure
                  key={space.title}
                  className="overflow-hidden rounded-3xl border-2 border-[var(--brand-ink)] bg-white shadow-[4px_4px_0px_#0B0B14]"
                >
                  <img
                    src={space.image}
                    alt={space.caption}
                    className="h-52 w-full object-cover object-center"
                  />
                  <figcaption className="p-5 space-y-1">
                    <p className="font-display-unbounded text-sm text-[var(--brand-ink)]">
                      {space.title}
                    </p>
                    <p className="text-xs text-[var(--brand-ink)]/70">
                      {space.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 8. MENTORS — ELECTRIC BLUE (#2410E8) */}
        <section
          aria-labelledby="mentors-heading"
          className="bg-[var(--brand-blue)] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-[var(--brand-offwhite)]"
        >
          <div className="mx-auto max-w-7xl space-y-8">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-block rounded-full bg-[var(--brand-lime)] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand-ink)]">
                  Guided Instruction
                </span>
                <h2
                  id="mentors-heading"
                  className="font-display-unbounded text-2xl sm:text-4xl text-[var(--brand-offwhite)]"
                >
                  MENTORS
                </h2>
              </div>
              <Users className="h-6 w-6 text-[var(--brand-lime)]" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {MOBILE_COURSE_DATA.mentors.map((mentor) => (
                <div
                  key={mentor.name}
                  className="rounded-3xl border-2 border-[var(--brand-offwhite)]/20 bg-[var(--brand-offwhite)] p-5 text-[var(--brand-ink)] flex flex-col gap-4"
                >
                  <img
                    src={mentor.photo}
                    alt={`${mentor.name} — ${mentor.role}`}
                    className="h-52 w-full rounded-2xl object-cover object-top"
                  />
                  <div>
                    <h3 className="font-display-unbounded text-base text-[var(--brand-ink)]">
                      {mentor.name}
                    </h3>
                    <p className="mt-1 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-blue)]">
                      {mentor.role}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-[var(--brand-ink)]/80">
                      {mentor.expertise}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. CERTIFICATIONS — OFF-WHITE (#F5F5F0) */}
        <section
          aria-labelledby="certifications-heading"
          className="bg-[var(--brand-offwhite)] py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-7xl space-y-8">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-2">
                <span className="inline-block rounded-full bg-[var(--brand-blue)] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand-lime)]">
                  Recognition
                </span>
                <h2
                  id="certifications-heading"
                  className="font-display-unbounded text-2xl sm:text-4xl text-[var(--brand-ink)]"
                >
                  CERTIFICATIONS
                </h2>
              </div>
              <Award className="h-6 w-6 text-[var(--brand-blue)]" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {MOBILE_COURSE_DATA.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-3xl border-2 border-[var(--brand-ink)] bg-white p-6 sm:p-7 shadow-[4px_4px_0px_#2410E8] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--brand-ink)] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand-lime)]">
                      {cert.badge}
                    </span>
                    <ShieldCheck className="h-5 w-5 text-[var(--brand-blue)]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display-unbounded text-lg sm:text-xl text-[var(--brand-ink)]">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--brand-blue)]">
                    {cert.issuer}
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--brand-ink)]/80">
                    {cert.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. HOW TO TAKE ADMISSION (4 NUMBERED STEPS, NOT SCROLLING) — ELECTRIC BLUE (#2410E8) */}
        <section
          aria-labelledby="admission-heading"
          className="bg-[var(--brand-blue)] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-[var(--brand-offwhite)]"
        >
          <div className="mx-auto max-w-7xl space-y-8">
            <div className="space-y-2">
              <span className="inline-block rounded-full bg-[var(--brand-lime)] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand-ink)]">
                Step-by-Step Process
              </span>
              <h2
                id="admission-heading"
                className="font-display-unbounded text-2xl sm:text-4xl text-[var(--brand-offwhite)]"
              >
                HOW TO TAKE ADMISSION
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MOBILE_COURSE_DATA.admissionSteps.map((step) => (
                <div
                  key={step.num}
                  className="rounded-3xl border-2 border-[var(--brand-lime)] bg-[var(--brand-ink)] p-6 flex flex-col justify-between gap-4"
                >
                  <span className="font-display-unbounded text-3xl text-[var(--brand-lime)]">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-display-unbounded text-sm sm:text-base text-[var(--brand-offwhite)]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--brand-offwhite)]/80">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11. FAQ ACCORDION — OFF-WHITE (#F5F5F0) */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="bg-[var(--brand-offwhite)] py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-4xl space-y-8">
            <div className="space-y-2">
              <span className="inline-block rounded-full bg-[var(--brand-blue)] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand-lime)]">
                Answers
              </span>
              <h2
                id="faq-heading"
                className="font-display-unbounded text-2xl sm:text-4xl text-[var(--brand-ink)]"
              >
                FREQUENTLY ASKED QUESTIONS
              </h2>
            </div>

            <div className="space-y-3">
              {MOBILE_COURSE_DATA.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                const panelId = `faq-panel-${idx}`;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border-2 border-[var(--brand-ink)] bg-white"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-extrabold text-[var(--brand-ink)]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[var(--brand-blue)] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        className="border-t border-[var(--brand-ink)]/15 bg-[var(--brand-offwhite)] px-5 py-4 text-xs sm:text-sm leading-relaxed text-[var(--brand-ink)]/85"
                      >
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 12. CONTACT (FORM + WHATSAPP BUTTON) — ELECTRIC BLUE (#2410E8) */}
        <section
          id="enquire"
          aria-labelledby="contact-heading"
          className="bg-[var(--brand-blue)] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 text-[var(--brand-offwhite)]"
        >
          <div className="mx-auto max-w-7xl grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Info & WhatsApp */}
            <div className="space-y-6 lg:col-span-5">
              <span className="inline-block rounded-full bg-[var(--brand-lime)] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--brand-ink)]">
                Admissions Enquiry
              </span>
              <h2
                id="contact-heading"
                className="font-display-unbounded text-2xl sm:text-4xl text-[var(--brand-offwhite)]"
              >
                ENQUIRE FOR 2027
              </h2>
              <p className="text-sm leading-relaxed text-[var(--brand-offwhite)]/85">
                Have questions about batch schedules, Offline or Online study, or
                course modules? Send an enquiry or message us on WhatsApp.
              </p>

              <div className="space-y-3 rounded-3xl border border-[var(--brand-offwhite)]/20 bg-[var(--brand-ink)] p-5 text-xs sm:text-sm">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--brand-lime)]" aria-hidden="true" />
                  <span>{MOBILE_COURSE_DATA.contact.phoneDisplay}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Cpu className="h-4 w-4 shrink-0 text-[var(--brand-lime)]" aria-hidden="true" />
                  <span>{MOBILE_COURSE_DATA.contact.emailDisplay}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--brand-lime)]" aria-hidden="true" />
                  <span>{MOBILE_COURSE_DATA.contact.locationDisplay}</span>
                </div>
              </div>

              <a
                href={whatsappPrefillUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[var(--brand-lime)] px-6 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[var(--brand-ink)] hover:bg-[var(--brand-offwhite)] transition-colors"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Right Enquiry Form (Client-side validation only) */}
            <div className="rounded-3xl border-2 border-[var(--brand-ink)] bg-[var(--brand-offwhite)] p-6 sm:p-8 text-[var(--brand-ink)] lg:col-span-7">
              <form onSubmit={handleEnquirySubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-extrabold uppercase tracking-wider text-[var(--brand-ink)]"
                  >
                    Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-2xl border-2 border-[var(--brand-ink)]/25 bg-white px-4 py-3 text-sm text-[var(--brand-ink)] focus:border-[var(--brand-blue)] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-extrabold uppercase tracking-wider text-[var(--brand-ink)]"
                    >
                      Phone *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 90000 00000"
                      className="mt-1.5 w-full rounded-2xl border-2 border-[var(--brand-ink)]/25 bg-white px-4 py-3 text-sm text-[var(--brand-ink)] focus:border-[var(--brand-blue)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-extrabold uppercase tracking-wider text-[var(--brand-ink)]"
                    >
                      Email *
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-2xl border-2 border-[var(--brand-ink)]/25 bg-white px-4 py-3 text-sm text-[var(--brand-ink)] focus:border-[var(--brand-blue)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-mode"
                    className="block text-xs font-extrabold uppercase tracking-wider text-[var(--brand-ink)]"
                  >
                    Preferred Mode
                  </label>
                  <select
                    id="enquiry-mode"
                    value={mode}
                    onChange={(e) =>
                      setMode(e.target.value as "Offline" | "Online")
                    }
                    className="mt-1.5 w-full rounded-2xl border-2 border-[var(--brand-ink)]/25 bg-white px-4 py-3 text-sm font-semibold text-[var(--brand-ink)] focus:border-[var(--brand-blue)] focus:outline-none"
                  >
                    <option value="Offline">Offline (Campus Lab)</option>
                    <option value="Online">Online (Live Guided)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-extrabold uppercase tracking-wider text-[var(--brand-ink)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Any questions about eligibility, syllabus, or 2027 batches?"
                    className="mt-1.5 w-full rounded-2xl border-2 border-[var(--brand-ink)]/25 bg-white px-4 py-3 text-sm text-[var(--brand-ink)] focus:border-[var(--brand-blue)] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-bold text-red-700">
                    {formError}
                  </p>
                )}

                {submittedData && (
                  <div
                    role="status"
                    className="rounded-2xl border-2 border-[var(--brand-ink)] bg-[var(--brand-lime)] p-4 text-xs sm:text-sm font-bold text-[var(--brand-ink)]"
                  >
                    Thanks, {submittedData.name}! Your {submittedData.mode} mode
                    enquiry has been validated locally (TODO: connect backend API).
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-blue)] px-6 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[var(--brand-lime)] hover:bg-[var(--brand-ink)] transition-colors cursor-pointer"
                >
                  <span>Submit Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      
    </div>
  );
}