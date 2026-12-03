"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, GraduationCap, Compass } from "lucide-react";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  track: string;
  bio: string;
  avatar: string;
}

const DUMMY_TEAM: TeamMember[] = [
  {
    id: "arjun-nair",
    name: "Arjun Nair",
    role: "Lead Hardware & Diagnostics Team",
    track: "Mobile & Laptop Service",
    bio: "Guides learners through chip-level troubleshooting, schematic reading, and real bench diagnostics.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: "meera-menon",
    name: "Meera Menon",
    role: "Senior Finance & Accounting Team",
    track: "Corporate Finance",
    bio: "Focuses on practical bookkeeping, financial reporting workflows, and real-world ledger accuracy.",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: "rohan-das",
    name: "Rohan Das",
    role: "Operations & Administration Team",
    track: "Management & Admin",
    bio: "Supports learners on workplace coordination, business documentation, and structured office execution.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: "fathima-sherin",
    name: "Fathima Sherin",
    role: "Academic Curriculum & Lab Lead",
    track: "Practical Labs",
    bio: "Designs hands-on lab checklists and weekly review milestones so every learner builds steady habits.",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: "karthik-pillai",
    name: "Karthik Pillai",
    role: "Career Readiness & Coaching Team",
    track: "Career Guidance",
    bio: "Prepares trainees for practical skill assessments, clear communication, and early workplace confidence.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: "ananya-krishnan",
    name: "Ananya Krishnan",
    role: "Systems & Workflow Specialist",
    track: "Hybrid & Digital Tools",
    bio: "Supports structured digital documentation, tracking tools, and hybrid learning workflows.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: "salman-faris",
    name: "Salman Faris",
    role: "Technical Lab Instructor",
    track: "Hardware Bench",
    bio: "Helps learners master safe tool handling, component testing, and step-by-step fault isolation.",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: "divya-joseph",
    name: "Divya Joseph",
    role: "Student Success & Counselling Lead",
    track: "Learner Support",
    bio: "Provides individualized progress check-ins and helps students stay aligned with their goals.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=85",
  },
];

const TEAM_STATS = [
  {
    value: "03",
    label: "Flagship Tracks",
    icon: Compass,
    accent: "text-[#84CDA7]",
  },
  {
    value: "1:1",
    label: "Team Reviews",
    icon: Users,
    accent: "text-[#EDD2A2]",
  },
  {
    value: "100%",
    label: "Hands-On Focus",
    icon: GraduationCap,
    accent: "text-[#F8F7E6]",
  },
];

interface MeetOurTeamSectionProps {
  members?: TeamMember[];
}

export function MeetOurTeamSection({
  members = DUMMY_TEAM,
}: MeetOurTeamSectionProps) {
  const [activeMember, setActiveMember] = useState<TeamMember | null>(null);

  if (!members || members.length === 0) return null;

  return (
    <section
      id="meet-our-team"
      data-navbar-theme="dark"
      className="relative w-full py-20 lg:py-28 px-4 sm:px-[8%] lg:px-[12%] bg-[#152B23] text-[#F8F7E6] border-t border-[#C8A065]/30 overflow-hidden"
    >
      {/* Subtle Top Brand Glow matching reference header wash */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(132, 205, 167, 0.22), rgba(237, 210, 162, 0.12) 45%, transparent 75%)",
        }}
        className="pointer-events-none inset-x-0 top-0 h-80 absolute"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* Top Header Row (Centered Display Title) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center text-center gap-5"
        >
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.06] text-[#F8F7E6]">
              Meet our
              <span className="text-[#84CDA7] mt-1 px-3">Team</span>
            </h2>
          </div>
        </motion.div>

        {/* 4-Column Portrait Cards Grid: Each Card Rises Sequentially From Bottom */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {members.map((member, index) => {
            const isSelected = activeMember?.id === member.id;

            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.95,
                  delay: 0.2 + index * 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() =>
                  setActiveMember((prev) =>
                    prev?.id === member.id ? null : member
                  )
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveMember((prev) =>
                      prev?.id === member.id ? null : member
                    );
                  }
                }}
                aria-label={`${member.name}, ${member.role}`}
                className={`group relative h-[340px] sm:h-[300px] rounded-3xl overflow-hidden bg-[#1D3A2F] border transition-colors duration-300 cursor-pointer select-none will-change-transform ${
                  isSelected
                    ? "border-[#84CDA7] ring-2 ring-[#84CDA7]/50"
                    : "border-[#C8A065]/30 hover:border-[#84CDA7]/70"
                }`}
              >
                {/* Monochrome / Editorial Portrait */}
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full object-cover object-top grayscale contrast-110 group-hover:scale-105 transition-transform duration-500"
                />

                {/* Bottom Dark Gradient Overlay for Name & Role */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0D1E18] via-[#0D1E18]/75 to-transparent pointer-events-none"
                />

                {/* Bottom Name & Role */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                  <div className="min-w-0 space-y-0.5">
                    <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#F8F7E6] leading-tight truncate">
                      {member.name}
                    </h3>
                    <p className="text-xs text-[#EDD2A2] truncate">
                      {member.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}