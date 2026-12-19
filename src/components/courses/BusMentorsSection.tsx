"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { MapPin } from "lucide-react";
import type { ResolvedTeamMember } from "@/lib/teamMembers";

export interface BusMentorsSectionProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  addressText?: string;
  logoSrc?: string;
  cmsMentors?: ResolvedTeamMember[];
}

const FACE =
  "absolute inset-0 overflow-hidden rounded-3xl border border-[#EDD2A2]/35 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

function ProfileShadowSilhouette({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[84%] w-full flex items-end justify-center overflow-hidden"
    >
      <div className="relative h-full w-full bg-gradient-to-b from-[#2A5242]/50 via-[#152B23] to-[#071A10]">
        <span className="pointer-events-none absolute left-1/2 top-[28%] -translate-x-1/2 -translate-y-1/2 font-heading text-[6.5rem] font-black leading-none text-[#84CDA7]/15 select-none">
          {initials || "ZM"}
        </span>
        <svg
          viewBox="0 0 100 100"
          className="absolute bottom-0 left-1/2 h-[92%] w-[92%] -translate-x-1/2 text-[#071A10]/85 drop-shadow-[0_-6px_16px_rgba(0,0,0,0.45)]"
        >
          <circle cx="50" cy="34" r="16" fill="currentColor" />
          <path
            d="M10 100 C10 70 30 60 50 60 C70 60 90 70 90 100 Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}

export function BusMentorsSection({
  eyebrow = "Management faculty",
  heading = "Meet Your Business Mentors",
  subheading = "Select a mentor’s ID card to see their experience and specialty.",
  addressText = "JSS Building, CH Baypass Junction, Manjeri, Malappuram, 676121",
  logoSrc = "/images/logo.png",
  cmsMentors = [],
}: BusMentorsSectionProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const cards = cmsMentors.slice(0, 4);

  if (cards.length === 0) return null;

  const logo =
    logoSrc && !logoFailed ? (
      <img src={logoSrc} alt="Zeelead" onError={() => setLogoFailed(true)} className="h-5 w-auto object-contain" />
    ) : (
      <span className="font-heading text-sm font-extrabold text-[#F8F7E6]">zeelead</span>
    );

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="bus-mentors"
        data-navbar-theme="dark"
        aria-labelledby="bus-mentors-heading"
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#071A10] via-[#12291F] to-[#071A10] px-4 py-16 text-[#F8F7E6] sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <header className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold text-[#84CDA7]">{eyebrow}</p>
            <h2
              id="bus-mentors-heading"
              className="font-heading mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F8F7E6]/75 sm:text-base">{subheading}</p>
          </header>

          <ul className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((mentor, i) => {
              const flipped = flippedId === mentor.id;
              const field = mentor.title || mentor.department || "Management Mentor";
              const experienceLabel = mentor.experience || "Campus Faculty";
              const specialtyLabel =
                mentor.expertise.length > 0
                  ? mentor.expertise.join(" • ")
                  : mentor.qualification || mentor.bio || "Operations & Leadership";
              const showImage = Boolean(mentor.imageUrl) && !failedImages[mentor.id];
              const toggle = () => setFlippedId(flipped ? null : mentor.id);

              return (
                // each card swings in on its lanyard, pivoting from the top
                <motion.li
                  key={mentor.id}
                  initial={{ opacity: 0, rotate: i % 2 ? -7 : 7 }}
                  whileInView={{ opacity: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    opacity: { duration: 0.4, delay: i * 0.12 },
                    rotate: { type: "spring", stiffness: 60, damping: 5, delay: i * 0.12 },
                  }}
                  style={{ transformOrigin: "top center" }}
                  className="mx-auto flex w-full max-w-[290px] flex-col items-center"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none relative z-10 -mb-[18px] h-16 w-4 rounded-b-sm bg-gradient-to-r from-[#0D5C2F] via-[#84CDA7] to-[#0D5C2F]"
                  />

                  <button
                    type="button"
                    aria-pressed={flipped}
                    aria-label={`${mentor.name}, ${field}. ${experienceLabel}. ${specialtyLabel}`}
                    onClick={toggle}
                    className="group h-[390px] w-full cursor-pointer rounded-3xl text-left [perspective:1400px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#84CDA7]"
                  >
                    <span
                      className={`relative block h-full w-full transition-transform duration-700 [transform-style:preserve-3d] ${
                        flipped ? "[transform:rotateY(180deg)]" : ""
                      }`}
                    >
                      {/* front */}
                      <span className={`${FACE} block bg-gradient-to-b from-[#2A5242] to-[#0B1C14] shadow-[0_22px_45px_rgba(0,0,0,0.45)]`}>
                        {showImage ? (
                          <img
                            src={mentor.imageUrl}
                            alt=""
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [mentor.id]: true,
                              }))
                            }
                            className="absolute inset-x-0 bottom-0 h-[84%] w-full object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <ProfileShadowSilhouette name={mentor.name} />
                        )}
                        <span className="absolute left-1/2 top-3 h-3 w-14 -translate-x-1/2 rounded-full border border-[#EDD2A2]/60 bg-[#071A10]" />
                        <span className="absolute right-4 top-8">{logo}</span>
                        <span className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-[#071A10] via-[#071A10]/90 to-transparent px-5 pb-5 pt-16">
                          <span className="font-heading block text-xl font-extrabold leading-tight">{mentor.name}</span>
                          <span className="mt-1 block text-[11px] font-bold leading-snug text-[#EDD2A2]">{field}</span>
                        </span>
                      </span>

                      {/* back */}
                      <span className={`${FACE} flex flex-col bg-[#F8F7E6] p-6 text-[#152B23] [transform:rotateY(180deg)]`}>
                        <span className="absolute left-1/2 top-3 h-3 w-14 -translate-x-1/2 rounded-full border border-[#C8A065] bg-[#071A10]" />
                        <span className="font-heading mt-8 block text-xl font-extrabold leading-tight">{mentor.name}</span>
                        <span className="mt-1 block text-[11px] font-bold text-[#A54C2E]">{field}</span>
                        <span className="mt-5 block border-t border-[#C8A065]/50 pt-5">
                          <span className="block text-xs text-[#152B23]/60">Experience</span>
                          <span className="font-heading mt-1 block text-base font-extrabold text-[#0D5C2F]">{experienceLabel}</span>
                        </span>
                        <span className="mt-5 block">
                          <span className="block text-xs text-[#152B23]/60">Specialty</span>
                          <span className="mt-1 block text-sm font-semibold leading-relaxed">{specialtyLabel}</span>
                        </span>
                        {/* decorative ID barcode */}
                        <span className="mt-auto block h-9 w-full bg-[repeating-linear-gradient(90deg,#152B23_0_2px,transparent_2px_5px,#152B23_5px_9px,transparent_9px_11px)]" />
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>

          {/* <p className="mt-12 flex items-start justify-center gap-2 text-center text-sm text-[#F8F7E6]/80">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#84CDA7]" aria-hidden="true" />
            <span>{addressText}</span>
          </p> */}
        </div>
      </section>
    </MotionConfig>
  );
}

export default BusMentorsSection;