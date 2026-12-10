"use client";

import { useState } from "react";
import { Cpu, MapPin, Smartphone } from "lucide-react";

export interface TechTargetRolesAndIndustriesProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  rolesHeading?: string;
  rolesSubtitle?: string;
  roles?: string[];
  industriesHeading?: string;
  industriesSubtitle?: string;
  industries?: string[];
}

const DEFAULT_ROLES = [
  "Mobile Service Technician",
  "Laptop Hardware & Board Technician",
  "Chip-Level & Micro-Soldering Specialist",
  "Service Desk & Technician Lead",
];

const DEFAULT_INDUSTRIES = [
  "Smartphone & Laptop Service Centers",
  "Refurbished & Pre-Owned Tech Hubs",
  "Corporate IT & Institutional Support",
  "Independent Service Bench & Entrepreneurship",
];

export function TechTargetRolesAndIndustries({
  eyebrow = "CAREER OUTCOMES • TECH TRACK",
  heading = "What You Become & Where You Will Be",
  subheading = "Roles you step into and workplaces where practical mobile and laptop servicing skills are in demand.",
  rolesHeading = "What You Become",
  rolesSubtitle = "Technician & Specialist Roles",
  roles = DEFAULT_ROLES,
  industriesHeading = "Where You Will Be",
  industriesSubtitle = "Hardware & Device Services",
  industries = DEFAULT_INDUSTRIES,
}: TechTargetRolesAndIndustriesProps) {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState<string>(
    industries[industries.length - 1] ?? ""
  );

  return (
    <section
      id="tech-target-roles-and-industries"
      data-navbar-theme="dark"
      aria-labelledby="tech-where-what-heading"
      className="relative w-full py-14 sm:py-18 lg:py-20 px-4 sm:px-8 lg:px-14 bg-gradient-to-b from-[#071A10] via-[#152B23] to-[#071A10] text-[#F8F7E6] border-y border-[#C8A065]/25 overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-[min(920px,90vw)] rounded-full bg-[#84CDA7]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-8">
        {/* Section Title */}
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#84CDA7]">
            {eyebrow}
          </p>
          <h2
            id="tech-where-what-heading"
            className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#F8F7E6]"
          >
            {heading}
          </h2>
          <p className="text-xs sm:text-sm text-[#F8F7E6]/75 leading-relaxed">
            {subheading}
          </p>
        </div>

        {/* Two-Card Pill Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT CARD: WHAT YOU BECOME */}
          <div className="rounded-[2rem] border border-[#C8A065]/30 bg-[#071A10]/80 backdrop-blur-sm p-6 sm:p-7 space-y-4 shadow-[0_14px_34px_rgba(0,0,0,0.35)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#84CDA7]">
                <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{rolesHeading}</span>
              </span>
              <span className="text-[11px] font-bold text-[#F8F7E6]/65">
                {rolesSubtitle}
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {roles.map((role) => {
                const isSelected = selectedRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() =>
                      setSelectedRole((prev) => (prev === role ? null : role))
                    }
                    className={`rounded-full px-4 py-2 text-xs font-bold border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#84CDA7] text-[#071A10] border-[#84CDA7]"
                        : "bg-[#152B23] text-[#F8F7E6] border-[#C8A065]/35 hover:border-[#84CDA7]"
                    }`}
                  >
                    {role}
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT CARD: WHERE YOU WILL BE */}
          <div className="rounded-[2rem] border border-[#C8A065]/30 bg-[#071A10]/80 backdrop-blur-sm p-6 sm:p-7 space-y-4 shadow-[0_14px_34px_rgba(0,0,0,0.35)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#EDD2A2]">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{industriesHeading}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#F8F7E6]/65">
                <Cpu
                  className="h-3.5 w-3.5 text-[#84CDA7] shrink-0"
                  aria-hidden="true"
                />
                <span>{industriesSubtitle}</span>
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {industries.map((industry) => {
                const isSelected = selectedIndustry === industry;
                return (
                  <button
                    key={industry}
                    type="button"
                    onClick={() => setSelectedIndustry(industry)}
                    className={`rounded-full px-4 py-2 text-xs font-bold border transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#EDD2A2] text-[#071A10] border-[#EDD2A2]"
                        : "bg-[#152B23] text-[#F8F7E6] border-[#C8A065]/35 hover:border-[#EDD2A2]"
                    }`}
                  >
                    {industry}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TechTargetRolesAndIndustries;