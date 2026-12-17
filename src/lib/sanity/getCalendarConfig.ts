import {
  courseCalendarConfig,
  type CourseBatchItem,
  type CourseCalendarConfig,
} from "@/data/courseCalendarData";
import { fetchActiveBatches, fetchSiteSettings } from "./queries";

export async function getLiveCourseCalendarConfig(): Promise<CourseCalendarConfig> {
  const [settings, sanityBatches] = await Promise.all([
    fetchSiteSettings(),
    fetchActiveBatches(),
  ]);

  const intakeOpen =
    typeof settings?.intakeOpen === "boolean"
      ? settings.intakeOpen
      : courseCalendarConfig.intakeOpen;

  if (!sanityBatches.length) {
    return {
      ...courseCalendarConfig,
      intakeOpen,
    };
  }

  const mapped: CourseBatchItem[] = sanityBatches.map((doc) => {
    const total = Math.max(1, Number(doc.totalCapacity || 20));
    const modeLabel = `${doc.deliveryType || "Offline"} • ${
      doc.location || "Manjeri Campus"
    }`;
    const durationLabel = doc.durationMonths
      ? `${doc.durationMonths} ${doc.durationMonths === 1 ? "Month" : "Months"}`
      : "Practical Batch";

    return {
      id: doc._id,
      courseSlug: doc.courseName.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      courseTitle: doc.courseName,
      school: doc.school || "Technology",
      batchCode: doc.batchId,
      startDate: doc.startDate || "Upcoming Intake",
      monthLabel: doc.startDate || "Upcoming",
      schedule: doc.weeklyDays || "Regular Schedule",
      timing: doc.timing || "As scheduled",
      duration: durationLabel,
      mode: modeLabel,
      campus: doc.location || "Manjeri Campus",
      totalSeats: total,
      seatsLeft: total,
      status: "open",
      highlights: [
        `${doc.deliveryType || "Offline"} batch`,
        `Batch ID: ${doc.batchId}`,
      ],
    };
  });

  return {
    ...courseCalendarConfig,
    intakeOpen,
    batches: mapped,
  };
}