"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wrench,
  Landmark,
  Briefcase,
  Building2,
  ArrowUpRight,
  RotateCcw,
} from "lucide-react";

interface InfraCardItem {
  id: number;
  shortName: string;
  title: string;
  subtitle: string;
  tag: string;
  imageUrl: string;
  icon: typeof Wrench;
  accentBg: string;
  accentText: string;
}

const INFRA_CARDS: InfraCardItem[] = [
  {
    id: 1,
    shortName: "Mobile & Laptop Service",
    title: "Hardware & Micro-Soldering Lab",
    subtitle: "Real devices, schematic diagnostics & precision repair benches.",
    tag: "Lab 01 • Practical Lab",
    imageUrl:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1400&q=85",
    icon: Wrench,
    accentBg: "bg-[#0D5C2F]",
    accentText: "text-[#82f525]",
  },
  {
    id: 2,
    shortName: "Finance & Accounting",
    title: "Finance & ERP Workstation Studio",
    subtitle: "Practical bookkeeping, GST workflows & real financial reporting.",
    tag: "Lab 02 • Applied Commerce",
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=85",
    icon: Landmark,
    accentBg: "bg-[#163628]",
    accentText: "text-[#EDD2A2]",
  },
  {
    id: 3,
    shortName: "Management & Admin",
    title: "Operations & Leadership Hub",
    subtitle: "Workplace systems, coordination & executive team simulations.",
    tag: "Lab 03 • Operations",
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
    icon: Briefcase,
    accentBg: "bg-[#123D29]",
    accentText: "text-[#84CDA7]",
  },
  {
    id: 4,
    shortName: "Interactive Campus",
    title: "Collaborative Training & Review Hall",
    subtitle: "1-on-1 mentor feedback, small batches & career guidance.",
    tag: "Space 04 • Manjeri Campus",
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85",
    icon: Building2,
    accentBg: "bg-[#1B2B24]",
    accentText: "text-[#82f525]",
  },
];

const SPRING_TRANSITION = {
  layout: {
    type: "spring" as const,
    stiffness: 250,
    damping: 28,
    mass: 0.9,
  },
};

export function CampusInfrastructurePuzzle() {
  const [activeId, setActiveId] = useState<number | null>(null);

  const activeItem = INFRA_CARDS.find((item) => item.id === activeId) ?? null;
  const isOddActive = activeItem !== null && activeItem.id % 2 === 1; // 1 or 3 -> other items shrink to LEFT
  const isEvenActive = activeItem !== null && activeItem.id % 2 === 0; // 2 or 4 -> other items shrink to RIGHT

  return (
    <section className="bg-black text-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#82f525]">
              Campus &amp; Lab Infrastructure
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mt-2">
              Explore Our 4 Practical Spaces
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <p className="text-xs sm:text-sm text-white/60">
              Hover (or tap) any lab to expand its view
            </p>
            {activeId !== null && (
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#82f525]" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* DESKTOP / TABLET INTERACTIVE PUZZLE -> SPOTLIGHT + LEFT/RIGHT RAIL */}
        <div
          onMouseLeave={() => setActiveId(null)}
          className="hidden md:block"
        >
          {activeItem === null ? (
            /* STATE 1: INTERLOCKING 2x2 PUZZLE GRID (Matches Image 1) */
            <motion.div
              layout
              transition={SPRING_TRANSITION}
              className="grid grid-cols-12 gap-4 h-[520px]"
            >
              {/* ITEM 1 (Top-Left: Big Image Box + Top-Right Small Icon/Name Box) */}
              <PuzzleDefaultTile
                item={INFRA_CARDS[0]}
                onActivate={() => setActiveId(1)}
                wrapperClass="col-span-6 grid grid-cols-12 gap-3 h-[252px]"
                bigBoxClass="col-span-8 h-full"
                smallBoxClass="col-span-4 h-[122px] self-start"
                orderReversed={false}
              />

              {/* ITEM 2 (Top-Right: Bottom-Left Small Icon/Name Box + Big Image Box) */}
              <PuzzleDefaultTile
                item={INFRA_CARDS[1]}
                onActivate={() => setActiveId(2)}
                wrapperClass="col-span-6 grid grid-cols-12 gap-3 h-[252px]"
                bigBoxClass="col-span-8 h-full"
                smallBoxClass="col-span-4 h-[122px] self-end"
                orderReversed={true}
              />

              {/* ITEM 3 (Bottom-Left: Big Image Box + Top-Right Small Icon/Name Box) */}
              <PuzzleDefaultTile
                item={INFRA_CARDS[2]}
                onActivate={() => setActiveId(3)}
                wrapperClass="col-span-6 grid grid-cols-12 gap-3 h-[252px]"
                bigBoxClass="col-span-8 h-full"
                smallBoxClass="col-span-4 h-[122px] self-start"
                orderReversed={false}
              />

              {/* ITEM 4 (Bottom-Right: Bottom-Left Small Icon/Name Box + Big Image Box) */}
              <PuzzleDefaultTile
                item={INFRA_CARDS[3]}
                onActivate={() => setActiveId(4)}
                wrapperClass="col-span-6 grid grid-cols-12 gap-3 h-[252px]"
                bigBoxClass="col-span-8 h-full"
                smallBoxClass="col-span-4 h-[122px] self-end"
                orderReversed={true}
              />
            </motion.div>
          ) : (
            /* STATE 2: HOVERED SPOTLIGHT + SHRUNK SIDE RAIL (Matches Image 2)
               - Odd hovered (1 or 3) -> Side rail on LEFT, Spotlight on RIGHT
               - Even hovered (2 or 4) -> Spotlight on LEFT, Side rail on RIGHT */
            <motion.div
              layout
              transition={SPRING_TRANSITION}
              className="grid grid-cols-12 gap-4 h-[520px]"
            >
              {/* SHRUNK SIDE RAIL OF ALL 4 ITEMS */}
              <div
                className={`col-span-3 flex flex-col justify-between gap-3 h-full ${
                  isOddActive ? "order-1" : "order-2"
                }`}
              >
                {INFRA_CARDS.map((item) => {
                  const Icon = item.icon;
                  const isCurrent = item.id === activeItem.id;

                  return (
                    <motion.button
                      key={`rail-${item.id}`}
                      layoutId={`infra-tab-${item.id}`}
                      transition={SPRING_TRANSITION}
                      type="button"
                      onMouseEnter={() => setActiveId(item.id)}
                      onClick={() => setActiveId(item.id)}
                      className={`w-full rounded-2xl px-4 border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                        isCurrent
                          ? "flex-[1.55] bg-[#0D5C2F] border-[#82f525] shadow-lg shadow-[#0D5C2F]/30"
                          : "flex-1 bg-white/[0.04] hover:bg-white/[0.09] border-white/10"
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isCurrent
                            ? "bg-[#82f525] text-[#071A10]"
                            : "bg-white/10 text-[#82f525]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-white/60">
                          0{item.id}
                        </span>
                        <p className="font-heading text-xs lg:text-sm font-bold text-white truncate">
                          {item.shortName}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* EXPANDED SPOTLIGHT IMAGE STAGE */}
              <motion.div
                layoutId={`infra-stage-${activeItem.id}`}
                transition={SPRING_TRANSITION}
                className={`col-span-9 relative h-full rounded-3xl overflow-hidden border border-[#82f525]/50 bg-[#0B110E] shadow-2xl ${
                  isEvenActive ? "order-1" : "order-2"
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0.35, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <img
                      src={activeItem.imageUrl}
                      alt={activeItem.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/15" />
                  </motion.div>
                </AnimatePresence>

                <div className="relative z-10 h-full p-8 lg:p-10 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-xs font-bold uppercase tracking-wider text-[#82f525]">
                      {activeItem.tag}
                    </span>

                    <span className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white">
                      <ArrowUpRight className="w-4 h-4 text-[#82f525]" />
                    </span>
                  </div>

                  <div className="max-w-2xl space-y-2">
                    <p className="text-xs sm:text-sm font-semibold text-[#EDD2A2]">
                      {activeItem.shortName}
                    </p>
                    <h3 className="font-heading text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                      {activeItem.title}
                    </h3>
                    <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                      {activeItem.subtitle}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>

        {/* MOBILE STACKED VIEW (< md) */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {INFRA_CARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={`mobile-${item.id}`}
                className="relative h-64 rounded-3xl overflow-hidden border border-white/15 bg-[#0C120E]"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/20" />

                <div className="relative z-10 h-full p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-bold uppercase tracking-wider text-[#82f525]">
                      {item.tag}
                    </span>
                    <span className="w-9 h-9 rounded-xl bg-[#0D5C2F] border border-[#82f525]/40 flex items-center justify-center text-[#82f525]">
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-[#EDD2A2]">
                      {item.shortName}
                    </p>
                    <h3 className="font-heading text-xl font-extrabold text-white mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/75 mt-1 line-clamp-2">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface PuzzleDefaultTileProps {
  item: InfraCardItem;
  onActivate: () => void;
  wrapperClass: string;
  bigBoxClass: string;
  smallBoxClass: string;
  orderReversed: boolean;
}

function PuzzleDefaultTile({
  item,
  onActivate,
  wrapperClass,
  bigBoxClass,
  smallBoxClass,
  orderReversed,
}: PuzzleDefaultTileProps) {
  const Icon = item.icon;

  const BigImageBox = (
    <motion.div
      layoutId={`infra-stage-${item.id}`}
      transition={SPRING_TRANSITION}
      className={`relative rounded-3xl overflow-hidden border border-white/15 bg-[#0C120E] group-hover:border-[#82f525]/60 transition-colors ${bigBoxClass}`}
    >
      <img
        src={item.imageUrl}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

      <div className="relative z-10 h-full p-5 flex flex-col justify-between">
        <span className="self-start px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-[#82f525]">
          0{item.id}
        </span>

        <div>
          <h3 className="font-heading text-lg lg:text-xl font-extrabold text-white leading-snug">
            {item.title}
          </h3>
          <p className="text-xs text-white/70 mt-1 line-clamp-1">
            {item.subtitle}
          </p>
        </div>
      </div>
    </motion.div>
  );

  const SmallIconBox = (
    <motion.div
      layoutId={`infra-tab-${item.id}`}
      transition={SPRING_TRANSITION}
      className={`rounded-2xl border border-white/15 ${item.accentBg} p-3.5 flex flex-col items-center justify-center text-center gap-2 shadow-lg group-hover:border-[#82f525] transition-colors ${smallBoxClass}`}
    >
      <span className="w-9 h-9 rounded-xl bg-black/35 border border-white/15 flex items-center justify-center text-[#82f525]">
        <Icon className="w-4 h-4" />
      </span>
      <p className="font-heading text-xs font-bold text-white leading-tight line-clamp-2">
        {item.shortName}
      </p>
    </motion.div>
  );

  return (
    <div
      onMouseEnter={onActivate}
      onClick={onActivate}
      className={`group cursor-pointer ${wrapperClass}`}
    >
      {orderReversed ? (
        <>
          {SmallIconBox}
          {BigImageBox}
        </>
      ) : (
        <>
          {BigImageBox}
          {SmallIconBox}
        </>
      )}
    </div>
  );
}
