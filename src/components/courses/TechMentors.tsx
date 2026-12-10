"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { ArrowUp, BatteryFull, Signal, Sparkles, Wifi } from "lucide-react";

export interface MentorPhoneItem {
  id: string;
  name: string;
  /** Short title shown under the name, e.g. "Lead Hardware Mentor" */
  position: string;
  /** Shown in the hover overlay */
  role: string;
  experience: string;
  qualification?: string;
  expertise: string[];
  /** Cutout portrait image under public/images/mentors/... */
  image?: string;
  imageAlt?: string;
}

export interface TechMentorsProps {
  eyebrow?: string;
  heading?: string;
  highlight?: string;
  subheading?: string;
  mentors?: MentorPhoneItem[];
}

const DEFAULT_TECH_MENTORS: MentorPhoneItem[] = [
  {
    id: "tech-mentor-1",
    name: "Srang Aashan",
    position: "Lead Hardware Mentor",
    role: "Lead Hardware Mentor",
    experience: "12+ years",
    qualification: "Chip-Level & Schematic Specialist",
    expertise: ["Chip-Level Repair", "Schematics", "Power Rails"],
    image: "/images/mentors/mentor-1.webp",
  },
  {
    id: "tech-mentor-2",
    name: "Damu D",
    position: "Mobile Systems Mentor",
    role: "Mobile Systems Mentor",
    experience: "8+ years",
    qualification: "Mobile Diagnostics & OS",
    expertise: ["Android & iOS", "Display & Battery", "OS Recovery"],
    image: "/images/mentors/mentor-2-cutout.webp",
  },
  {
    id: "tech-mentor-3",
    name: "Damu Shelby",
    position: "Laptop & Rework Mentor",
    role: "Laptop & Rework Mentor",
    experience: "9+ years",
    qualification: "Rework & Board Diagnostics",
    expertise: ["Hot-Air Rework", "BIOS & UEFI", "Thermal Care"],
    image: "/images/mentors/mentor-4.webp",
  },
  {
    id: "tech-mentor-4",
    name: "Thankan Chettan",
    position: "Bench & Lab Mentor",
    role: "Bench & Lab Mentor",
    experience: "6+ years",
    qualification: "Lab SOPs & Service Desk",
    expertise: ["Fault Diagnosis", "Lab SOPs", "Service Care"],
    image: "/images/mentors/mentor-3.webp",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CUTOUT_BACKDROPS = [
  {
    cardBg: "from-[#FFFDF7] via-[#F5F3E8] to-[#EDD2A2]/70",
    glow: "bg-[#84CDA7]/35",
    fg: "#152B23",
    ghost: "rgba(21, 43, 35, 0.08)",
  },
  {
    cardBg: "from-[#152B23] via-[#0D5C2F] to-[#071A10]",
    glow: "bg-[#84CDA7]/25",
    fg: "#F8F7E6",
    ghost: "rgba(132, 205, 167, 0.14)",
  },
  {
    cardBg: "from-[#F8F7E6] via-[#EDD2A2]/55 to-[#C8A065]/40",
    glow: "bg-[#EDD2A2]/55",
    fg: "#152B23",
    ghost: "rgba(165, 76, 46, 0.10)",
  },
  {
    cardBg: "from-[#0D5C2F] via-[#152B23] to-[#071A10]",
    glow: "bg-[#EDD2A2]/25",
    fg: "#F8F7E6",
    ghost: "rgba(237, 210, 162, 0.14)",
  },
];

const overlayVariants: Variants = {
  rest: { y: "101%", transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
  open: { y: "0%", transition: { duration: 0.65, ease: EASE } },
};

const rowVariants: Variants = {
  rest: { opacity: 0, y: 18 },
  open: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE, delay: 0.22 + i * 0.07 },
  }),
};

const captionVariants: Variants = {
  rest: { opacity: 1, y: 0 },
  open: { opacity: 0, y: -10, transition: { duration: 0.25 } },
};

const cutoutVariants: Variants = {
  rest: { scale: 1.08, y: 0, transition: { duration: 0.65, ease: EASE } },
  open: { scale: 1.14, y: -5, transition: { duration: 0.75, ease: EASE } },
};

function CutoutPlaceholder({ name, index }: { name: string; index: number }) {
  const tone = CUTOUT_BACKDROPS[index % CUTOUT_BACKDROPS.length];
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={`relative h-full w-full bg-gradient-to-b ${tone.cardBg}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-[34%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl ${tone.glow}`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[26%] -translate-x-1/2 -translate-y-1/2 font-heading text-[7.5rem] font-black leading-none select-none"
        style={{ color: tone.ghost }}
      >
        {initials}
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        className="pointer-events-none absolute bottom-[18%] left-1/2 h-[88%] w-full -translate-x-1/2 drop-shadow-[0_14px_24px_rgba(7,26,16,0.38)]"
        style={{ color: tone.fg }}
      >
        <circle cx="50" cy="34" r="16" fill="currentColor" />
        <path
          d="M10 100 C10 70 30 60 50 60 C70 60 90 70 90 100 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

function MentorPhone({
  mentor,
  index,
}: {
  mentor: MentorPhoneItem;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const backdrop = CUTOUT_BACKDROPS[index % CUTOUT_BACKDROPS.length];

  const details: { label: string; value: string }[] = [
    { label: "Role", value: mentor.role },
    { label: "Experience", value: mentor.experience },
    ...(mentor.qualification
      ? [{ label: "Qualification", value: mentor.qualification }]
      : []),
  ];

  const showImage = Boolean(mentor.image) && !imgError;

  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease: EASE, delay: index * 0.1 }}
      className="mx-auto w-full max-w-[238px] sm:max-w-[246px]"
    >
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="relative aspect-[71.5/135] w-full"
      >
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-[14%] h-[3%] w-[3px] rounded-l-sm bg-[#263A31]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-[20%] h-[6%] w-[3px] rounded-l-sm bg-[#263A31]"
        />
        <span
          aria-hidden="true"
          className="absolute -left-[2.5px] top-[28%] h-[6%] w-[3px] rounded-l-sm bg-[#263A31]"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[2.5px] top-[24%] h-[10%] w-[3px] rounded-r-sm bg-[#263A31]"
        />

        <div
          role="button"
          tabIndex={0}
          aria-expanded={open}
          aria-label={`${mentor.name},${mentor.position}. ${mentor.role}.${mentor.experience} experience. Press Enter to ${
            open ? "hide" : "show"
          } details.`}
          onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
          onPointerUp={(e) => e.pointerType !== "mouse" && setOpen((v) => !v)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setOpen((v) => !v);
            }
            if (e.key === "Escape") setOpen(false);
          }}
          onBlur={() => setOpen(false)}
          className="h-full w-full cursor-pointer bg-gradient-to-b from-[#2C4A3E] via-[#152B23] to-[#071A10] p-[3px] shadow-[0_26px_54px_rgba(21,43,35,0.28),inset_0_0_0_1px_rgba(200,160,101,0.35)] outline-none focus-visible:ring-4 focus-visible:ring-[#0D5C2F]/45"
          style={{ borderRadius: "14% / 7.2%" }}
        >
          <div
            className="h-full w-full bg-[#071A10]"
            style={{ borderRadius: "13.4% / 6.9%", padding: "2.6%" }}
          >
            <motion.div
              animate={open ? "open" : "rest"}
              initial="rest"
              className={`relative h-full w-full overflow-hidden bg-gradient-to-b ${backdrop.cardBg}`}
              style={{ borderRadius: "11.5% / 6.0%" }}
            >
              <motion.div
                variants={cutoutVariants}
                className="pointer-events-none absolute inset-x-0 bottom-0 top-[3%] pb-[18%] flex items-end justify-center"
              >
                {showImage && mentor.image ? (
                  <div className="relative h-full w-full">
                    <Image
                      src={mentor.image}
                      alt={mentor.imageAlt ?? `${mentor.name},${mentor.position}`}
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 520px) 42vw, 246px"
                      onError={() => setImgError(true)}
                      className="h-full w-full scale-108 object-contain object-bottom drop-shadow-[0_14px_24px_rgba(7,26,16,0.38)]"
                    />
                  </div>
                ) : (
                  <CutoutPlaceholder name={mentor.name} index={index} />
                )}
              </motion.div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[16%] bg-gradient-to-b from-[#071A10]/45 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[46%] bg-gradient-to-t from-[#071A10] via-[#071A10]/70 to-transparent"
              />

              <motion.div
                variants={captionVariants}
                className="absolute inset-x-0 bottom-0 z-10 px-[8%] pb-[10%]"
              >
                <h3 className="font-heading text-lg font-black leading-tight tracking-tight text-[#F8F7E6] drop-shadow sm:text-xl">
                  {mentor.name}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#84CDA7] sm:text-sm">
                  {mentor.position}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-2.5 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#EDD2A2]"
                >
                  <ArrowUp className="h-3 w-3" />
                  Know more
                </span>
              </motion.div>

              <motion.div
                variants={overlayVariants}
                aria-hidden={!open}
                className="absolute inset-0 z-20 flex flex-col justify-end rounded-t-[1.75rem] border-t-2 border-[#84CDA7] bg-gradient-to-t from-[#071A10] via-[#152B23] to-[#0D5C2F] px-[8%] pb-[11%] pt-[20%] text-[#F8F7E6]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-15"
                  style={{
                    backgroundImage:
                      "radial-gradient(#84CDA7 1px, transparent 1px)",
                    backgroundSize: "14px 14px",
                  }}
                />

                <div className="relative">
                  <motion.span
                    custom={0}
                    variants={rowVariants}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#84CDA7] px-2.5 py-1 text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-[#071A10]"
                  >
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Mentor profile
                  </motion.span>

                  <motion.div custom={1} variants={rowVariants} className="mt-2.5">
                    <h3 className="font-heading text-lg font-black leading-tight tracking-tight text-[#F8F7E6] sm:text-xl">
                      {mentor.name}
                    </h3>
                    <p className="text-xs font-bold text-[#EDD2A2] sm:text-sm">
                      {mentor.position}
                    </p>
                  </motion.div>

                  <div className="my-3 border-t-2 border-dashed border-[#C8A065]/40" />

                  <dl className="space-y-2.5">
                    {details.map((d, i) => (
                      <motion.div key={d.label} custom={i + 2} variants={rowVariants}>
                        <dt className="font-mono text-[9.5px] font-black uppercase tracking-[0.2em] text-[#84CDA7]">
                          {d.label}
                        </dt>
                        <dd className="font-heading text-xs font-extrabold leading-snug text-[#F8F7E6] sm:text-sm">
                          {d.value}
                        </dd>
                      </motion.div>
                    ))}
                  </dl>

                  <motion.div
                    custom={details.length + 2}
                    variants={rowVariants}
                    className="mt-3.5"
                  >
                    <p className="mb-1.5 font-mono text-[9.5px] font-black uppercase tracking-[0.2em] text-[#EDD2A2]">
                      Expertise
                    </p>
                    <ul className="flex flex-wrap gap-1">
                      {mentor.expertise.slice(0, 4).map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full border border-[#84CDA7]/40 bg-[#071A10]/85 px-2 py-0.5 text-[10px] font-bold text-[#84CDA7]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-[11%] pt-[4.2%] text-[10px] font-bold text-[#F8F7E6]"
              >
                <span>9:41</span>
                <span className="flex items-center gap-1">
                  <Signal className="h-3 w-3" />
                  <Wifi className="h-3 w-3" />
                  <BatteryFull className="h-3.5 w-3.5" />
                </span>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[1.8%] z-40 flex h-[3.3%] w-[30%] -translate-x-1/2 items-center justify-end rounded-full bg-[#071A10] pr-[4%]"
              >
                <span className="h-[45%] aspect-square rounded-full bg-[#152B23] ring-1 ring-[#84CDA7]/25" />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[1.8%] left-1/2 z-40 h-1 w-[34%] -translate-x-1/2 rounded-full bg-[#F8F7E6]/75"
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function TechMentors({
  eyebrow = "FACULTY & LAB MENTORS",
  heading = "Meet Our",
  highlight = "Hardware Mentors",
  subheading = "Practical hardware instructors guiding your offline bench training at Manjeri campus.",
  mentors = DEFAULT_TECH_MENTORS,
}: TechMentorsProps) {
  const items = mentors.slice(0, 4);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="meet-our-mentors"
        data-navbar-theme="light"
        aria-labelledby="tech-mentors-heading"
        className="relative w-full overflow-hidden border-y border-[#C8A065]/35 bg-[#F8F7E6] px-6 py-16 text-[#152B23] sm:px-10 sm:py-20 lg:px-16 lg:py-24 xl:px-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/3 h-80 w-80 rounded-full bg-[#84CDA7]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-1/4 h-96 w-96 rounded-full bg-[#EDD2A2]/45 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="mx-auto max-w-3xl space-y-4 text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C8A065]/50 bg-[#FFFDF7] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#A54C2E] shadow-2xs sm:text-xs">
              <Sparkles
                className="h-3.5 w-3.5 text-[#0D5C2F]"
                aria-hidden="true"
              />
              {eyebrow}
            </span>

            <h2
              id="tech-mentors-heading"
              className="font-heading text-3xl font-black leading-[1.08] tracking-tight text-[#152B23] sm:text-5xl lg:text-6xl"
            >
              {heading}{" "}
              <span className="mt-1 inline-block rounded-xl bg-[#84CDA7] px-4 py-1 text-[#071A10] sm:mt-0">
                {highlight}
              </span>
            </h2>

            <p className="mx-auto max-w-2xl text-sm font-medium leading-relaxed text-[#152B23]/80 sm:text-base lg:text-lg">
              {subheading}
            </p>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 gap-x-5 gap-y-10 min-[520px]:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-6">
            {items.map((mentor, i) => (
              <MentorPhone key={mentor.id} mentor={mentor} index={i} />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default TechMentors;