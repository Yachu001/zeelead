"use client";

import type { ResolvedSiteSettings } from "@/lib/siteSettings";
import type { ResolvedTeamMember } from "@/lib/teamMembers";
import TechHeroSection from "./TechHeroSection";
import { TechOurCourse } from "./TechOurCourse";
import { TechAdmission } from "./TechAdmission";
import { TechMentors } from "./TechMentors";
import TechTargetRolesAndIndustries from "./TechTargetRolesAndIndustries";
import TechSkills from "./TechSkills";
import TechCertifications from "./TechCertifications";
import TechFaq from "./TechFaq";
import TechContactSection from "./TechContactSection";

export interface TechCoursePageDesignPreviewProps {
  siteSettings?: ResolvedSiteSettings;
  mentors?: ResolvedTeamMember[];
}

export function TechCoursePageDesignPreview({
  siteSettings,
  mentors = [],
}: TechCoursePageDesignPreviewProps) {
  return (
    <div
      style={
        {
          "--brand-blue": "#3155ff",
          "--brand-lime": "#c8ff3d",
          "--brand-offwhite": "#F5F4ef",
          "--brand-ink": "#101010",
          fontFamily: '"Inter", sans-serif',
        } as React.CSSProperties
      }
      className="min-h-screen bg-[var(--brand-offwhite)] text-[var(--brand-ink)] antialiased selection:bg-[var(--brand-lime)] selection:text-[var(--brand-ink)]"
    >
      {/* Display font helper ("Unbounded") + motion/marquee rules */}
      <style>{`
        .font-display-unbounded {
          font-family: "Unbounded", system-ui, sans-serif;
          font-weight: 900;
          text-transform: uppercase;
        }
        @keyframes course-marquee-scroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-course-marquee {
          display: flex;
          width: max-content;
          animation: course-marquee-scroll 24s linear infinite;
        }
        .marquee-wrapper:hover .animate-course-marquee {
          animation-play-state: paused;
        }
        @keyframes gentle-float-in {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-gentle-in {
          animation: gentle-float-in 0.55s ease-out both;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-course-marquee,
          .animate-gentle-in {
            animation: none !important;
          }
        }
      `}</style>

      <main>
        <TechHeroSection />
        <TechOurCourse />
        <TechAdmission />
        <TechSkills />
        <TechTargetRolesAndIndustries />
        <TechMentors cmsMentors={mentors} />
        <TechCertifications />
        <TechFaq />
        <TechContactSection siteSettings={siteSettings} />
      </main>
    </div>
  );
}