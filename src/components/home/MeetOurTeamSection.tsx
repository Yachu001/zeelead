"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Sparkles, Compass } from "lucide-react";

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
    bio: "Prepares trainees for practical assessments, clear workplace communication, and career transitions.",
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

interface MeetOurTeamSectionProps {
  members?: TeamMember[];
}

export function MeetOurTeamSection({
  members = DUMMY_TEAM,
}: MeetOurTeamSectionProps) {
  const [openMobileId, setOpenMobileId] = useState<string | null>(null);

  if (!members || members.length === 0) return null;

  const toggleMobileCard = (id: string) => {
    setOpenMobileId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="meet-our-team"
      data-navbar-theme="dark"
      className="relative w-full py-16 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-16 bg-[#152B23] text-[#F8F7E6] border-t border-[#C8A065]/30 overflow-hidden"
    >
      {/* Subtle Top Brand Glow */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(132, 205, 167, 0.22), rgba(237, 210, 162, 0.12) 45%, transparent 75%)",
        }}
        className="pointer-events-none inset-x-0 top-0 h-80 absolute"
      />

      <div className="relative z-10 max-w-7xl mx-auto space-y-10 sm:space-y-12">
        {/* Top Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center text-center gap-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D1E18] border border-[#C8A065]/40 text-xs font-bold uppercase tracking-wider text-[#EDD2A2]">
            <Sparkles className="w-3.5 h-3.5 text-[#84CDA7]" />
            <span>Mentors &amp; Instructors</span>
          </div>

          <div className="space-y-2 max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.06] text-[#F8F7E6]">
              Meet our
              <span className="text-[#84CDA7] mt-1 px-3">Team</span>
            </h2>
          </div>
        </motion.div>

        {/* 2 Cards Per Row on Mobile, 4 Cards Per Row on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {members.map((member, index) => {
            const isMobileOpen = openMobileId === member.id;

            return (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 64 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.85,
                  delay: 0.12 + index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative h-[270px] sm:h-[340px] lg:h-[360px] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0D1E18] border transition-colors duration-300 select-none will-change-transform ${
                  isMobileOpen
                    ? "border-[#84CDA7] ring-2 ring-[#84CDA7]/40"
                    : "border-[#C8A065]/30 sm:hover:border-[#84CDA7]"
                }`}
              >
                {/* Portrait: B&W by default -> Color on Plus open (mobile) or Hover (sm+) */}
                <img
                  src={member.avatar}
                  alt={member.name}
                  className={`w-full h-full object-cover object-top contrast-110 transition-all duration-500 ${
                    isMobileOpen
                      ? "grayscale-0 scale-105"
                      : "grayscale sm:group-hover:grayscale-0 sm:group-hover:scale-105"
                  }`}
                />

                {/* Small-Screen (< sm): Plus Button in Top-Right Corner */}
                <button
                  type="button"
                  onClick={() => toggleMobileCard(member.id)}
                  aria-expanded={isMobileOpen}
                  aria-label={
                    isMobileOpen
                      ? `Close details for ${member.name}`
                      : `Show details for ${member.name}`
                  }
                  className={`sm:hidden absolute top-2.5 right-2.5 z-30 w-7 h-7 rounded-lg flex items-center justify-center transition-colors shadow-md cursor-pointer ${
                    isMobileOpen
                      ? "bg-[#84CDA7] text-[#152B23]"
                      : "bg-[#F8F7E6] text-[#152B23]"
                  }`}
                >
                  <Plus
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      isMobileOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>

                {/* Bottom-to-Mid Dark Gradient Overlay:
                    - Mobile (< sm): controlled by Plus button click
                    - sm and up: controlled by hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-[62%] sm:h-[56%] bg-gradient-to-t from-[#071A10] via-[#071A10]/92 to-transparent transition-opacity duration-350 ${
                    isMobileOpen
                      ? "opacity-100"
                      : "opacity-0 sm:group-hover:opacity-100"
                  }`}
                />

                {/* Default Bottom Name & Role (Hidden when overlay is active) */}
                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 p-3 sm:p-5 z-10 transition-all duration-350 ease-out ${
                    isMobileOpen
                      ? "-translate-y-8 opacity-0"
                      : "translate-y-0 opacity-100 sm:group-hover:-translate-y-12 sm:group-hover:opacity-0"
                  }`}
                >
                  <div className="bg-gradient-to-t from-[#071A10]/90 via-[#071A10]/55 to-transparent -m-3 sm:-m-5 p-3 sm:p-5 space-y-0.5">
                    <h3 className="font-heading text-sm sm:text-xl font-extrabold text-[#F8F7E6] leading-tight truncate">
                      {member.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs font-semibold text-[#EDD2A2] truncate">
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Expanded Content (Moves Up With Track & Bio on Plus Click for < sm, or Hover for sm+) */}
                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 p-3 sm:p-5 z-20 transition-all duration-350 ease-out space-y-1.5 sm:space-y-2 ${
                    isMobileOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
                  }`}
                >
                  <div className="space-y-0.5">
                    <h3 className="font-heading text-sm sm:text-xl font-extrabold text-[#F8F7E6] leading-tight truncate">
                      {member.name}
                    </h3>
                    <p className="text-[10px] sm:text-xs font-semibold text-[#EDD2A2] truncate">
                      {member.role}
                    </p>
                  </div>

                  <div className="pt-1.5 sm:pt-2 border-t border-[#84CDA7]/25 space-y-1 sm:space-y-1.5">
                    <div className="inline-flex items-center gap-1 text-[9.5px] sm:text-[11px] font-bold uppercase tracking-wider text-[#84CDA7]">
                      <Compass className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                      <span className="truncate">{member.track}</span>
                    </div>

                    <p className="text-[10.5px] sm:text-xs text-[#F8F7E6]/90 leading-snug sm:leading-relaxed line-clamp-3">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}