"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  PhoneCall,
  Mail,
  MessageCircle,
  MapPin,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import {
  resolveSiteSettings,
  type ResolvedSiteSettings,
} from "@/lib/siteSettings";

export interface ContactNavigationSectionProps {
  eyebrow?: string;
  title?: string;
  highlight?: string;
  subtitle?: string;
  contactHref?: string;
  contactLabel?: string;
  phoneHref?: string;
  phoneDisplay?: string;
  emailHref?: string;
  emailDisplay?: string;
  whatsappHref?: string;
  campusLabel?: string;
  siteSettings?: ResolvedSiteSettings;
}

function getFirstWord(value?: string): string {
  const trimmed = (value || "").trim();
  if (!trimmed) return "";
  return trimmed.split(/\s+/)[0] || "";
}

export function ContactNavigationSection({
  eyebrow = "Start a Conversation",
  title = "Ready to Plan Your",
  highlight = "Next Step?",
  subtitle = "Connect with our Manjeri admissions and mentorship team for course guidance, batch schedules, or campus visits.",
  contactHref = "/contact",
  contactLabel = "Go to Contact Page",
  phoneHref = "tel:+919876543210",
  phoneDisplay = "+91 98765 43210",
  emailHref = "mailto:admissions@zeelead.edu",
  emailDisplay = "admissions@zeelead.edu",
  whatsappHref = "https://wa.me/919876543210?text=Hi%20Zeelead!%20I%20would%20like%20to%20connect%20with%20the%20team.",
  campusLabel = "Manjeri Campus",
  siteSettings,
}: ContactNavigationSectionProps) {
  const settings = siteSettings ?? resolveSiteSettings(null);

  const resolvedPhoneHref = siteSettings ? settings.phoneHref : phoneHref;
  const resolvedPhoneDisplay = siteSettings ? settings.phoneDisplay : phoneDisplay;
  const resolvedEmailHref = siteSettings ? settings.emailHref : emailHref;
  const resolvedEmailDisplay = siteSettings ? settings.email : emailDisplay;
  const resolvedWhatsappHref = siteSettings ? settings.whatsappHref : whatsappHref;
  const resolvedCampusLabel = siteSettings
    ? getFirstWord(settings.address) || campusLabel
    : campusLabel;

  return (
    <section
      id="contact-navigation"
      data-navbar-theme="light"
      className="relative w-full py-12 sm:py-14 px-5 sm:px-10 lg:px-16 bg-[#F8F7E6] text-[#152B23] border-t border-[#C8A065]/35 overflow-hidden"
    >
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 85% 50%, rgba(132, 205, 167, 0.22), transparent 65%)",
        }}
        className="pointer-events-none inset-0 absolute"
      />

      <div className="relative z-10 max-w-7xl mx-auto rounded-3xl bg-[#FFFDF7] border border-[#C8A065]/45 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_18px_45px_-15px_rgba(21,43,35,0.12)]">
        {/* Left Copy + Quick Contact Pills */}
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#152B23] text-[11px] font-bold uppercase tracking-wider text-[#84CDA7]">
            <Sparkles className="w-3 h-3 text-[#EDD2A2]" />
            <span>{eyebrow}</span>
          </div>

          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-[#152B23]">
            {title} <span className="text-[#A54C2E]">{highlight}</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#152B23]/80 leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
            <a
              href={resolvedPhoneHref}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8F7E6] hover:bg-[#84CDA7]/25 border border-[#C8A065]/40 text-[#152B23] font-medium transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#152B23]" />
              <span>{resolvedPhoneDisplay}</span>
            </a>

            <a
              href={resolvedEmailHref}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8F7E6] hover:bg-[#84CDA7]/25 border border-[#C8A065]/40 text-[#152B23] font-medium transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#A54C2E]" />
              <span>{resolvedEmailDisplay}</span>
            </a>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8F7E6]/80 border border-[#C8A065]/30 text-[#152B23]/75 font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#152B23]" />
              <span>{resolvedCampusLabel}</span>
            </span>
          </div>
        </div>

        {/* Right Navigation Actions */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={resolvedWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#F8F7E6] hover:bg-[#EDD2A2]/60 border border-[#152B23]/25 text-[#152B23] font-heading font-bold text-xs sm:text-sm transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#152B23]" />
            <span>WhatsApp</span>
          </a>

          <Link
            href={contactHref}
            className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#152B23] hover:bg-[#A54C2E] text-[#F8F7E6] font-heading font-bold text-xs sm:text-sm transition-colors shadow-md whitespace-nowrap"
          >
            <span>{contactLabel}</span>
            <motion.span
              className="inline-flex items-center justify-center"
              animate={{ x: [0, 3, 0], y: [0, -3, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowUpRight className="w-4 h-4 text-[#84CDA7]" />
            </motion.span>
          </Link>
        </div>
      </div>
    </section>
  );
}