"use client";

import Link from "next/link";
import {
  ArrowRight,
  Landmark,
  Mail,
  MessageCircle,
  PhoneCall,
} from "lucide-react";

export interface FinContactSectionProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  bankLabel?: string;
  chequeNumber?: string;
  dateLabel?: string;
  payeeLabel?: string;
  amountBoxLabel?: string;
  phoneDisplay?: string;
  phoneHref?: string;
  whatsappDisplay?: string;
  whatsappNumber?: string;
  whatsappPrefill?: string;
  emailDisplay?: string;
  emailHref?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  micrLine?: string;
}

export function FinContactSection({
  eyebrow = "ADMISSIONS & COUNSELLING",
  heading = "Ready to Start Your Finance Track?",
  subheading = "Connect with our Manjeri admissions team for upcoming batch dates, fee details, and course guidance.",
  bankLabel = "ZEELEAD FINANCE DESK",
  chequeNumber = "CHQ • 623599",
  dateLabel = "BATCH • OPEN",
  payeeLabel = "Finance & Accounting Track • Manjeri Campus",
  amountBoxLabel = "₹0 COUNSELLING",
  phoneDisplay = "+91 62359 99666",
  phoneHref = "tel:+916235999666",
  whatsappDisplay = "+91 62359 99666",
  whatsappNumber = "916235999666",
  whatsappPrefill = "Hello Zeelead! I would like to enquire about the Finance Track batch dates, fees, and guidance.",
  emailDisplay = "admissions@zeelead.in",
  emailHref = "mailto:admissions@zeelead.in",
  primaryCtaLabel = "Enquire Now",
  primaryCtaHref = "/contact",
  secondaryCtaLabel = "Chat on WhatsApp",
  micrLine = "⑈623599⑈ 676001012 ⑈ 302016 ⑈ 10",
}: FinContactSectionProps) {
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappPrefill
  )}`;

  return (
    <section
      id="fin-contact"
      data-navbar-theme="light"
      aria-labelledby="fin-contact-heading"
      className="w-full border-y border-[#C8A065]/35 bg-[#F8F7E6] px-4 py-14 text-[#152B23] sm:px-8 sm:py-16 lg:px-14 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cheque Frame */}
        <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#152B23] bg-[#FFFDF7] p-6 shadow-[0_18px_40px_rgba(21,43,35,0.1)] sm:p-8 lg:p-10">
          {/* Subtle Cream & Forest Ledger Tint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(200,160,101,0.16) 0 1px, transparent 1px 18px)",
            }}
          />

          <div className="relative z-10 space-y-6">
            {/* Cheque Top Header Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[#C8A065] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#152B23] text-[#84CDA7]">
                  <Landmark className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#A54C2E]">
                    {eyebrow}
                  </p>
                  <p className="font-heading text-xs font-black uppercase tracking-wider text-[#152B23]">
                    {bankLabel}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] font-extrabold">
                <span className="rounded-lg border border-[#84CDA7] bg-[#E6F7EE] px-3 py-1 text-[#0D5C2F]">
                  {chequeNumber}
                </span>
                <span className="rounded-lg border border-[#C8A065]/60 bg-[#F8F7E6] px-3 py-1 text-[#152B23]">
                  {dateLabel}
                </span>
              </div>
            </div>

            {/* Cheque Pay-To / Main Body */}
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <div className="flex flex-wrap items-baseline gap-2 border-b border-[#C8A065]/70 pb-2">
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#A54C2E]">
                    PAY TO
                  </span>
                  <span className="font-mono text-xs font-extrabold text-[#152B23]">
                    {payeeLabel}
                  </span>
                </div>

                <h2
                  id="fin-contact-heading"
                  className="font-heading text-3xl font-black leading-[1.1] tracking-tight text-[#152B23] sm:text-4xl lg:text-[42px]"
                >
                  {heading}
                </h2>

                <p className="max-w-xl text-sm leading-relaxed text-[#152B23]/80 sm:text-base">
                  {subheading}
                </p>
              </div>

              {/* Cheque Amount Box + Primary & WhatsApp Actions */}
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[240px]">
                <div className="flex items-center justify-between rounded-xl border-2 border-[#152B23] bg-[#EDD2A2]/45 px-4 py-2 font-mono text-xs font-black text-[#152B23]">
                  <span>DESK</span>
                  <span className="text-[#0D5C2F]">{amountBoxLabel}</span>
                </div>

                <Link
                  href={primaryCtaHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#152B23] px-6 py-3.5 font-heading text-sm font-extrabold text-[#F8F7E6] transition-colors hover:bg-[#0D5C2F]"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#84CDA7]"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0D5C2F]/35 bg-[#E6F7EE] px-6 py-3 font-heading text-sm font-extrabold text-[#0D5C2F] transition-colors hover:bg-[#84CDA7]/35"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{secondaryCtaLabel}</span>
                </a>
              </div>
            </div>

            {/* Bottom Contact Slips: Phone, WhatsApp, Email */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <a
                href={phoneHref}
                className="flex items-center gap-3 rounded-2xl border border-[#C8A065]/55 bg-[#F8F7E6] px-4 py-3 transition-colors hover:border-[#0D5C2F]/50 hover:bg-[#E6F7EE]/60"
              >
                <PhoneCall
                  className="h-4 w-4 shrink-0 text-[#0D5C2F]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#152B23]/65">
                    Phone
                  </p>
                  <p className="truncate font-mono text-xs font-extrabold text-[#152B23] sm:text-sm">
                    {phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-[#84CDA7]/70 bg-[#E6F7EE]/75 px-4 py-3 transition-colors hover:bg-[#E6F7EE]"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[#0D5C2F]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#0D5C2F]/80">
                    WhatsApp
                  </p>
                  <p className="truncate font-mono text-xs font-extrabold text-[#152B23] sm:text-sm">
                    {whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={emailHref}
                className="flex items-center gap-3 rounded-2xl border border-[#C8A065]/60 bg-[#FBF3E2] px-4 py-3 transition-colors hover:border-[#A54C2E]/50 hover:bg-[#EDD2A2]/45"
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-[#A54C2E]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#A54C2E]">
                    Email
                  </p>
                  <p className="truncate font-mono text-xs font-extrabold text-[#152B23] sm:text-sm">
                    {emailDisplay}
                  </p>
                </div>
              </a>
            </div>

            {/* MICR Cheque Footer Line */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#C8A065]/60 pt-3 font-mono text-[11px] font-bold tracking-[0.22em] text-[#152B23]/60">
              <span>{micrLine}</span>
              <span className="uppercase tracking-wider text-[#0D5C2F]">
                Valid for Admissions Enquiry
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinContactSection;