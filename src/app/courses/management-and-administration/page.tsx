import { ManagementCoursePageDesignPreview } from "@/components/courses/ManagementCoursePageDesignPreview";
import { fetchSiteSettings, fetchTeamMembers } from "@/lib/sanity/queries";
import { resolveSiteSettings } from "@/lib/siteSettings";
import { getCourseMentors } from "@/lib/teamMembers";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ManagementCoursePage() {
  const [rawSettings, rawTeam] = await Promise.all([
    fetchSiteSettings(),
    fetchTeamMembers(),
  ]);

  const siteSettings = resolveSiteSettings(rawSettings);
  const managementMentors = getCourseMentors(rawTeam, "Management", 4);

  return (
    <ManagementCoursePageDesignPreview
      siteSettings={siteSettings}
      mentors={managementMentors}
    />
  );
}