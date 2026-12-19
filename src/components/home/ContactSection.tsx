"use client";

import { useState, FormEvent } from "react";
import {
  Mail,
  MessageCircle,
  PhoneCall,
  MapPin,
  Send,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import {
  resolveSiteSettings,
  type ResolvedSiteSettings,
} from "@/lib/siteSettings";

interface ContactSectionProps {
  email?: string;
  phone?: string;
  whatsapp?: string;
  address?: string;
  siteSettings?: ResolvedSiteSettings;
}

export function ContactSection({
  email = "admissions@zeelead.in",
  phone = "+91 62359 99666",
  whatsapp = "916235999666",
  address = "JSS Building, CH Bypass Junction, Manjeri, Malappuram, Kerala",
  siteSettings,
}: ContactSectionProps) {
  const settings = siteSettings ?? resolveSiteSettings(null);
  const resolvedEmail = siteSettings ? settings.email : email;
  const resolvedPhoneDisplay = siteSettings ? settings.phoneDisplay : phone;
  const resolvedPhoneHref = siteSettings
    ? settings.phoneHref
    : `tel:${phone.replace(/\s+/g, "")}`;
  const resolvedWhatsappDigits = siteSettings
    ? settings.whatsappDigits
    : whatsapp.replace(/\D/g, "") || "916235999666";
  const resolvedAddress = siteSettings ? settings.address : address;

  const socialLinks = [
    {
      name: "Instagram",
      href: settings.socials.instagram,
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: settings.socials.linkedin,
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: settings.socials.youtube,
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: settings.socials.facebook,
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
    },
    {
      name: "X",
      href: settings.socials.x,
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ].filter((item) => Boolean(item.href));

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formId: "home-contact",
          formName: "Home Page Contact",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          whatsapp: formData.phone,
          subject: formData.subject,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        throw new Error(data?.error || "Could not submit enquiry. Please try again.");
      }

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not submit enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = `https://wa.me/${resolvedWhatsappDigits}?text=${encodeURIComponent(
    "Hi Zeelead! I would like to get in touch regarding courses and admissions."
  )}`;

  return (
    <section
      id="contact"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-[8%] lg:px-[12%] bg-[#F8F7E6] text-[#152B23]"
    >
      <div className="max-w-7xl mx-auto space-y-8 lg:space-y-10">
        {/* SEPARATE COMMON TITLE ON TOP */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A54C2E]">
            <Sparkles className="w-3.5 h-3.5 text-[#152B23]" />
            <span>Get In Touch</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#152B23]">
            Let&apos;s Start Your{" "}
            <span className="inline-block bg-[#84CDA7] text-[#152B23] px-3.5 py-0.5 rounded-xl -rotate-1">
              Journey
            </span>
          </h2>
        </div>

        {/* TWO-COLUMN MAIN ROW: Left & Right Main Cards Match Height, Bottom Row Matches Below */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT COLUMN: Description + 3 Cards (Same Height as Right Contact Form) */}
          <div className="lg:col-span-6 rounded-3xl bg-[#152B23] text-[#F8F7E6] border border-[#C8A065]/35 p-6 sm:p-8 shadow-xl flex flex-col justify-between gap-6">
            {/* Description */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#84CDA7]">
                Direct Channels
              </p>
              <p className="text-sm sm:text-base text-[#F8F7E6]/85 leading-relaxed">
                Have questions about our practical offline courses, batch timings,
                or admissions? Connect with our team directly via mail,
                WhatsApp, or phone.
              </p>
            </div>

            {/* 3 Contact Cards: Mail ID, WhatsApp, Call */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {/* 1. Mail ID */}
              <a
                href={`mailto:${resolvedEmail}`}
                className="group rounded-2xl bg-[#0F1F19] hover:bg-[#1D3A2F] border border-[#C8A065]/25 hover:border-[#84CDA7]/65 p-4 transition-all flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-xl bg-[#84CDA7]/15 border border-[#84CDA7]/35 flex items-center justify-center text-[#84CDA7]">
                    <Mail className="w-4 h-4" />
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#EDD2A2]/50 group-hover:text-[#84CDA7] transition-colors" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#EDD2A2]">
                    Mail ID
                  </p>
                  <p className="font-heading text-xs font-bold text-[#F8F7E6] mt-0.5 break-all">
                    {resolvedEmail}
                  </p>
                </div>
              </a>

              {/* 2. WhatsApp */}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-[#0F1F19] hover:bg-[#1D3A2F] border border-[#C8A065]/25 hover:border-[#84CDA7]/65 p-4 transition-all flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-xl bg-[#84CDA7]/15 border border-[#84CDA7]/35 flex items-center justify-center text-[#84CDA7]">
                    <MessageCircle className="w-4 h-4" />
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#EDD2A2]/50 group-hover:text-[#84CDA7] transition-colors" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#EDD2A2]">
                    WhatsApp
                  </p>
                  <p className="font-heading text-xs font-bold text-[#F8F7E6] mt-0.5">
                    {resolvedPhoneDisplay}
                  </p>
                </div>
              </a>

              {/* 3. Call */}
              <a
                href={resolvedPhoneHref}
                className="group rounded-2xl bg-[#0F1F19] hover:bg-[#1D3A2F] border border-[#C8A065]/25 hover:border-[#84CDA7]/65 p-4 transition-all flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-xl bg-[#84CDA7]/15 border border-[#84CDA7]/35 flex items-center justify-center text-[#84CDA7]">
                    <PhoneCall className="w-4 h-4" />
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#EDD2A2]/50 group-hover:text-[#84CDA7] transition-colors" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#EDD2A2]">
                    Call
                  </p>
                  <p className="font-heading text-xs font-bold text-[#F8F7E6] mt-0.5">
                    {resolvedPhoneDisplay}
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Contact Form (Matched Height with Left Card) */}
          <div className="lg:col-span-6 rounded-3xl bg-[#EDD2A2]/25 border border-[#C8A065]/40 p-6 sm:p-8 shadow-lg flex flex-col justify-between">
            {submitted ? (
              <div className="h-full min-h-[280px] rounded-2xl bg-[#F8F7E6] border border-[#C8A065]/45 p-6 text-center flex flex-col items-center justify-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#84CDA7] text-[#152B23] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-heading text-lg font-extrabold text-[#152B23]">
                  Enquiry Received!
                </h4>
                <p className="text-xs sm:text-sm text-[#152B23]/80 max-w-sm mx-auto">
                  Thank you, <span className="font-bold">{formData.name}</span>.
                  Our admissions team will contact you soon.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setErrorMsg(null);
                    setFormData({ name: "", email: "", phone: "", subject: "" });
                  }}
                  className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#152B23] text-[#F8F7E6] text-xs font-heading font-bold hover:bg-[#A54C2E] transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="h-full flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-heading text-xs font-bold uppercase tracking-wider text-[#152B23] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#152B23] focus:bg-white focus:outline-none px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45 transition-colors"
                    />
                  </div>

                  {/* Mail & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-heading text-xs font-bold uppercase tracking-wider text-[#152B23] mb-1.5"
                      >
                        Mail
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#152B23] focus:bg-white focus:outline-none px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-heading text-xs font-bold uppercase tracking-wider text-[#152B23] mb-1.5"
                      >
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#152B23] focus:bg-white focus:outline-none px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-heading text-xs font-bold uppercase tracking-wider text-[#152B23] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      placeholder="Course enquiry, counselling, or campus visit"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#152B23] focus:bg-white focus:outline-none px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45 transition-colors"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs font-semibold text-[#A54C2E]">
                    {errorMsg}
                  </p>
                )}

                {/* Submit Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#152B23] hover:bg-[#A54C2E] disabled:opacity-60 text-[#F8F7E6] font-heading font-bold text-sm py-3 px-6 transition-colors shadow-md cursor-pointer group"
                  >
                    <span>{submitting ? "Submitting..." : "Submit"}</span>
                    <Send className="w-4 h-4 text-[#84CDA7] group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* BELOW LEFT: ADDRESS CARD (Same Height as Right Social Strip) */}
          <div className="lg:col-span-6 rounded-2xl bg-[#EDD2A2]/35 border border-[#C8A065]/40 px-5 py-4 min-h-[72px] flex items-center gap-3.5 shadow-2xs">
            <span className="w-10 h-10 rounded-xl bg-[#152B23] text-[#84CDA7] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#A54C2E]">
                Address
              </p>
              <p className="font-heading text-xs sm:text-sm font-bold text-[#152B23] leading-snug">
                {resolvedAddress}
              </p>
            </div>
          </div>

          {/* BELOW RIGHT: SOCIAL ICONS STRIP (Same Height as Left Address Card) */}
          <div className="lg:col-span-6 rounded-2xl bg-[#EDD2A2]/35 border border-[#C8A065]/40 px-5 py-4 min-h-[72px] flex flex-wrap items-center justify-between gap-4 shadow-2xs">
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-[#152B23]/75">
              Socials
            </span>

            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="w-9 h-9 rounded-full bg-[#F8F7E6] hover:bg-[#84CDA7] border border-[#C8A065]/40 text-[#152B23] flex items-center justify-center transition-colors"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}