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
import TechSkillsAndBenefits from "./TechSkillsAndBenefits";
import TechTargetRolesAndIndustries from "./TechTargetRolesAndIndustries";
import TechSkills from "./TechSkills";
import TechCertifications from "./TechCertifications";
import TechFaq from "./TechFaq";
import TechContactSection from "./TechContactSection";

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
        <TechSkills /> 
        <TechTargetRolesAndIndustries />       
        <TechMentors />
        <TechCertifications />
        <TechFaq />
        <TechContactSection />

      </main>
    </div>
  );
}