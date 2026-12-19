"use client";

import type { ResolvedSiteSettings } from "@/lib/siteSettings";
import type { ResolvedTeamMember } from "@/lib/teamMembers";
import { AboutBookJourney } from "./AboutBookJourney";
import { AboutTeamSection } from "./AboutTeamSection";
import { ContactNavigationSection } from "./ContactNavigationSection";

export interface AboutPageLayoutProps {
  siteSettings?: ResolvedSiteSettings;
  teamMembers?: ResolvedTeamMember[];
}

export function AboutPageLayout({
  siteSettings,
  teamMembers = [],
}: AboutPageLayoutProps) {
  return (
    <main className="min-h-screen bg-[#F8F7E6] text-[#152B23]">
      <AboutBookJourney />
      <AboutTeamSection members={teamMembers} />
      <ContactNavigationSection siteSettings={siteSettings} />
    </main>
  );
}