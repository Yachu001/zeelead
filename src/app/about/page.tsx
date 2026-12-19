import { AboutPageLayout } from "@/components/about/AboutPageLayout";
import { fetchSiteSettings, fetchTeamMembers } from "@/lib/sanity/queries";
import { resolveSiteSettings } from "@/lib/siteSettings";
import { getAboutTeamMembers } from "@/lib/teamMembers";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AboutPage() {
  const [rawSettings, rawTeam] = await Promise.all([
    fetchSiteSettings(),
    fetchTeamMembers(),
  ]);

  const siteSettings = resolveSiteSettings(rawSettings);
  const aboutTeamMembers = getAboutTeamMembers(rawTeam);

  return (
    <main className="min-h-screen bg-[#152B23]">
      <AboutPageLayout
        siteSettings={siteSettings}
        teamMembers={aboutTeamMembers}
      />
    </main>
  );
}