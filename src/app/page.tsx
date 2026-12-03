import Link from "next/link";
import {
  ArrowRight,
  Clock,
  MapPin,
  CheckCircle2,
  PhoneCall,
  Calendar,
  Home,
} from "lucide-react";
import {
  coursesData,
  brandValues,
  teamPreviewData,
  blogPreviewData,
  siteConfig,
} from "@/data/siteData";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutInfrastructureSection } from "@/components/home/AboutInfrastructureSection";
import { AboutHoverClipSection } from "@/components/home/AboutHoverSection";
import { HomeInfrastructureSection } from "@/components/home/HomeInfrastructureSection";
import { HomeInfrastructureCarousel } from "@/components/home/HomeInfrastructureCarousel";
import { ZeeleadMarqueeCardsSection } from "@/components/home/ZeeleadMarqueeCardsSection";
import DemoWhite from "@/components/home/DemoWhite";
import { OurProgramsSection } from "@/components/home/OurProgramsSection";
import { BrandPillarsRibbon } from "@/components/home/BrandPillarsRibbon";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { MeetOurMentorsSection } from "@/components/home/MeetOurMentorsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";
import { AboutSection } from "@/components/home/AboutSection";
import { InstitutionalHighlightSection } from "@/components/home/InstitutionalHighlightSection";
import { MeetOurTeamSection } from "@/components/home/MeetOurTeamSection";

const applySteps = [
  {
    step: "01",
    title: "Enquire & Visit Campus",
    description:
      "Submit an enquiry or visit our Manjeri campus to explore our labs and meet our counselors.",
  },
  {
    step: "02",
    title: "Choose Your Program",
    description:
      "Compare syllabus modules, duration, and career paths across our three offline programs.",
  },
  {
    step: "03",
    title: "Confirm Seat & Start Learning",
    description:
      "Complete admission formalities at the campus desk and join the upcoming offline batch.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col bg-[#152B23]">
      {/* 1. HERO SECTION (White) */}
      <HeroSection />

      {/* 1B. ABOUT & INFRASTRUCTURE SHOWCASE (Pure Black Theme) */}

        <AboutSection />
        <ZeeleadMarqueeCardsSection />
      {/* <AboutHoverClipSection /> */}
      {/* <HomeInfrastructureSection /> */}
      <OurProgramsSection />
      <div className="py-0 bg-[#F8F7E6] ">
        <HomeInfrastructureCarousel />
      </div>
      <div className="">
        <WhyChooseUsSection />
      </div>
      <div className="">
        <MeetOurTeamSection />
        {/* <MeetOurMentorsSection /> */}
      </div>
      {/* <InstitutionalHighlightSection /> */}
      <FaqSection />
      <ContactSection />
      

      {/* 2. THREE OFFLINE COURSES SECTION (Light Rum Swizzle) */}

      {/* 3. WHY CHOOSE US / BRAND CORE VALUES (Dark Timber Green) */}

      {/* 4. HOW TO APPLY IN 3 STEPS + INFRASTRUCTURE STRIP (Light Rum Swizzle) */}
      

      {/* 5. TEAM PREVIEW (Dark Timber Green) */}
      {/* 6. LATEST BLOG POSTS + CLOSING ENQUIRY BANNER (Light Rum Swizzle) */}
    </div>
  );
}