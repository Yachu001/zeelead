"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, MapPin, Sparkles } from "lucide-react";
import { AboutBookJourney } from "./AboutBookJourney";
import { AboutTeamSection } from "./AboutTeamSection";
import { ContactNavigationSection } from "./ContactNavigationSection";

interface AboutHeroSectionProps {
  onJumpToSection?: (sectionId: string) => void;
}



export function AboutPageLayout() {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F7E6] text-[#152B23]">
      <AboutBookJourney />
      <AboutTeamSection />
      <ContactNavigationSection />
     
    </main>
  );
}