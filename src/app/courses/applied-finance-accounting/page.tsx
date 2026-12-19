import { FinanceCoursePageDesignPreview } from "@/components/courses/FinanceCoursePageDesignPreview";
import { fetchSiteSettings, fetchTeamMembers } from "@/lib/sanity/queries";
import { resolveSiteSettings } from "@/lib/siteSettings";
import { getCourseMentors } from "@/lib/teamMembers";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function FinanceCoursePage() {
  const [rawSettings, rawTeam] = await Promise.all([
    fetchSiteSettings(),
    fetchTeamMembers(),
  ]);

  const siteSettings = resolveSiteSettings(rawSettings);
  const financeMentors = getCourseMentors(rawTeam, "Finance", 4);

  return (
    <FinanceCoursePageDesignPreview
      siteSettings={siteSettings}
      mentors={financeMentors}
    />
  );
}