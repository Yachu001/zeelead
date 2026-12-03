"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Users, GraduationCap, Compass } from "lucide-react";

interface MentorMember {
  id: string;
  name: string;
  role: string;
  track: string;
  bio: string;
  avatar: string;
  angleDeg: number;
}

const DUMMY_MENTORS: MentorMember[] = [
  {
    id: "arjun-nair",
    name: "Arjun Nair",
    role: "Lead Hardware & Diagnostics Mentor",
    track: "Mobile & Laptop Service",
    bio: "Guides learners through chip-level troubleshooting, schematic reading, and real bench diagnostics.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    angleDeg: -90,
  },
  {
    id: "meera-menon",
    name: "Meera Menon",
    role: "Senior Finance & Accounting Mentor",
    track: "Corporate Finance",
    bio: "Focuses on practical bookkeeping, financial reporting workflows, and real-world ledger accuracy.",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    angleDeg: -45,
  },
  {
    id: "rohan-das",
    name: "Rohan Das",
    role: "Operations & Administration Mentor",
    track: "Management & Admin",
    bio: "Mentors students on workplace coordination, business documentation, and structured office execution.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    angleDeg: 0,
  },
  {
    id: "fathima-sherin",
    name: "Fathima Sherin",
    role: "Academic Curriculum & Lab Lead",
    track: "Practical Labs",
    bio: "Designs hands-on lab checklists and weekly review milestones so every learner builds steady habits.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80",
    angleDeg: 45,
  },
  {
    id: "karthik-pillai",
    name: "Karthik Pillai",
    role: "Career Readiness & Interview Coach",
    track: "Career Guidance",
    bio: "Prepares trainees for practical skill assessments, clear communication, and early workplace confidence.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80",
    angleDeg: 90,
  },
  {
    id: "ananya-krishnan",
    name: "Ananya Krishnan",
    role: "Systems & Workflow Specialist",
    track: "Hybrid & Digital Tools",
    bio: "Supports structured digital documentation, tracking tools, and hybrid learning workflows.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    angleDeg: 135,
  },
  {
    id: "salman-faris",
    name: "Salman Faris",
    role: "Technical Lab Instructor",
    track: "Hardware Bench",
    bio: "Helps learners master safe tool handling, component testing, and step-by-step fault isolation.",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80",
    angleDeg: 180,
  },
  {
    id: "divya-joseph",
    name: "Divya Joseph",
    role: "Student Success & Counselling Lead",
    track: "Learner Support",
    bio: "Provides individualized progress check-ins and helps students stay aligned with their goals.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
    angleDeg: 225,
  },
];

const INSTITUTION_STATS = [
  {
    value: "03",
    label: "Flagship Tracks",
    icon: Compass,
    accent: "text-[#84CDA7]",
  },
  {
    value: "1:1",
    label: "Mentor Reviews",
    icon: Users,
    accent: "text-[#EDD2A2]",
  },
  {
    value: "100%",
    label: "Hands-On Focus",
    icon: GraduationCap,
    accent: "text-[#C8A065]",
  },
];

export function MeetOurMentorsSection() {
  const [selectedMentor, setSelectedMentor] = useState<MentorMember>(
    DUMMY_MENTORS[0]
  );

  const orbitRadiusPercent = 36.5;

  return (
    <section
      id="meet-our-mentors"
      data-navbar-theme="dark"
      className="relative w-full py-20 lg:py-38 px-4 sm:px-8 lg:px-14 bg-[#152B23] text-[#F8F7E6] border-t border-[#C8A065]/30 overflow-hidden"
    >
      {/* Brand Ambient Glows (Vista Blue & Twine) */}
      <div
        aria-hidden="true"
        className="pointer-events-none -top-24 -left-24 w-96 h-96 rounded-full bg-[#84CDA7]/10 blur-3xl absolute"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#C8A065]/10 blur-3xl absolute"
      />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* LEFT COLUMN (6 cols): Tag, Headline, Copy, 3 Stats, CTA */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F201A] border border-[#C8A065]/40 text-[11px] font-bold uppercase tracking-widest text-[#EDD2A2]">
            <span className="w-2 h-2 rounded-full bg-[#84CDA7]" />
            <span>Meet Our Mentors</span>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#F8F7E6]">
              Connected Mentors.
              <span className="block text-[#84CDA7] mt-1">
                Shared Mission.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#F8F7E6]/80 leading-relaxed max-w-xl">
              A dedicated group of instructors, practitioners, and career
              guides at Zeelead—united by practical training, honest feedback,
              and helping every learner build real-world capability.
            </p>
          </div>

          {/* 3 Stat Cards */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl pt-1">
            {INSTITUTION_STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#0F201A]/90 border border-[#C8A065]/30 p-3.5 sm:p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`font-heading text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight ${stat.accent}`}
                    >
                      {stat.value}
                    </span>
                    <Icon className="w-4 h-4 text-[#EDD2A2]/85 shrink-0" />
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#F8F7E6]/75 leading-snug">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="pt-1 flex flex-wrap items-center gap-4">
            <Link
              href="/team"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#84CDA7] hover:bg-[#EDD2A2] border border-[#84CDA7] hover:border-[#EDD2A2] text-[#152B23] font-heading font-bold text-xs sm:text-sm transition-colors"
            >
              <span>Meet the Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN (6 cols): Circular Mentor Ring + Active Mentor Detail */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center space-y-5">
          {/* Concentric Ring Container */}
          <div className="relative w-[310px] h-[310px] sm:w-[390px] sm:h-[390px] xl:w-[420px] xl:h-[420px] rounded-full bg-[#1C382E]/90 border border-[#C8A065]/40 flex items-center justify-center shadow-2xl">
            {/* Inner Ring Track */}
            <div
              aria-hidden="true"
              className="w-[62%] h-[62%] rounded-full bg-[#152B23] border border-[#84CDA7]/35 flex flex-col items-center justify-center text-center px-4"
            >
              <p className="font-heading text-base sm:text-xl font-extrabold text-[#F8F7E6] leading-tight">
                One team.
              </p>
              <p className="font-heading text-base sm:text-xl font-extrabold text-[#84CDA7] leading-tight mt-0.5">
                One vision.
              </p>
              <span className="text-[10px] uppercase tracking-widest text-[#EDD2A2] mt-2">
                Click a mentor
              </span>
            </div>

            {/* Perimeter Mentor Portraits */}
            {DUMMY_MENTORS.map((mentor) => {
              const rad = (mentor.angleDeg * Math.PI) / 180;
              const leftPct = 50 + orbitRadiusPercent * Math.cos(rad);
              const topPct = 50 + orbitRadiusPercent * Math.sin(rad);
              const isSelected = selectedMentor.id === mentor.id;

              return (
                <button
                  key={mentor.id}
                  type="button"
                  onClick={() => setSelectedMentor(mentor)}
                  onMouseEnter={() => setSelectedMentor(mentor)}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                  }}
                  aria-label={`View ${mentor.name}, ${mentor.role}`}
                  className={`-translate-x-1/2 -translate-y-1/2 absolute w-11 h-11 sm:w-13 sm:h-13 rounded-full overflow-hidden border-2 transition-all duration-200 cursor-pointer focus:outline-none ${
                    isSelected
                      ? "border-[#84CDA7] ring-2 ring-[#EDD2A2]/60 scale-115 shadow-[0_0_20px_rgba(132,205,167,0.45)] z-20"
                      : "border-[#C8A065]/70 hover:border-[#EDD2A2] hover:scale-105 z-10"
                  }`}
                >
                  <img
                    src={mentor.avatar}
                    alt={mentor.name}
                    className="w-full h-full object-cover object-center"
                  />
                </button>
              );
            })}
          </div>

          {/* Selected Mentor Info Card */}
          <div className="w-full max-w-md rounded-2xl bg-[#0F201A]/95 border border-[#C8A065]/35 p-4 text-left space-y-1">
            <div className="flex items-center justify-between gap-2">
              <p className="font-heading text-sm sm:text-base font-extrabold text-[#F8F7E6]">
                {selectedMentor.name}
              </p>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#A54C2E]/25 text-[#EDD2A2] border border-[#A54C2E]/50">
                {selectedMentor.track}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#84CDA7]">
              {selectedMentor.role}
            </p>
            <p className="text-xs text-[#F8F7E6]/80 leading-relaxed pt-0.5">
              {selectedMentor.bio}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}