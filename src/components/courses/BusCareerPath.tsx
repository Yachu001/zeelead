"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";

export interface CareerRole {
  title: string;
  gender: "man" | "woman";
  outfit: string;
  hair: string;
  skin: string;
}

export interface BusCareerPathProps {
  eyebrow?: string;
  heading?: string;
  roles?: CareerRole[];
}

const DEFAULT_ROLES: CareerRole[] = [
  { title: "Operations Coordinator", gender: "man", outfit: "#0D5C2F", hair: "#1E1410", skin: "#C68A62" },
  { title: "Office & Admin Executive", gender: "woman", outfit: "#A54C2E", hair: "#2C180E", skin: "#E0AC82" },
  { title: "HR & People Operations Associate", gender: "man", outfit: "#152B23", hair: "#14100E", skin: "#A96F4C" },
  { title: "Client Relationship & Front-Office Lead", gender: "woman", outfit: "#1F4733", hair: "#1E1410", skin: "#C68A62" },
  { title: "Project & MIS Coordinator", gender: "man", outfit: "#233648", hair: "#2C180E", skin: "#E0AC82" },
  { title: "Store / Branch Operations Supervisor", gender: "woman", outfit: "#6E3B1E", hair: "#14100E", skin: "#A96F4C" },
];

const SUIT_TROUSERS = "#152B23";
const SHIRT_WHITE = "#FFFDF7";
const TIE_GOLD = "#C8A065";

function Chair() {
  return (
    <g>
      <rect x="22" y="72" width="76" height="68" rx="16" fill="#E6F0EA" stroke="#C8A065" strokeOpacity="0.45" strokeWidth="1.5" />
      <rect x="55" y="142" width="10" height="34" fill="#152B23" />
      <path d="M32 186 L60 172 L88 186" stroke="#152B23" strokeWidth="7" fill="none" strokeLinecap="round" />
      <rect x="18" y="136" width="84" height="13" rx="6" fill="#C9DDD2" />
    </g>
  );
}

function Character({ role, seated }: { role: CareerRole; seated: boolean }) {
  const woman = role.gender === "woman";
  const drop = seated ? 18 : 0;

  return (
    <g>
      {/* Formal suit trousers & dress shoes */}
      {seated ? (
        <g fill={SUIT_TROUSERS}>
          <rect x="38" y="132" width="44" height="18" rx="8" />
          <rect x="40" y="144" width="15" height="42" rx="6" />
          <rect x="65" y="144" width="15" height="42" rx="6" />
          <ellipse cx="47" cy="188" rx="11.5" ry="5" fill="#071A10" />
          <ellipse cx="73" cy="188" rx="11.5" ry="5" fill="#071A10" />
        </g>
      ) : (
        [44, 62].map((x, i) => (
          <motion.g
            key={x}
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 0.45, delay: i * 0.22, repeat: Infinity }}
          >
            <rect x={x} y="118" width="14" height="68" rx="6" fill={SUIT_TROUSERS} />
            <ellipse cx={x + 7} cy="188" rx="11.5" ry="5" fill="#071A10" />
          </motion.g>
        ))
      )}

      <motion.g initial={false} animate={{ y: drop }} transition={{ type: "spring", stiffness: 220, damping: 16 }}>
        {/* long hair sits behind the shoulders */}
        {woman && <path d="M40 52 Q38 26 60 28 Q82 26 80 52 L84 88 Q60 96 36 88 Z" fill={role.hair} />}

        {/* formal suit sleeves */}
        <path d="M43 82 Q29 102 38 118" stroke={role.outfit} strokeWidth="11.5" fill="none" strokeLinecap="round" />
        <path d="M77 82 Q91 102 82 118" stroke={role.outfit} strokeWidth="11.5" fill="none" strokeLinecap="round" />
        {/* crisp shirt cuff peeking from suit sleeve */}
        <path d="M36.5 113 L38.5 117" stroke={SHIRT_WHITE} strokeWidth="4" strokeLinecap="round" />
        <path d="M83.5 113 L81.5 117" stroke={SHIRT_WHITE} strokeWidth="4" strokeLinecap="round" />

        {/* hands */}
        <circle cx="38" cy="120" r="5" fill={role.skin} />
        <circle cx="82" cy="120" r="5" fill={role.skin} />

        {/* formal blazer torso */}
        <path d="M39 90 Q40 74 60 74 Q80 74 81 90 L78 125 L42 125 Z" fill={role.outfit} />

        {/* crisp dress shirt front */}
        <path d="M51 74.5 L60 104 L69 74.5 Z" fill={SHIRT_WHITE} />

        {/* suit lapels */}
        <path d="M51 74.5 L46 86 L55 101 L60 104 Z" fill={role.outfit} stroke="#152B23" strokeWidth="1.2" />
        <path d="M69 74.5 L74 86 L65 101 L60 104 Z" fill={role.outfit} stroke="#152B23" strokeWidth="1.2" />

        {/* formal tie for men / collar accent for women */}
        {!woman ? (
          <g>
            <polygon points="57.5,77 62.5,77 61.5,82 58.5,82" fill={TIE_GOLD} />
            <polygon points="58.5,82 61.5,82 63,103 60,108 57,103" fill={TIE_GOLD} />
          </g>
        ) : (
          <path d="M53 76 L60 85 L67 76" stroke="#C8A065" strokeWidth="1.6" fill="none" />
        )}

        {/* center blazer button */}
        <circle cx="60" cy="112" r="1.8" fill="#EDD2A2" />

        {/* head and face */}
        <rect x="54" y="64" width="12" height="13" fill={role.skin} />
        <circle cx="60" cy="52" r="18" fill={role.skin} />
        <path
          d={woman ? "M42 52 Q42 31 60 32 Q78 31 78 52 Q66 49 62 40 Q54 50 42 52 Z" : "M42 50 Q40 30 61 31 Q80 31 78 50 Q74 39 62 41 Q50 43 42 50 Z"}
          fill={role.hair}
        />
        <circle cx="53" cy="53" r="2" fill="#152B23" />
        <circle cx="67" cy="53" r="2" fill="#152B23" />
        <path d="M54 60 Q60 65 66 60" stroke="#152B23" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </motion.g>
    </g>
  );
}

function Seat({
  role,
  index,
  total,
  start,
  isTwoColRow,
}: {
  role: CareerRole;
  index: number;
  total: number;
  start: boolean;
  isTwoColRow: boolean;
}) {
  const reduced = useReducedMotion();
  const [arrived, setArrived] = useState(false);

  // In a 2-column row (e.g. 3 rows x 2 items on small screens), 1st item in each row comes from left, 2nd from right.
  // Otherwise, left half comes from left and right half comes from right.
  const fromLeft = isTwoColRow ? index % 2 === 0 : index < total / 2;
  const rowIndex = Math.floor(index / 2);
  const order = isTwoColRow
    ? rowIndex
    : fromLeft
    ? total / 2 - 1 - index
    : index - total / 2;

  const seated = arrived || !!reduced;
  const away = fromLeft ? "-70vw" : "70vw";

  return (
    <li className="flex flex-col items-center text-center">
      <div className="relative aspect-[3/5] w-full max-w-[150px]">
        <svg viewBox="0 0 120 200" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <Chair />
        </svg>
        <motion.div
          className="absolute inset-0 z-10"
          initial={{ x: away, opacity: 0 }}
          animate={start || reduced ? { x: 0, opacity: 1 } : { x: away, opacity: 0 }}
          transition={
            reduced
              ? { duration: 0 }
              : {
                  x: { duration: 2.4, delay: order * 0.7, ease: "linear" },
                  opacity: { delay: order * 0.7, duration: 0.2 },
                }
          }
          onAnimationComplete={() => start && setArrived(true)}
        >
          <svg viewBox="0 0 120 200" className="h-full w-full overflow-visible" aria-hidden="true">
            <Character role={role} seated={seated} />
          </svg>
        </motion.div>
      </div>
      <motion.h3
        initial={false}
        animate={{ opacity: seated ? 1 : 0.45, y: seated ? 0 : 8 }}
        className="font-heading mt-3 rounded-2xl border border-[#C8A065]/40 bg-[#FFFDF7] px-3 py-2 text-sm font-extrabold leading-snug text-[#152B23] shadow-sm"
      >
        {role.title}
      </motion.h3>
    </li>
  );
}

export function BusCareerPath({
  eyebrow = "Where you can work",
  heading = "Positions You Step Into",
  roles = DEFAULT_ROLES,
}: BusCareerPathProps) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [run, setRun] = useState(0);
  const [isTwoColRow, setIsTwoColRow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639.98px)");
    const update = () => setIsTwoColRow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section
      data-navbar-theme="light"
      aria-labelledby="bus-career-heading"
      className="w-full overflow-hidden border-t border-[#C8A065]/30 bg-gradient-to-b from-[#F8F7E6] via-[#FFFDF7] to-[#F5F3E8] px-4 py-16 text-[#152B23] sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="inline-block rounded-full border border-[#0D5C2F]/25 bg-[#E6F7EE] px-4 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#0D5C2F]">
            {eyebrow}
          </p>
          <h2 id="bus-career-heading" className="font-heading mt-3 text-3xl font-black tracking-tight text-[#152B23] sm:text-5xl">
            {heading}
          </h2>
        </div>

        <ul ref={ref} className="mt-14 grid grid-cols-2 items-start gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {roles.map((role, i) => (
            <Seat
              key={`${run}-${isTwoColRow ? "2col" : "multi"}-${role.title}`}
              role={role}
              index={i}
              total={roles.length}
              start={inView}
              isTwoColRow={isTwoColRow}
            />
          ))}
        </ul>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setRun((r) => r + 1)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#0D5C2F]/30 bg-[#FFFDF7] px-5 py-2.5 text-sm font-bold text-[#152B23] shadow-sm transition-colors hover:bg-[#84CDA7] hover:text-[#071A10]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Replay
          </button>
        </div>
      </div>
    </section>
  );
}

export default BusCareerPath;