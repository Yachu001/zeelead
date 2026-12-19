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
import type { ResolvedSiteSettings } from "@/lib/siteSettings";
import type { ResolvedTeamMember } from "@/lib/teamMembers";
import BusHeroSection from "./BusHeroSection";
import BusCourseSection from "./BusCourseSection";
import BusCourseHighlights from "./BusCourseHighlights";
import BusCareerPath from "./BusCareerPath";
import BusMentorsSection from "./BusMentorsSection";
import BusCertificationSection from "./BusCertificationSection";
import BusFaqSection from "./BusFaqSection";
import BusContactSection from "./BusContactSection";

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
    desc: "Graduate with an operations portfolio, resume polish, and structured interview practice.",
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

export interface ManagementCoursePageDesignPreviewProps {
  siteSettings?: ResolvedSiteSettings;
  mentors?: ResolvedTeamMember[];
}

export function ManagementCoursePageDesignPreview({
  siteSettings,
  mentors = [],
}: ManagementCoursePageDesignPreviewProps) {
  const [selectedTrack, setSelectedTrack] = useState<
    "Offline (Manjeri)" | "Weekend Executive"
  >("Offline (Manjeri)");
  const [openModule, setOpenModule] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div
      data-navbar-theme="light"
      className="min-h-screen bg-[#f0f0f0] text-black font-sans antialiased selection:bg-[#244a98] selection:text-white"
    >
      {/* 1. SPLIT HERO (#244a98 Primary Banner + #f0f0f0 Light Surface + Black Highlights) */}
      <BusHeroSection />
      <BusCourseSection />
      <BusCourseHighlights />
      <BusCareerPath />
      <BusMentorsSection cmsMentors={mentors} />
      <BusCertificationSection />
      <BusFaqSection />
      <BusContactSection
        phoneDisplay={siteSettings?.phoneDisplay}
        phoneHref={siteSettings?.phoneHref}
        emailDisplay={siteSettings?.email}
        emailHref={siteSettings?.emailHref}
        whatsappNumber={siteSettings?.whatsappDigits}
        campusAddress={siteSettings?.address}
      />
    </div>
  );
}