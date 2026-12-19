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
import type { ResolvedSiteSettings } from "@/lib/siteSettings";
import type { ResolvedTeamMember } from "@/lib/teamMembers";
import FinHero from "./FinHero";
import FinOurCourse from "./FinOurCourse";
import FinOurHighlights from "./FinOurHighlights";
import FinCareerPath from "./FinCareerPath";
import FinMentors from "./FinMentors";
import FinCertification from "./FinCertification";
import FinSkillsSection from "./FinSkillsSection";
import FinFaqSection from "./FinFaqSection";
import FinContactSection from "./FinContactSection";
import FinContact from "./FinContact";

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

export interface FinanceCoursePageDesignPreviewProps {
  siteSettings?: ResolvedSiteSettings;
  mentors?: ResolvedTeamMember[];
}

export function FinanceCoursePageDesignPreview({
  siteSettings,
  mentors = [],
}: FinanceCoursePageDesignPreviewProps) {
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
      className="min-h-screen  text-black font-sans antialiased selection:bg-black selection:text-[#fbb531]"
    >
      <FinHero />
      <FinOurCourse />
      <FinOurHighlights />
      <FinCareerPath />
      <FinMentors cmsMentors={mentors} />
      <FinCertification />
      <FinSkillsSection />
      <FinFaqSection />
      <FinContact
        phone={siteSettings?.phoneDisplay}
        phoneHref={siteSettings?.whatsappDigits}
        email={siteSettings?.email}
      />
    </div>
  );
}