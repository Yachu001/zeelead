"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Wrench,
  Landmark,
  Briefcase,
  Building2,
  ArrowUpRight,
} from "lucide-react";

interface LinkedInfraItem {
  id: number;
  code: string;
  name: string;
  title: string;
  detail: string;
  imageUrl: string;
  icon: typeof Wrench;
}

const LINKED_INFRA_ITEMS: LinkedInfraItem[] = [
  {
    id: 1,
    code: "01",
    name: "Mobile & Laptop Service",
    title: "Hardware & Micro-Soldering Lab",
    detail: "Hands-on diagnostics, component repair & real device servicing.",
    imageUrl:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1400&q=85",
    icon: Wrench,
  },
  {
    id: 2,
    code: "02",
    name: "Finance & Accounting",
    title: "Applied Commerce & ERP Studio",
    detail: "Practical bookkeeping, taxation workflows & financial reporting.",
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=85",
    icon: Landmark,
  },
  {
    id: 3,
    code: "03",
    name: "Management & Admin",
    title: "Operations & Leadership Hub",
    detail: "Workplace coordination, office systems & team leadership.",
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
    icon: Briefcase,
  },
  {
    id: 4,
    code: "04",
    name: "Campus & Mentorship",
    title: "Interactive Training & Review Hall",
    detail: "Guided lab practice, mentor reviews & career readiness.",
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85",
    icon: Building2,
  },
];

// Matches the red region inside the orange square outline from image_87ffc8.png
const RED_PORTION_CLIP =
  "polygon(0% 0%, 100% 0%, 100% 100%, 28% 100%, 28% 26%, 0% 26%)";

export function CampusInfrastructureLinked() {
  const [activeId, setActiveId] = useState<number>(1);

  return (
    <section className="bg-black text-white py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-[#82f525]">
            Campus &amp; Lab Infrastructure
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Built for Practical Learning
          </h2>
          <p className="text-sm text-white/65">
            Four connected learning spaces in one focused track.
          </p>
        </div>

        {/* ITEM 1 SPOTLIGHT: Image placed inside Orange Square Outline, visible ONLY in Red Portion */}
        <div className="flex flex-col items-center">
          <div className="relative w-72 h-72 sm:w-88 sm:h-88 border-2 border-[#F97316] rounded-xl bg-black/80 p-2 shadow-2xl transition-all duration-500 ease-out">
            {/* Image clipped strictly to the red L-shaped region inside the orange outline */}
            <div
              style={{ clipPath: RED_PORTION_CLIP }}
              className="relative w-full h-full rounded-lg overflow-hidden transition-all duration-500 ease-out"
            >
              <img
                src={LINKED_INFRA_ITEMS[0].imageUrl}
                alt={LINKED_INFRA_ITEMS[0].title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#071A10]/65 via-transparent to-black/25 pointer-events-none" />
            </div>

            {/* Label badge positioned cleanly in the main red region */}
            <div className="pointer-events-none absolute bottom-4 right-4 z-10 max-w-[190px] text-right bg-black/65 backdrop-blur-sm border border-white/15 rounded-lg px-3 py-2">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#82f525]">
                01 • Spotlight
              </span>
              <p className="font-heading text-xs sm:text-sm font-bold text-white leading-snug">
                {LINKED_INFRA_ITEMS[0].name}
              </p>
            </div>
          </div>
        </div>

        {/* CENTER SINGLE COLUMN: 1, 2, 3, 4 IN SAME COL WITH SAME BG & LINKED SPINE */}
        <div className="relative max-w-2xl mx-auto">
          {/* Vertical linking line connecting 1 -> 2 -> 3 -> 4 down the single column */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-[#F97316]/60 via-[#82f525]/45 to-white/15 pointer-events-none"
          />

          <div className="flex flex-col gap-3.5">
            {LINKED_INFRA_ITEMS.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === activeId;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative w-full text-left rounded-2xl bg-[#0B120E] border p-4 sm:p-5 transition-all duration-300 ease-out cursor-pointer ${
                    isSelected
                      ? "border-[#82f525]/70 shadow-[0_0_0_1px_rgba(130,245,37,0.2)]"
                      : "border-white/12 hover:border-white/30"
                  }`}
                >
                  <div className="relative z-10 flex items-center gap-4">
                    {/* Linked Node Badge (1, 2, 3, 4) */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-heading font-extrabold shrink-0 border transition-colors duration-300 ${
                        isSelected
                          ? "bg-[#82f525] text-[#071A10] border-[#82f525]"
                          : "bg-[#111A15] text-white/80 border-white/15"
                      }`}
                    >
                      {item.code}
                    </div>

                    {/* Icon + Name */}
                    <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#82f525] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-heading text-sm sm:text-base font-bold text-white truncate">
                          {item.name}
                        </p>
                        <ArrowUpRight
                          className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                            isSelected
                              ? "text-[#82f525] translate-x-0.5 -translate-y-0.5"
                              : "text-white/40"
                          }`}
                        />
                      </div>
                      <p className="text-xs text-white/65 mt-0.5 line-clamp-1">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}