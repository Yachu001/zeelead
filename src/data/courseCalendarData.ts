export type BatchIntakeStatus = "open" | "filling-fast" | "waitlist" | "closed";

export interface CourseBatchItem {
  id: string;
  courseSlug: string;
  courseTitle: string;
  school: "Technology" | "Finance" | "Management";
  batchCode: string;
  startDate: string;
  monthLabel: string;
  schedule: string;
  timing: string;
  duration: string;
  mode: string;
  campus: string;
  totalSeats: number;
  seatsLeft: number;
  status: BatchIntakeStatus;
  highlights: string[];
}

export interface CourseCalendarConfig {
  /** CMS Master Switch: Set to `false` when student intake is closed to hide the floating button completely */
  intakeOpen: boolean;
  /** Floating button label */
  buttonLabel: string;
  /** Floating button badge text */
  buttonBadge: string;
  /** Modal header title & subtitle */
  heading: string;
  subheading: string;
  /** Optional target Google Sheet tab name sent to your webhook */
  sheetTabName: string;
  batches: CourseBatchItem[];
}

// Static config now — swap `getCourseCalendarConfig()` to fetch from Sanity CMS later
export const courseCalendarConfig: CourseCalendarConfig = {
  intakeOpen: true, // <-- Flip to `false` (or bind to CMS boolean) to hide the floating calendar button
  buttonLabel: "Batch Calendar",
  buttonBadge: "Seats Open",
  heading: "Upcoming Offline Batches",
  subheading:
    "View upcoming Manjeri campus intake dates, check remaining seats, and reserve your spot early.",
  sheetTabName: "Batch_Seat_Bookings",
  batches: [
    {
      id: "batch-tech-may-27",
      courseSlug: "mobile-laptop-technology",
      courseTitle: "Mobile & Laptop Service Technician",
      school: "Technology",
      batchCode: "ZLD-TECH-01",
      startDate: "May 10, 2027",
      monthLabel: "May 2027",
      schedule: "Mon – Sat (Full Offline Lab)",
      timing: "9:30 AM – 1:30 PM",
      duration: "8 Months Class + Internship",
      mode: "100% Offline • Manjeri Campus",
      campus: "JSS Building, CH Bypass Junction, Manjeri",
      totalSeats: 20,
      seatsLeft: 6,
      status: "filling-fast",
      highlights: [
        "Hands-on SMD & micro-soldering benches",
        "4-month practical internship included",
      ],
    },
    {
      id: "batch-fin-may-27",
      courseSlug: "applied-finance-accounting",
      courseTitle: "Applied Corporate Finance & Accounting",
      school: "Finance",
      batchCode: "ZLD-FIN-01",
      startDate: "May 17, 2027",
      monthLabel: "May 2027",
      schedule: "Mon – Fri (Classroom + ERP Lab)",
      timing: "10:00 AM – 2:00 PM",
      duration: "6 Months",
      mode: "100% Offline • Manjeri Campus",
      campus: "JSS Building, CH Bypass Junction, Manjeri",
      totalSeats: 25,
      seatsLeft: 11,
      status: "open",
      highlights: [
        "Tally Prime, Zoho Books & GST live filing",
        "Audit & balance-sheet finalization drills",
      ],
    },
    {
      id: "batch-bus-jun-27",
      courseSlug: "management-and-administration",
      courseTitle: "Certificate Course in Business Management",
      school: "Management",
      batchCode: "ZLD-BUS-01",
      startDate: "June 02, 2027",
      monthLabel: "June 2027",
      schedule: "Mon – Fri (Classroom + Practicals)",
      timing: "10:00 AM – 1:30 PM",
      duration: "24 Weeks",
      mode: "100% Offline • Manjeri Campus",
      campus: "JSS Building, CH Bypass Junction, Manjeri",
      totalSeats: 25,
      seatsLeft: 14,
      status: "open",
      highlights: [
        "SOP workflows, MIS reporting & budgeting",
        "Live business simulation capstone",
      ],
    },
  ],
};

// Async-ready fetcher: replace body with Sanity GROQ query when moving to dynamic CMS
export async function getCourseCalendarConfig(): Promise<CourseCalendarConfig> {
  return courseCalendarConfig;
}