"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wrench,
  Landmark,
  Briefcase,
  Building2,
  ArrowRight,
  MapPin,
  CheckCircle2,
} from "lucide-react";

interface CampusSpace {
  id: string;
  number: string;
  label: string;
  title: string;
  summary: string;
  features: string[];
  imageUrl: string;
  icon: typeof Wrench;
}

const CAMPUS_SPACES: CampusSpace[] = [
  {
    id: "tech-lab",
    number: "01",
    label: "Hardware Lab",
    title: "Mobile & Laptop Service Lab",
    summary:
      "Hands-on workstations with diagnostic tools, schematics, and live devices for real hardware troubleshooting and repair practice.",
    features: ["Diagnostic Benches", "Live Device Practice", "Guided Lab Sessions"],
    imageUrl:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1400&q=85",
    icon: Wrench,
  },
  {
    id: "finance-lab",
    number: "02",
    label: "Finance Studio",
    title: "Finance & Accounting Workstation",
    summary:
      "Structured lab space for practical bookkeeping, accounting workflows, tax compliance exercises, and financial reporting.",
    features: ["Accounting Workflows", "Practical Ledgers", "Mentor Walkthroughs"],
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=85",
    icon: Landmark,
  },
  {
    id: "admin-hub",
    number: "03",
    label: "Admin & Ops",
    title: "Management & Administration Hub",
    summary:
      "Collaborative space focused on workplace coordination, office systems, operational planning, and team leadership.",
    features: ["Office Systems", "Team Coordination", "Career Readiness"],
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=85",
    icon: Briefcase,
  },
  {
    id: "campus-hall",
    number: "04",
    label: "Campus Hall",
    title: "Interactive Training & Review Space",
    summary:
      "Dedicated campus room at our Manjeri center for group sessions, mentor reviews, doubt clearing, and counseling.",
    features: ["Manjeri Campus", "Small Batch Focus", "1-on-1 Guidance"],
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=85",
    icon: Building2,
  },
];

export function HomeInfrastructureSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const currentSpace = CAMPUS_SPACES[selectedIndex];
  const CurrentIcon = currentSpace.icon;

  return (
    <section
      id="infrastructure"
      className="bg-black text-white py-20 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Heading & Link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#82f525]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Manjeri Campus • Practical Infrastructure</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Campus &amp; Lab Infrastructure
            </h2>
            <p className="text-sm sm:text-base text-white/70">
              Purpose-built offline spaces where learners practice real workflows
              with mentor support.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-heading font-bold text-[#82f525] hover:underline shrink-0"
          >
            <span>Explore Campus Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Space Selector Pills */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {CAMPUS_SPACES.map((space, idx) => {
            const Icon = space.icon;
            const active = idx === selectedIndex;

            return (
              <button
                key={space.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`group text-left rounded-2xl p-4 border transition-all duration-300 cursor-pointer ${
                  active
                    ? "bg-[#0D5C2F]/35 border-[#82f525] shadow-lg shadow-[#0D5C2F]/20"
                    : "bg-white/[0.03] hover:bg-white/[0.06] border-white/10 hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#84CDA7]">
                    {space.number} • {space.label}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                      active
                        ? "bg-[#82f525] text-[#071A10]"
                        : "bg-white/[0.06] text-[#82f525]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                </div>
                <p className="font-heading text-sm sm:text-base font-bold text-white leading-snug">
                  {space.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Infrastructure Spotlight Card */}
        <div className="rounded-3xl overflow-hidden border border-white/15 bg-[#0A0F0C] grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 relative min-h-[18rem] sm:min-h-[23rem] lg:min-h-[26rem] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSpace.id}
                src={currentSpace.imageUrl}
                alt={currentSpace.title}
                initial={{ opacity: 0.3, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.3 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0A0F0C]" />
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`detail-${currentSpace.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-bold uppercase tracking-wider text-[#82f525]">
                  <CurrentIcon className="w-3.5 h-3.5" />
                  <span>Space {currentSpace.number}</span>
                </div>

                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  {currentSpace.title}
                </h3>

                <p className="text-sm text-white/75 leading-relaxed">
                  {currentSpace.summary}
                </p>

                <ul className="space-y-2 pt-1">
                  {currentSpace.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs sm:text-sm text-white/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#82f525] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#82f525] hover:bg-[#96ff47] text-[#071A10] font-heading font-bold text-xs sm:text-sm transition-colors"
              >
                <span>Book Campus Visit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/courses"
                className="text-xs sm:text-sm font-heading font-semibold text-white/80 hover:text-white transition-colors"
              >
                View Offline Courses →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}