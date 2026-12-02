"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, Sparkles } from "lucide-react";

export interface MentorItem {
  id: string;
  name: string;
  role: string;
  track: string;
  quote: string;
  imageUrl: string;
}

const DEFAULT_MENTORS: MentorItem[] = [
  {
    id: "arjun-nair",
    name: "Arjun Nair",
    role: "Lead Hardware & Diagnostics Mentor",
    track: "Mobile & Laptop Service",
    quote:
      "Real confidence comes from opening devices, tracing faults step by step, and solving practical issues on the bench.",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "meera-menon",
    name: "Meera Menon",
    role: "Applied Finance & Accounting Mentor",
    track: "Finance & Accounting",
    quote:
      "We focus on clean bookkeeping habits, accurate reconciliation, and understanding how numbers support real businesses.",
    imageUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "rohan-das",
    name: "Rohan Das",
    role: "Operations & Administration Mentor",
    track: "Management & Admin",
    quote:
      "Strong workplace habits—clear coordination, structured workflows, and calm problem solving—set learners apart early.",
    imageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "ananya-krishnan",
    name: "Ananya Krishnan",
    role: "Practical Lab & Career Guide",
    track: "Hands-On Mentorship",
    quote:
      "Every learner starts at a different point; our job is to keep guidance clear, practical, and steady from day one.",
    imageUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=85",
  },
];

const MARQUEE_ITEMS = Array.from({ length: 10 });

interface MeetOurMentorsSectionProps {
  mentors?: MentorItem[];
}

export function MeetOurMentorsSection({
  mentors = DEFAULT_MENTORS,
}: MeetOurMentorsSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(mentors[0]?.id ?? "");
  const [logoSrc, setLogoSrc] = useState("/images/logo.png");

  if (!mentors || mentors.length === 0) return null;

  const selectedMentor =
    mentors.find((m) => m.id === selectedId) ?? mentors[0];

  return (
    <section
      id="meet-our-mentors"
      className="w-full bg-[#F8F7E6] text-[#152B23] overflow-x-clip"
    >
      <style jsx>{`
        @keyframes mentorsMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-mentors-marquee {
          display: flex;
          width: max-content;
          animation: mentorsMarquee 26s linear infinite;
        }
        .mentors-marquee-wrap:hover .animate-mentors-marquee {
          animation-play-state: paused;
        }
      `}</style>

      {/* TOP TIMBER GREEN MARQUEE BAR (-2° SLOPE) WITH LOGO (/images/logo.png) */}
      <div className="relative w-full py-5 sm:py-6 flex items-center justify-center overflow-hidden select-none">
        <div
          style={{ transform: "rotate(-2deg)" }}
          className="mentors-marquee-wrap relative w-[112%] py-1.5 bg-[#152B23] text-[#F8F7E6] border-y border-[#C8A065]/35 shadow-md overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#152B23] to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#152B23] to-transparent z-10"
          />

          <div className="animate-mentors-marquee items-center">
            {[0, 1].map((trackIdx) => (
              <div
                key={`mentor-marquee-${trackIdx}`}
                aria-hidden={trackIdx === 1}
                className="flex items-center shrink-0"
              >
                {MARQUEE_ITEMS.map((_, i) => (
                  <div
                    key={`mentor-marquee-item-${trackIdx}-${i}`}
                    className="flex items-center gap-6 sm:gap-10 px-4 sm:px-6"
                  >
                    {logoSrc ? (
                      <img
                        src={logoSrc}
                        alt="Zeelead"
                        onError={() => setLogoSrc("")}
                        className="h-5 sm:h-5 w-auto object-contain brightness-105"
                      />
                    ) : (
                      <span className="font-heading text-lg sm:text-xl font-extrabold tracking-tight lowercase text-[#F8F7E6]">
                        zeelead
                      </span>
                    )}
                    <span className="w-2 h-2 rounded-full bg-[#84CDA7]" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LIGHT-THEMED MEET OUR MENTORS CONTENT */}
      <div className="py-16 sm:py-20 lg:py-24 px-4 sm:px-[8%] lg:px-[12%]">
        <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
          {/* Centered Section Title */}
          <div className="text-center space-y-2.5 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#A54C2E]">
              <Sparkles className="w-3.5 h-3.5 text-[#152B23]" />
              <span>Guidance From Practitioners</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#152B23]">
              Meet Our{" "}
              <span className="inline-block bg-[#84CDA7] text-[#152B23] px-3.5 py-0.5 rounded-xl -rotate-1">
                Mentors
              </span>
            </h2>
          </div>

          {/* Main Showcase Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Featured Mentor Portrait (Left - 5 cols) */}
            <div className="md:col-span-5 flex">
              <div className="relative h-[304px] sm:h-[352px] md:h-[336px] min-h-[456px] w-full rounded-3xl overflow-hidden bg-[#EDD2A2]/35 border-2 border-[#152B23] shadow-md">
                <img
                  src={selectedMentor.imageUrl}
                  alt={selectedMentor.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Right Column: Selected Mentor Details + Clickable Mentor Selector Row (7 cols) */}
            <div className="md:col-span-7 flex flex-col justify-between gap-6">
              {/* Top Mentor Bio & Quote Card */}
              <div className="rounded-3xl bg-[#152B23] border border-[#C8A065]/35 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[#84CDA7]/20 border border-[#84CDA7]/35 text-[#84CDA7] text-[11px] font-bold uppercase tracking-wider">
                  <GraduationCap className="w-3.5 h-3.5 text-[#EDD2A2]" />
                  <span>{selectedMentor.track}</span>
                </div>

                <blockquote className="text-sm sm:text-base lg:text-lg text-[#F8F7E6] font-medium leading-relaxed">
                  &ldquo;{selectedMentor.quote}&rdquo;
                </blockquote>

                <div className="w-10 h-1 rounded-full bg-[#EDD2A2]" />

                <div className="flex flex-wrap items-end justify-between gap-3 pt-1">
                  <div>
                    <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#F8F7E6]">
                      {selectedMentor.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-[#84CDA7]">
                      {selectedMentor.role}
                    </p>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#152B23] text-xs font-heading font-bold transition-colors"
                  >
                    <span>Connect With Team</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#152B23]" />
                  </Link>
                </div>
              </div>

              {/* Bottom Clickable Mentor Thumbnails Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {mentors.map((mentor) => {
                  const isSelected = mentor.id === selectedMentor.id;
                  return (
                    <button
                      key={mentor.id}
                      type="button"
                      onClick={() => setSelectedId(mentor.id)}
                      aria-pressed={isSelected}
                      className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer bg-[#EDD2A2]/55 ${
                        isSelected
                          ? "border-[#152B23] ring-2 ring-[#84CDA7]"
                          : "border-[#C8A065]/40 hover:border-[#A54C2E] opacity-85 hover:opacity-100"
                      }`}
                    >
                      <div className="h-24 sm:h-28 w-full overflow-hidden bg-[#F8F7E6]">
                        <img
                          src={mentor.imageUrl}
                          alt={mentor.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-2.5">
                        <p
                          className={`font-heading text-xs font-extrabold truncate ${
                            isSelected ? "text-[#A54C2E]" : "text-[#152B23]"
                          }`}
                        >
                          {mentor.name}
                        </p>
                        <p className="text-[10px] text-[#152B23]/75 truncate">
                          {mentor.track}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}