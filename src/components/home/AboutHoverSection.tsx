"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

interface AboutRevealItem {
  id: string;
  label: string;
  headline: string;
  imageUrl: string;
  href: string;
}

const ABOUT_REVEAL_ITEMS: AboutRevealItem[] = [
  {
    id: "labs",
    label: "01 • Practical Labs",
    headline: "Hands-On Lab Practice Over Passive Notes",
    imageUrl:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1400&q=80",
    href: "/courses",
  },
  {
    id: "mentors",
    label: "02 • Guided Mentorship",
    headline: "Real Workflows Guided by Industry Mentors",
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=80",
    href: "/team",
  },
  {
    id: "career",
    label: "03 • Career Momentum",
    headline: "Built for Confidence at Work and Beyond",
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80",
    href: "/about",
  },
];

export function AboutHoverClipSection() {
  return (
    <section className="bg-black text-white py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#82f525]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Who We Are • Zeelead</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Hover Any Statement to Flip Image &amp; Text
            </h2>
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-heading font-bold text-[#82f525] hover:underline"
          >
            <span>Full About Page</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-5">
          {ABOUT_REVEAL_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative block rounded-3xl bg-black border  px-6 py-7 sm:px-8 sm:py-9 overflow-hidden transition-all duration-500"
            >
              {/* Background Image: Hidden on default/hover-exit, visible on hover */}
              <div
                style={{ backgroundImage: `url(${item.imageUrl})` }}
                className="absolute inset-0 bg-cover bg-center opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out pointer-events-none"
              />

              {/* Soft light wash on hover so black text stays crisp over varied photos */}
              <div className="absolute inset-0  opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#82f525] group-hover:text-black transition-colors duration-300">
                  {item.label}
                </span>

                {/* Default: Image clipped inside text over black BG
                    Hover: Solid black text over image BG */}
                <span
                  style={{
                    backgroundImage: `url(${item.imageUrl})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                  }}
                  className="font-heading text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.1] text-transparent group-hover:[background-image:none] group-hover:[-webkit-text-fill-color:#000000] group-hover:text-black transition-all duration-300"
                >
                  {item.headline}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}