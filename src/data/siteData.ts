export interface Course {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  mode: "Offline";
  duration: string;
  eligibility: string;
  shortDescription: string;
  overview: string;
  highlights: string[];
  syllabus: { module: string; title: string; topics: string[] }[];
  faqs: { question: string; answer: string }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  group: "Management" | "Faculty" | "Staff";
  bio: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  author: string;
}

export const siteConfig = {
  name: "zeelead",
  tagline: "Institute of Advanced Learning",
  address: "JSS Building, CH Bypass Junction, Manjeri, Malappuram, Kerala",
  phone: "+91 62359 99666",
  whatsapp: "916235999666",
  email: "admissions@zeelead.in",
  hours: "Mon – Sat: 9:30 AM – 5:30 PM",
};

export const brandValues = [
  {
    title: "Humanity",
    description:
      "We put people at the heart of everything we do, respecting individual potential and creating an inclusive environment.",
  },
  {
    title: "Integrity",
    description:
      "We believe in honesty, transparency, and accountability, building lasting trust through our actions and commitments.",
  },
  {
    title: "Excellence",
    description:
      "We strive for the highest standards in education, training, and learner experience to deliver meaningful results.",
  },
  {
    title: "Innovation",
    description:
      "We embrace new ideas, evolving technologies, and modern learning approaches for forward-thinking education.",
  },
  {
    title: "Empowerment",
    description:
      "We empower individuals with practical skills, knowledge, and confidence to unlock meaningful career growth.",
  },
];

export const coursesData: Course[] = [
  {
    id: "course-1",
    slug: "mobile-and-laptop-service-technician",
    title: "Mobile and Laptop Service Technician",
    shortTitle: "Mobile & Laptop Tech",
    category: "Hardware & Technical",
    mode: "Offline",
    duration: "6 Months",
    eligibility: "10th / Plus Two or Above",
    shortDescription:
      "Hands-on campus lab training in smartphone and laptop diagnostics, chip-level troubleshooting, and device servicing.",
    overview:
      "A practical workshop-driven program designed to turn beginners into confident hardware and board-level service technicians.",
    highlights: [
      "Smartphone Diagnostics",
      "Laptop Motherboard Repair",
      "Micro-Soldering Lab",
      "Real Device Practice",
    ],
    syllabus: [
      {
        module: "Module 1",
        title: "Electronics Foundations & Diagnostic Tools",
        topics: ["Multimeter & DC Power Supply", "SMD Components", "Schematic Reading"],
      },
      {
        module: "Module 2",
        title: "Smartphone Hardware & Software Servicing",
        topics: ["Display & Battery Replacement", "Charging & Network Sections", "Flashing & Unlocking"],
      },
      {
        module: "Module 3",
        title: "Laptop Architecture & Chip-Level Repair",
        topics: ["Power Rail Troubleshooting", "BIOS Programming", "Thermal & IC Reballing"],
      },
    ],
    faqs: [
      {
        question: "Do I need prior electronics knowledge?",
        answer: "No. Training starts from basic electronics and tool handling in our offline lab.",
      },
    ],
  },
  {
    id: "course-2",
    slug: "finance",
    title: "Finance",
    shortTitle: "Finance",
    category: "Commerce & Accounting",
    mode: "Offline",
    duration: "6 Months",
    eligibility: "Plus Two / Degree",
    shortDescription:
      "Practical training in business accounting, taxation workflows, ERP software, and corporate financial reporting.",
    overview:
      "Built for learners who want hands-on command over modern accounting software, GST compliance, and real company books.",
    highlights: [
      "Business Accounting",
      "GST & Tax Filing",
      "ERP & Tally Workflows",
      "Financial Reporting",
    ],
    syllabus: [
      {
        module: "Module 1",
        title: "Practical Bookkeeping & Accounting",
        topics: ["Voucher & Ledger Management", "Bank Reconciliation", "Inventory & Payroll"],
      },
      {
        module: "Module 2",
        title: "Taxation & Compliance",
        topics: ["GST Returns & E-Way Bills", "TDS Calculations", "Income Tax Basics"],
      },
      {
        module: "Module 3",
        title: "Corporate Reporting & Spreadsheets",
        topics: ["Balance Sheet Finalization", "MIS Reports", "Excel for Finance"],
      },
    ],
    faqs: [
      {
        question: "Is this course suitable for non-commerce students?",
        answer: "Yes, we cover core accounting principles from the ground up before moving into software.",
      },
    ],
  },
  {
    id: "course-3",
    slug: "management-and-administration",
    title: "Management and Administration",
    shortTitle: "Management & Admin",
    category: "Business & Operations",
    mode: "Offline",
    duration: "6 Months",
    eligibility: "Plus Two / Degree",
    shortDescription:
      "Job-ready training in business operations, office and HR administration, team coordination, and workplace leadership.",
    overview:
      "Prepares students to manage day-to-day corporate operations, documentation, client coordination, and administrative systems.",
    highlights: [
      "Office Administration",
      "HR & Operations",
      "Business Communication",
      "Leadership Workflows",
    ],
    syllabus: [
      {
        module: "Module 1",
        title: "Modern Office & Business Operations",
        topics: ["Documentation & Workflow Systems", "Vendor & Facility Coordination", "Digital Productivity Suites"],
      },
      {
        module: "Module 2",
        title: "Human Resources & Team Coordination",
        topics: ["Recruitment & Onboarding Basics", "Attendance & Policy Administration", "Workplace Ethics"],
      },
      {
        module: "Module 3",
        title: "Executive Communication & Leadership",
        topics: ["Client Handling & Reporting", "Time & Project Coordination", "Presentation Skills"],
      },
    ],
    faqs: [
      {
        question: "What job roles can I apply for after this course?",
        answer: "Admin Executive, Operations Coordinator, HR Assistant, Front Office Manager, and Business Support roles.",
      },
    ],
  },
];

export const teamPreviewData: TeamMember[] = [
  {
    id: "team-1",
    name: "Academic Director",
    role: "Leadership & Strategy",
    group: "Management",
    bio: "Guiding Zeelead's practical curriculum and industry-aligned campus training standards.",
  },
  {
    id: "team-2",
    name: "Lead Technical Trainer",
    role: "Mobile & Laptop Servicing",
    group: "Faculty",
    bio: "Specializes in chip-level diagnostics, schematic analysis, and hands-on lab mentorship.",
  },
  {
    id: "team-3",
    name: "Senior Finance Mentor",
    role: "Finance & Taxation",
    group: "Faculty",
    bio: "Trains learners on real business accounts, ERP workflows, and statutory compliance.",
  },
  {
    id: "team-4",
    name: "Operations & Admin Lead",
    role: "Management & Administration",
    group: "Faculty",
    bio: "Brings practical corporate administration, HR operations, and leadership coaching to the classroom.",
  },
];

export const blogPreviewData: BlogPost[] = [
  {
    id: "blog-1",
    slug: "why-practical-training-beats-theory",
    title: "Why Practical Campus Training Matters More Than Certificates Alone",
    category: "Career Advice",
    date: "Nov 18, 2026",
    excerpt:
      "Employers look for people who can solve real problems on day one. Here is how hands-on lab training builds job confidence.",
    author: "Zeelead Editorial",
  },
  {
    id: "blog-2",
    slug: "career-scope-mobile-laptop-technician",
    title: "Career Scope for Skilled Mobile & Laptop Service Technicians in 2027",
    category: "Hardware Tech",
    date: "Nov 12, 2026",
    excerpt:
      "With rising device adoption, chip-level repair specialists are in steady demand across service centers and independent studios.",
    author: "Zeelead Faculty",
  },
  {
    id: "blog-3",
    slug: "essential-skills-finance-and-administration",
    title: "5 Workplace Skills Every Finance and Admin Graduate Needs",
    category: "Finance & Admin",
    date: "Nov 05, 2026",
    excerpt:
      "From ERP accuracy to structured office communication, discover the practical habits that help new hires stand out.",
    author: "Zeelead Faculty",
  },
];