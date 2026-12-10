"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { ArrowUp, BatteryFull, Signal, Sparkles, Wifi } from "lucide-react";

export interface FinMentors {
  id: string;
  name: string;
  /** Short title shown under the name, e.g. "Senior Accounts Mentor" */
  position: string;
  /** Shown in the hover overlay */
  role: string;
  experience: string;
  qualification?: string;
  expertise: string[];
  /** Portrait photo (e.g. "/mentors/rahul.jpg"). Leave empty to show a placeholder. */
  image?: string;
  imageAlt?: string;
}

export interface FinMentorsProps {
  eyebrow?: string;
  heading?: string;
  highlight?: string;
  subheading?: string;
  mentors?: FinMentor[];
}

// NOTE: placeholder people — replace with your real mentors and photos.
const DEFAULT_MENTORS: FinMentor[] = [
  {
    id: "mentor-1",
    name: "Rahul Nair",
    position: "Senior Accounts Mentor",
    role: "Lead Trainer – Accounting & ERP",
    experience: "12+ years",
    qualification: "M.Com, Tally Certified",
    expertise: ["Tally Prime", "Zoho Books", "Bookkeeping"],
  },
  {
    id: "mentor-2",
    name: "Anitha Joseph",
    position: "GST & Taxation Mentor",
    role: "Taxation & Compliance Trainer",
    experience: "9+ years",
    qualification: "Chartered Accountant",
    expertise: ["GST Returns", "TDS", "Income Tax"],
  },
  {
    id: "mentor-3",
    name: "Suresh Kumar",
    position: "MIS & Excel Mentor",
    role: "Finance Analytics Trainer",
    experience: "8+ years",
    qualification: "MBA Finance",
    expertise: ["Excel MIS", "Dashboards", "Modeling"],
  },
  {
    id: "mentor-4",
    name: "Fathima Rahman",
    position: "Audit & Compliance Mentor",
    role: "Audit Practice Trainer",
    experience: "10+ years",
    qualification: "CMA, B.Com",
    expertise: ["Audit", "Reconciliation", "Reporting"],
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PLACEHOLDER_TONES = [
  { bg: "from-[#FBB531] via-[#FDC658] to-[#C9860B]", fg: "#000000", ghost: "rgba(0,0,0,0.10)" },
  { bg: "from-[#3a3a3d] via-[#1c1c1e] to-black", fg: "#FBB531", ghost: "rgba(251,181,49,0.12)" },
  { bg: "from-[#FFE3A6] via-[#FDD27A] to-[#E2A12A]", fg: "#000000", ghost: "rgba(0,0,0,0.10)" },
  { bg: "from-[#555558] via-[#2b2b2d] to-[#0b0b0c]", fg: "#FDC658", ghost: "rgba(253,198,88,0.12)" },
];

/* -------------------------------------------------------------------------- */
/*  Variants                                                                   */
/* -------------------------------------------------------------------------- */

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

const photoVariants: Variants = {
  rest: { scale: 1, transition: { duration: 0.7, ease: EASE } },
  open: { scale: 1.08, transition: { duration: 0.9, ease: EASE } },
};

/* -------------------------------------------------------------------------- */
/*  Photo placeholder (used until real portraits are provided)                 */
/* -------------------------------------------------------------------------- */

function PhotoPlaceholder({ name, index }: { name: string; index: number }) {
  const tone = PLACEHOLDER_TONES[index % PLACEHOLDER_TONES.length];
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={`absolute inset-0 bg-gradient-to-b ${tone.bg}`}>
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 font-heading text-[9rem] font-black leading-none"
        style={{ color: tone.ghost }}
      >
        {initials}
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        className="absolute bottom-0 left-1/2 h-[68%] -translate-x-1/2 opacity-80"
        style={{ color: tone.fg }}
      >
        <circle cx="50" cy="34" r="16" fill="currentColor" />
        <path d="M10 100 C10 70 30 60 50 60 C70 60 90 70 90 100 Z" fill="currentColor" />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Smartphone                                                                 */
/* -------------------------------------------------------------------------- */

function MentorPhone({ mentor, index }: { mentor: FinMentor; index: number }) {
  const [open, setOpen] = useState(false);

  const details: { label: string; value: string }[] = [
    { label: "Role", value: mentor.role },
    { label: "Experience", value: mentor.experience },
    ...(mentor.qualification
      ? [{ label: "Qualification", value: mentor.qualification }]
      : []),
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease: EASE, delay: index * 0.1 }}
      className="mx-auto w-full max-w-[270px]"
    >
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.35, ease: EASE }}
        // Real smartphone proportions (≈ iPhone 15 Pro: 70.6 × 146.6 mm)
        className="relative aspect-[71.5/147.5] w-full"
      >
        {/* Side buttons */}
        <span aria-hidden="true" className="absolute -left-[2.5px] top-[14%] h-[3%] w-[3px] rounded-l-sm bg-[#2a2a2c]" />
        <span aria-hidden="true" className="absolute -left-[2.5px] top-[20%] h-[6%] w-[3px] rounded-l-sm bg-[#2a2a2c]" />
        <span aria-hidden="true" className="absolute -left-[2.5px] top-[28%] h-[6%] w-[3px] rounded-l-sm bg-[#2a2a2c]" />
        <span aria-hidden="true" className="absolute -right-[2.5px] top-[24%] h-[10%] w-[3px] rounded-r-sm bg-[#2a2a2c]" />

        {/* Titanium frame */}
        <div
          role="button"
          tabIndex={0}
          aria-expanded={open}
          aria-label={`${mentor.name}, ${mentor.position}. ${mentor.role}. ${mentor.experience} experience. Press Enter to ${open ? "hide" : "show"} details.`}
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
          className="h-full w-full cursor-pointer bg-gradient-to-b from-[#48484b] via-[#121213] to-[#48484b] p-[3px] shadow-[0_30px_60px_rgba(0,0,0,0.32),inset_0_0_0_1px_rgba(255,255,255,0.12)] outline-none focus-visible:ring-4 focus-visible:ring-black/40"
          style={{ borderRadius: "14% / 6.8%" }}
        >
          {/* Black bezel */}
          <div
            className="h-full w-full bg-black"
            style={{ borderRadius: "13.4% / 6.5%", padding: "2.6%" }}
          >
            {/* Screen */}
            <motion.div
              animate={open ? "open" : "rest"}
              initial="rest"
              className="relative h-full w-full overflow-hidden bg-black"
              style={{ borderRadius: "11.5% / 5.6%" }}
            >
              {/* Full-screen photo */}
              <motion.div variants={photoVariants} className="absolute inset-0">
                {mentor.image ? (
                  <Image
                    src={mentor.image}
                    alt={mentor.imageAlt ?? `${mentor.name}, ${mentor.position}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 520px) 45vw, 270px"
                    className="object-cover object-top"
                  />
                ) : (
                  <PhotoPlaceholder name={mentor.name} index={index} />
                )}
              </motion.div>

              {/* Legibility gradients */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[16%] bg-gradient-to-b from-black/45 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[48%] bg-gradient-to-t from-black/90 via-black/45 to-transparent"
              />

              {/* Name + position */}
              <motion.div
                variants={captionVariants}
                className="absolute inset-x-0 bottom-0 z-10 px-[8%] pb-[10%]"
              >
                <h3 className="font-heading text-xl font-black leading-tight tracking-tight text-white drop-shadow sm:text-2xl">
                  {mentor.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#FBB531]">
                  {mentor.position}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/60"
                >
                  <ArrowUp className="h-3 w-3" />
                  Know more
                </span>
              </motion.div>

              {/* Hover overlay: slides from bottom to top */}
              <motion.div
                variants={overlayVariants}
                aria-hidden={!open}
                className="absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-[#FBB531] via-[#FCC24F] to-[#FDD27A] px-[8%] pb-[11%] pt-[20%] text-black"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-15"
                  style={{
                    backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
                    backgroundSize: "14px 14px",
                  }}
                />

                <div className="relative">
                  <motion.span
                    custom={0}
                    variants={rowVariants}
                    className="inline-flex items-center gap-1.5 rounded-full bg-black px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FBB531]"
                  >
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Mentor profile
                  </motion.span>

                  <motion.div custom={1} variants={rowVariants} className="mt-3">
                    <h3 className="font-heading text-xl font-black leading-tight tracking-tight sm:text-2xl">
                      {mentor.name}
                    </h3>
                    <p className="text-sm font-bold text-black/75">{mentor.position}</p>
                  </motion.div>

                  <div className="my-4 border-t-2 border-dashed border-black/30" />

                  <dl className="space-y-3">
                    {details.map((d, i) => (
                      <motion.div key={d.label} custom={i + 2} variants={rowVariants}>
                        <dt className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-black/60">
                          {d.label}
                        </dt>
                        <dd className="font-heading text-sm font-extrabold leading-snug sm:text-[15px]">
                          {d.value}
                        </dd>
                      </motion.div>
                    ))}
                  </dl>

                  <motion.div
                    custom={details.length + 2}
                    variants={rowVariants}
                    className="mt-4"
                  >
                    <p className="mb-1.5 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-black/60">
                      Expertise
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {mentor.expertise.slice(0, 4).map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full bg-black px-2.5 py-1 text-[10px] font-bold text-[#FBB531] sm:text-[11px]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>

              {/* Phone chrome: status bar, island, home indicator */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-[11%] pt-[4.2%] text-[10px] font-bold ${
                  open ? "text-black" : "text-white"
                } transition-colors duration-300`}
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
                className="pointer-events-none absolute left-1/2 top-[1.8%] z-40 flex h-[3.3%] w-[30%] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-[4%]"
              >
                <span className="h-[45%] aspect-square rounded-full bg-[#101a2b] ring-1 ring-white/10" />
              </div>
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-[1.8%] left-1/2 z-40 h-1 w-[34%] -translate-x-1/2 rounded-full transition-colors duration-300 ${
                  open ? "bg-black/70" : "bg-white/80"
                }`}
              />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                    */
/* -------------------------------------------------------------------------- */

export function FinMentors({
  eyebrow = "MEET YOUR MENTORS",
  heading = "Learn Directly From",
  highlight = "Working Finance Experts",
  subheading = "Hands-on guidance from mentors who have run real books, filed real returns and closed real months.",
  mentors = DEFAULT_MENTORS,
}: FinMentorsProps) {
  const items = mentors.slice(0, 4);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="fin-mentors"
        data-navbar-theme="light"
        aria-labelledby="fin-mentors-heading"
        className="relative w-full overflow-hidden border-y border-[#000000]/15 bg-[#FFFDF9] px-4 py-16 text-[#000000] sm:px-8 sm:py-20 lg:px-14 lg:py-24"
      >
        {/* Ambient gold glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/3 h-80 w-80 rounded-full bg-[#FBB531]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-1/4 h-96 w-96 rounded-full bg-[#FBB531]/20 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="mx-auto max-w-3xl space-y-4 text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#000000] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#FBB531] shadow-sm sm:text-xs">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {eyebrow}
            </span>

            <h2
              id="fin-mentors-heading"
              className="font-heading text-3xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            >
              {heading}{" "}
              <span className="mt-1 inline-block rounded-xl bg-[#000000] px-4 py-1 text-[#FBB531] sm:mt-0">
                {highlight}
              </span>
            </h2>

            <p className="mx-auto max-w-2xl text-sm font-medium leading-relaxed text-black/75 sm:text-base lg:text-lg">
              {subheading}
            </p>
          </motion.div>

          {/* Four phones, same size, side by side */}
          <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 min-[520px]:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-8">
            {items.map((mentor, i) => (
              <MentorPhone key={mentor.id} mentor={mentor} index={i} />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default FinMentors;