import { TechCoursePageDesignPreview } from "@/components/courses/TechCoursePageDesignPreview";
import { fetchSiteSettings, fetchTeamMembers } from "@/lib/sanity/queries";
import { resolveSiteSettings } from "@/lib/siteSettings";
import { getCourseMentors } from "@/lib/teamMembers";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function TechCoursePage() {
  const [rawSettings, rawTeam] = await Promise.all([
    fetchSiteSettings(),
    fetchTeamMembers(),
  ]);

  const siteSettings = resolveSiteSettings(rawSettings);
  const techMentors = getCourseMentors(rawTeam, "Tech", 4);

  return (
    <TechCoursePageDesignPreview
      siteSettings={siteSettings}
      mentors={techMentors}
    />
  );
}