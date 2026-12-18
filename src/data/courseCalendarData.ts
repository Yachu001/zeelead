export type BatchIntakeStatus = "open" | "filling-fast" | "waitlist" | "closed";

export type BatchSchool = "Technology" | "Finance" | "Management";

export type BatchDeliveryMode = "Offline" | "Online" | "Hybrid";

export interface CourseBatchItem {
  id: string;
  courseSlug: string;
  courseTitle: string;
  school: BatchSchool;
  batchCode: string;
  startDate: string;
  monthLabel: string;
  schedule: string;
  timing: string;
  duration: string;
  mode: BatchDeliveryMode | string;
  campus: string;
  totalSeats: number;
  appliedSeats?: number;
  verifiedSeats?: number;
  seatsLeft: number;
  status: BatchIntakeStatus;
  isActive?: boolean;
  highlights: string[];
}

export interface CourseCalendarConfig {
  /** CMS Master Switch (siteSettings.intakeOpen): false hides the floating calendar */
  intakeOpen: boolean;
  buttonLabel: string;
  buttonBadge: string;
  heading: string;
  subheading: string;
  sheetTabName: string;
  batches: CourseBatchItem[];
}

// 100% CMS-driven: no hardcoded batches so the calendar only renders when Sanity
// has intakeOpen = true and at least one active batch with vacant seats > 0.
export const courseCalendarConfig: CourseCalendarConfig = {
  intakeOpen: false,
  buttonLabel: "Batch Calendar",
  buttonBadge: "Campus Intake",
  heading: "Upcoming Campus Batches",
  subheading:
    "View upcoming campus intake dates, check remaining seats, and reserve your spot early.",
  sheetTabName: "Seat_Reservations",
  batches: [],
};

export async function getCourseCalendarConfig(): Promise<CourseCalendarConfig> {
  return courseCalendarConfig;
}