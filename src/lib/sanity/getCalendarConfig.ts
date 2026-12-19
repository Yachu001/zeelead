import {
  courseCalendarConfig,
  type BatchIntakeStatus,
  type BatchSchool,
  type CourseBatchItem,
  type CourseCalendarConfig,
} from "@/data/courseCalendarData";
import {
  fetchActiveBatches,
  fetchSiteSettings,
  type SanityCourseBatchDoc,
} from "./queries";

type BatchDocWithLegacyDuration = SanityCourseBatchDoc & {
  durationMonths?: number;
};

function normalizeSchool(school?: string): BatchSchool {
  if (
    school === "Finance" ||
    school === "Management" ||
    school === "Technology"
  ) {
    return school;
  }
  return "Technology";
}

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatDuration(doc: BatchDocWithLegacyDuration): string {
  const textDuration = String(doc.duration || "").trim();
  if (textDuration) return textDuration;

  const months = Number(doc.durationMonths || 0);
  if (months > 0) {
    return `${months} ${months === 1 ? "Month" : "Months"}`;
  }

  return "Practical Batch";
}

export async function getLiveCourseCalendarConfig(): Promise<CourseCalendarConfig> {
  const [settings, sanityBatches] = await Promise.all([
    fetchSiteSettings(),
    fetchActiveBatches(),
  ]);

  // Default to false when siteSettings has no boolean intakeOpen so CMS controls visibility
  const intakeOpen =
    typeof settings?.intakeOpen === "boolean" ? settings.intakeOpen : false;

  const mapped: CourseBatchItem[] = (sanityBatches as BatchDocWithLegacyDuration[])
    .filter((doc) => doc.isActive !== false && Boolean(doc.courseName?.trim()))
    .map((doc) => {
      const courseName = doc.courseName.trim();
      const totalSeats = Math.max(0, Number(doc.totalCapacity || 0));
      const mode = doc.deliveryType || "Offline";
      const campus = (doc.location || "Main Campus").trim();
      const isActive = doc.isActive !== false && totalSeats > 0;
      const status: BatchIntakeStatus = isActive ? "open" : "closed";

      return {
        id: doc._id,
        courseSlug: toSlug(courseName) || doc._id,
        courseTitle: courseName,
        school: normalizeSchool(doc.school),
        batchCode: (doc.batchId || "").trim(),
        startDate: (doc.startDate || "Upcoming Intake").trim(),
        monthLabel: (doc.startDate || "Upcoming").trim(),
        schedule: (doc.weeklyDays || "Mon – Fri").trim(),
        timing: (doc.timing || "9:30 AM – 2:00 PM").trim(),
        duration: formatDuration(doc),
        mode,
        campus,
        totalSeats,
        appliedSeats: 0,
        verifiedSeats: 0,
        seatsLeft: totalSeats,
        status,
        isActive,
        highlights: Array.isArray(doc.highlights)
          ? doc.highlights
              .map((h) => (typeof h === "string" ? h.trim() : ""))
              .filter(Boolean)
              .slice(0, 2)
          : [],
      };
    })
    .filter((item) => item.isActive);

  return {
    ...courseCalendarConfig,
    intakeOpen,
    buttonLabel: "Batch Calendar",
    buttonBadge: "Campus Intake",
    heading: "Upcoming Campus Batches",
    subheading:
      "View upcoming campus intake dates, check remaining seats, and reserve your spot early.",
    batches: mapped,
  };
}