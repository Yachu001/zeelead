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
import { HomeInfrastructureCarousel } from "@/components/home/HomeInfrastructureCarousel";
import { ZeeleadMarqueeCardsSection } from "@/components/home/ZeeleadMarqueeCardsSection";
import { OurProgramsSection } from "@/components/home/OurProgramsSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";
import { AboutSection } from "@/components/home/AboutSection";
import { MeetOurTeamSection } from "@/components/home/MeetOurTeamSection";
import { Hero1 } from "@/components/home/Hero1";
import { Hero2 } from "@/components/home/Hero2";
import { Hero3 } from "@/components/home/Hero3";
import { Hero4 } from "@/components/home/Hero4";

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
      <HeroSection />
      {/* <Hero1 /> */}
      {/* <Hero2 /> */}
      <AboutSection />
      <ZeeleadMarqueeCardsSection />
      <OurProgramsSection />
      <div className="py-0 bg-[#F8F7E6] ">
        <HomeInfrastructureCarousel />
      </div>
      <WhyChooseUsSection />
      <MeetOurTeamSection />
      <FaqSection />
      <ContactSection />
    </div>
  );
}