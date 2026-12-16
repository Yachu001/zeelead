"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, MapPin, Award, Users } from "lucide-react";

const PILLARS = [
  {
    icon: Award,
    title: "Practical Lab Focus",
    desc: "Hands-on practice with real tools and workflows rather than rote memorization.",
  },
  {
    icon: Users,
    title: "1-on-1 Mentor Support",
    desc: "Direct guidance from experienced instructors across every module.",
  },
  {
    icon: MapPin,
    title: "Manjeri Campus",
    desc: "Focused offline learning environment built for steady career growth.",
  },
];

export function Hero4() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <section
      data-navbar-theme="light"
      className="relative min-h-[100dvh] bg-gradient-to-b from-[#F8F7E6] via-[#FFFDF7] to-[#F5F3E8] text-[#152B23] pt-28 pb-14 px-4 sm:px-6 lg:px-8 flex flex-col justify-center"
    >
      <div className="max-w-5xl mx-auto w-full text-center space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#84CDA7]/20 border border-[#C8A065]/40">
            {!logoFailed ? (
              <img
                src="/images/logodark.png"
                alt="Zeelead"
                onError={() => setLogoFailed(true)}
                className="h-5 w-auto object-contain"
              />
            ) : (
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#0D5C2F]">
                Zeelead Institute of Advanced Learning
              </span>
            )}
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
            Lead Beyond Limits With{" "}
            <span className="text-[#0D5C2F]">Practical Mastery</span>
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-[#152B23]/80 max-w-2xl mx-auto leading-relaxed">
            Your growth starts with you, and your journey starts with structured
            offline training in hardware servicing, finance, and management.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] text-[#F8F7E6] font-heading font-bold text-xs sm:text-sm transition-colors"
            >
              <CalendarCheck className="w-4 h-4 text-[#84CDA7]" />
              <span>Book Counselling</span>
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#152B23] font-heading font-bold text-xs sm:text-sm transition-colors"
            >
              <span>Explore Courses</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left pt-2">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-[#FFFDF7] border border-[#C8A065]/35 p-5 shadow-xs space-y-2"
              >
                <div className="w-9 h-9 rounded-xl bg-[#152B23] text-[#84CDA7] flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h2 className="font-heading text-base font-extrabold text-[#152B23]">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#152B23]/75 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}