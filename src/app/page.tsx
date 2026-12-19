import { fetchSiteSettings, fetchTeamMembers } from "@/lib/sanity/queries";
import { resolveSiteSettings } from "@/lib/siteSettings";
import { getHomeTeamMembers } from "@/lib/teamMembers";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeInfrastructureCarousel } from "@/components/home/HomeInfrastructureCarousel";
import { ZeeleadMarqueeCardsSection } from "@/components/home/ZeeleadMarqueeCardsSection";
import { OurProgramsSection } from "@/components/home/OurProgramsSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";
import { AboutSection } from "@/components/home/AboutSection";
import { MeetOurTeamSection } from "@/components/home/MeetOurTeamSection";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  const [rawSettings, rawTeam] = await Promise.all([
    fetchSiteSettings(),
    fetchTeamMembers(),
  ]);

  const siteSettings = resolveSiteSettings(rawSettings);
  const homeTeamMembers = getHomeTeamMembers(rawTeam);

  return (
    <div className="flex flex-col bg-[#152B23]">
      <HeroSection />
      <AboutSection />
      <ZeeleadMarqueeCardsSection />
      <OurProgramsSection />
      <div className="py-0 bg-[#F8F7E6]">
        <HomeInfrastructureCarousel />
      </div>
      <WhyChooseUsSection />
      <MeetOurTeamSection members={homeTeamMembers} />
      <FaqSection />
      <ContactSection siteSettings={siteSettings} />
    </div>
  );
}