export type BlogCategory = "tech" | "finance" | "management" | "others";

export interface BlogContentSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  categoryLabel: string;
  date: string;
  readTime: string;
  image: string;
  author?: string;
  authorRole?: string;
  content?: BlogContentSection[];
}

export const SAMPLE_BLOGS: BlogPost[] = [
  {
    id: "1",
    slug: "next-gen-mobile-chipset-architecture-repair-guide",
    title: "Next-Gen Mobile Chipsets & Board-Level Diagnostics in 2026",
    excerpt:
      "Explore how modern 3nm smartphone SoCs, power management ICs, and thermal shielding change chip-level troubleshooting and micro-soldering workflows for hardware technicians.",
    category: "tech",
    categoryLabel: "Tech • Chipsets & Service",
    date: "Dec 04, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=85",
    author: "Arjun Nair",
    authorRole: "Lead Hardware & Diagnostics Mentor, Zeelead",
    content: [
      {
        heading: "Why 3nm SoC Packaging Demands Precision Diagnostics",
        paragraphs: [
          "Flagship smartphones have transitioned rapidly to high-density 3nm System-on-Chip (SoC) architectures paired with multi-rail Power Management ICs (PMICs) and stacked Package-on-Package (PoP) RAM. For hardware technicians, traditional trial-and-error part swapping is no longer viable—or safe for the logic board.",
          "Modern board-level repair begins with non-invasive diagnostics: DC bench power supply current-draw profiling, thermal camera hotspot mapping, and diode-mode impedance checks before applying a single degree of hot air.",
        ],
        bullets: [
          "Analyze boot-sequence current steps on a 4-digit DC power supply before lifting shields.",
          "Use rosin or high-resolution thermal imaging under low-voltage injection to pinpoint shorted secondary rails.",
          "Control preheater and hot-air nozzle profiles to protect underfilled adjacent BGA packages.",
        ],
      },
      {
        heading: "Multi-Rail PMIC & Charging IC Fault Isolation",
        paragraphs: [
          "Today's mobile motherboards split power delivery across primary, secondary, and display/camera sub-PMICs. A single shorted buck capacitor on a peripheral rail can prevent the primary PMIC from completing its power-good handshake.",
          "By reading schematic block diagrams and tracing I2C/SPMI communication lines with an oscilloscope, technicians can isolate the exact failing rail within minutes instead of disturbing healthy components.",
        ],
      },
      {
        heading: "Building Lab Discipline for Real-World Service Centers",
        paragraphs: [
          "At Zeelead's Manjeri hardware lab, every trainee practices structured fault-tree logging, ESD-safe workstation setup, and post-reballing stress testing so repairs hold up reliably in daily customer use.",
        ],
      },
    ],
  },
  {
    id: "2",
    slug: "laptop-motherboard-power-rail-troubleshooting",
    title: "Step-by-Step Laptop Motherboard Power Rail Diagnostics",
    excerpt:
      "Learn practical schematic reading, thermal camera inspection, and short-circuit isolation techniques used in professional laptop service labs.",
    category: "tech",
    categoryLabel: "Tech • Laptop Service",
    date: "Nov 28, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=1600&q=85",
    author: "Arjun Nair",
    authorRole: "Lead Hardware & Diagnostics Mentor, Zeelead",
    content: [
      {
        heading: "Understanding the 19V / USB-C PD Input Stage",
        paragraphs: [
          "Whether a notebook uses a traditional barrel adapter or a USB-C Power Delivery controller, every dead-motherboard diagnosis starts at the first and second input MOSFETs and the current-sensing resistor (CLR).",
          "Checking gate drive voltages from the charging IC immediately reveals whether the board is blocking power due to an adapter ID mismatch or protecting itself against a downstream short circuit.",
        ],
        bullets: [
          "Verify adapter handshake and CC1/CC2 negotiation on USB-C PD laptops.",
          "Measure resistance to ground on the main B+ rail before applying full adapter voltage.",
          "Confirm 3.3V and 5V always-on (ALW) LDO and PWM rails prior to inspecting EC/SIO firmware.",
        ],
      },
      {
        heading: "Tracing EC / Super I/O & BIOS Communication",
        paragraphs: [
          "Once standby rails are stable, the Embedded Controller (EC) coordinates power-button triggers, lid-switch signals, and SPI BIOS chip reads. Probing the BIOS CS# and CLK pins confirms whether the board is attempting to initialize or stalling in a reset loop.",
        ],
      },
    ],
  },
  {
    id: "3",
    slug: "practical-gst-compliance-small-businesses",
    title: "Practical GST Filing & Working Capital Hygiene for Growing Firms",
    excerpt:
      "A clear breakdown of invoice reconciliation, input tax credit tracking, and cash-flow discipline every finance executive needs on the job.",
    category: "finance",
    categoryLabel: "Finance",
    date: "Nov 22, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=85",
    author: "Meera Menon",
    authorRole: "Finance & Accounting Lead, Zeelead",
    content: [
      {
        heading: "Monthly GSTR-2B Reconciliation Without Last-Minute Panic",
        paragraphs: [
          "In real corporate accounting desks, GST accuracy directly affects cash flow. When vendor invoices are not reconciled monthly against GSTR-2B, eligible Input Tax Credit (ITC) gets blocked and working capital tightens unnecessarily.",
          "Establishing a cut-off date by the 10th of every month to follow up on missing supplier uploads keeps GSTR-3B filings smooth and audit-ready.",
        ],
        bullets: [
          "Match purchase register vouchers against GSTR-2B line by line before claiming ITC.",
          "Segregate ineligible credits under Section 17(5) cleanly in your accounting ledgers.",
          "Maintain digital voucher trails for e-way bills, credit notes, and RCM liabilities.",
        ],
      },
      {
        heading: "Connecting Tax Compliance with Weekly Cash-Flow Visibility",
        paragraphs: [
          "Strong finance executives go beyond statutory filing—they forecast upcoming tax outflows alongside receivables aging so management always has an accurate picture of usable cash.",
        ],
      },
    ],
  },
  {
    id: "4",
    slug: "maximizing-efficiency-in-daily-operations",
    title: "Maximizing Efficiency in Everyday Business Operations",
    excerpt:
      "Discover structured SOP workflows, team coordination habits, and reporting dashboards that eliminate operational bottlenecks.",
    category: "management",
    categoryLabel: "Management",
    date: "Nov 17, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=85",
    author: "Rohan Das",
    authorRole: "Operations & Administration Mentor, Zeelead",
    content: [
      {
        heading: "Turning Repeated Tasks into Clear Standard Operating Procedures",
        paragraphs: [
          "Most operational delays in growing organizations do not happen because teams lack effort—they happen because handoffs between departments rely on verbal reminders instead of clear checklists.",
          "Documenting repeatable workflows with clear owners, turnaround times, and escalation triggers removes ambiguity and frees managers to focus on growth.",
        ],
        bullets: [
          "Define single-point ownership for every recurring weekly and monthly deliverable.",
          "Use concise end-of-day status trackers rather than lengthy status meetings.",
          "Review recurring bottlenecks every Friday and update SOP checklists immediately.",
        ],
      },
    ],
  },
  {
    id: "5",
    slug: "oled-display-refurbishing-laser-glass-separation",
    title: "OLED Display Refurbishing & Precision Glass Separation Updates",
    excerpt:
      "Key safety protocols, OCA lamination pressures, and flex-cable handling tips to boost repair success rates on flagship smartphones.",
    category: "tech",
    categoryLabel: "Tech • Mobile Service",
    date: "Nov 11, 2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1600&q=85",
    author: "Arjun Nair",
    authorRole: "Lead Hardware & Diagnostics Mentor, Zeelead",
    content: [
      {
        heading: "Protecting Fragile COF Flex Cables During Glass Removal",
        paragraphs: [
          "Flexible OLED panels deliver vivid contrast and ultra-thin bezels, but their Chip-on-Flex (COF) bonding zones are vulnerable to micro-tears and moisture ingress during glass separation.",
          "Maintaining controlled separator plate temperatures, using ultra-fine molybdenum cutting wire, and supporting the display frame with precision molds dramatically lowers green-line and touch-loss risks.",
        ],
      },
    ],
  },
  {
    id: "6",
    slug: "financial-modeling-spreadsheets-for-beginners",
    title: "Building Clean Financial Statements & MIS Reports from Scratch",
    excerpt:
      "Move beyond basic bookkeeping by mastering P&L variance analysis, ledger auditing, and management-ready spreadsheet summaries.",
    category: "finance",
    categoryLabel: "Finance",
    date: "Nov 05, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=85",
    author: "Meera Menon",
    authorRole: "Finance & Accounting Lead, Zeelead",
    content: [
      {
        heading: "Structuring Raw Trial Balances into Decision-Ready MIS",
        paragraphs: [
          "Employers look for accounting graduates who can turn raw tally or ERP exports into clean Management Information System (MIS) dashboards showing gross margin trends, expense variances, and debtor turnover.",
          "Separating raw data tabs from calculation and summary tabs ensures your spreadsheets remain error-free and easy to audit.",
        ],
      },
    ],
  },
  {
    id: "7",
    slug: "why-hands-on-lab-training-beats-rote-theory",
    title: "Why Hands-On Lab Practice Outperforms Classroom-Only Theory",
    excerpt:
      "How real equipment, mentor feedback loops, and live case simulations prepare learners for workplace expectations from day one.",
    category: "others",
    categoryLabel: "Others • Career & Learning",
    date: "Oct 29, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=85",
    author: "Fathima Sherin",
    authorRole: "Curriculum & Lab Design Lead, Zeelead",
    content: [
      {
        heading: "Confidence Comes from Repetition Under Real Conditions",
        paragraphs: [
          "Reading a schematic or memorizing accounting definitions is only the first step. True workplace readiness comes from diagnosing real faults, balancing live ledgers, and receiving immediate mentor feedback when something goes wrong.",
        ],
      },
    ],
  },
  {
    id: "8",
    slug: "arm-laptops-ai-npu-hardware-architecture",
    title: "ARM Laptops & Dedicated NPUs: What Service Engineers Must Know",
    excerpt:
      "Understanding unified memory packages, SSD encryption, and firmware recovery tools on the latest AI-enabled notebooks.",
    category: "tech",
    categoryLabel: "Tech • Chipsets & Updates",
    date: "Oct 21, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1600&q=85",
    author: "Arjun Nair",
    authorRole: "Lead Hardware & Diagnostics Mentor, Zeelead",
    content: [
      {
        heading: "Serviceability Shifts in AI-Enabled Thin-and-Light Laptops",
        paragraphs: [
          "Modern ARM and x86 AI notebooks integrate high-bandwidth LPDDR5X memory directly alongside the processor die and rely on hardware-bound cryptographic keys for storage security. Technicians must understand DFU firmware restoration and board-level power sequencing to service these systems safely.",
        ],
      },
    ],
  },
  {
    id: "9",
    slug: "leading-small-teams-with-clarity-and-accountability",
    title: "Leading Cross-Functional Teams with Clarity & Accountability",
    excerpt:
      "Practical communication frameworks for office administrators and team leads managing schedules, vendors, and client deliverables.",
    category: "management",
    categoryLabel: "Management",
    date: "Oct 14, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=85",
    author: "Rohan Das",
    authorRole: "Operations & Administration Mentor, Zeelead",
    content: [
      {
        heading: "Clear Expectations Prevent Friction Across Departments",
        paragraphs: [
          "Effective office coordinators and team leads bridge communication gaps between technical, finance, and client-facing teams by documenting decisions, timelines, and vendor commitments in one shared place.",
        ],
      },
    ],
  },
  {
    id: "10",
    slug: "personal-and-business-tax-planning-essentials",
    title: "TDS, Audit Trails & Year-End Closing Checklists Explained",
    excerpt:
      "Avoid last-minute compliance bottlenecks with a structured monthly accounting calendar tailored for Indian businesses.",
    category: "finance",
    categoryLabel: "Finance",
    date: "Oct 08, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1600&q=85",
    author: "Meera Menon",
    authorRole: "Finance & Accounting Lead, Zeelead",
    content: [
      {
        heading: "Monthly TDS & Ledger Hygiene Habits",
        paragraphs: [
          "Deducting TDS accurately at the time of booking vendor bills—and reconciling Form 26AS / AIS quarterly—prevents disallowances and interest penalties during year-end statutory audits.",
        ],
      },
    ],
  },
  {
    id: "11",
    slug: "choosing-right-career-track-after-graduation",
    title: "Choosing a Practical Skill Track After Plus Two or Graduation",
    excerpt:
      "How to align your natural strengths with high-demand career paths in hardware engineering, corporate finance, or administration.",
    category: "others",
    categoryLabel: "Others • Guidance",
    date: "Oct 01, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=85",
    author: "Fathima Sherin",
    authorRole: "Curriculum & Lab Design Lead, Zeelead",
    content: [
      {
        heading: "Matching Your Strengths to Job-Ready Domains",
        paragraphs: [
          "Whether you enjoy hands-on electronics troubleshooting, structured financial analysis, or coordinating teams and operations, choosing a focused practical track accelerates your entry into meaningful roles.",
        ],
      },
    ],
  },
  {
    id: "12",
    slug: "ufs-4-storage-data-recovery-fundamentals",
    title: "UFS 4.0 Storage & Safe Data Recovery Fundamentals in Smartphones",
    excerpt:
      "An inside look at high-speed flash storage diagnostics, thermal limits during reballing, and data preservation best practices.",
    category: "tech",
    categoryLabel: "Tech • Mobile Service",
    date: "Sep 24, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=1600&q=85",
    author: "Arjun Nair",
    authorRole: "Lead Hardware & Diagnostics Mentor, Zeelead",
    content: [
      {
        heading: "Thermal Limits & Encryption on UFS 4.0 Flash Packages",
        paragraphs: [
          "Modern smartphones pair UFS 4.0 storage with hardware-accelerated file-based encryption tied directly to the CPU. Preserving user data requires low-temperature underfill removal and clean BGA reballing without overheating the NAND controller.",
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string, posts: BlogPost[] = SAMPLE_BLOGS) {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedBlogs(
  currentPost: BlogPost,
  posts: BlogPost[] = SAMPLE_BLOGS,
  limit = 3
): BlogPost[] {
  const sameCategory = posts.filter(
    (p) => p.id !== currentPost.id && p.category === currentPost.category
  );
  const others = posts.filter(
    (p) => p.id !== currentPost.id && p.category !== currentPost.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}