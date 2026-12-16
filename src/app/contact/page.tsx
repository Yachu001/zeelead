"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import {
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const HERO_PORTRAIT_IMAGE =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=85";

const CENTER_DETAIL_IMAGE =
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85";

const PHONE_DISPLAY = "+91 62359 99666";
const PHONE_HREF = "tel:+916235999666";
const EMAIL_DISPLAY = "admissions@zeelead.in";
const EMAIL_HREF = "mailto:admissions@zeelead.in";
const CAMPUS_ADDRESS =
  "JSS Building, CH Bypass Junction, Manjeri, Malappuram, Kerala";

// =========================================================================
// DYNAMIC LOCATION CONFIGURATION (Top Section)
// Update `googleMapsLink` or `googleMapsEmbedUrl` here and both the iframe
// and Google Maps redirect links will use it automatically.
// =========================================================================
const CAMPUS_LOCATION = {
  label: "Zeelead Campus — Manjeri",
  query: "JSS Building, CH Bypass Junction, Manjeri, Malappuram, Kerala",
  lat: 11.1202,
  lng: 76.1200,
  googleMapsLink:
    "https://www.google.com/maps/search/?api=1&query=JSS+Building+CH+Bypass+Junction+Manjeri+Malappuram+Kerala",
  googleMapsEmbedUrl: "",
};

function getGoogleMapsEmbedUrl(loc = CAMPUS_LOCATION): string {
  if (loc.googleMapsEmbedUrl.trim()) {
    return loc.googleMapsEmbedUrl.trim();
  }
  const encodedQuery = encodeURIComponent(loc.query);
  return `https://maps.google.com/maps?q=${encodedQuery}&ll=${loc.lat},${loc.lng}&z=15&output=embed`;
}

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    svg: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-4 h-4"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    svg: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-4 h-4"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    svg: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-4 h-4"
      >
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    svg: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-4 h-4"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  const [quickEmail, setQuickEmail] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mapEmbedSrc = getGoogleMapsEmbedUrl(CAMPUS_LOCATION);

  const handleHeroQuickStart = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormData((prev) => ({ ...prev, email: quickEmail }));
    const target = document.getElementById("contact-form-section");
    target?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formId: "contact-page",
          formName: "Contact Us Page",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          whatsapp: formData.phone,
          subject: formData.subject,
          message: formData.message,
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

  return (
    <main className="min-h-screen bg-[#F8F7E6] text-[#152B23]">
      {/* =====================================================================
          1. HERO SECTION
      ===================================================================== */}
      <section
        id="contact-hero"
        data-navbar-theme="light"
        className="w-full pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-8 lg:px-16 bg-[#F8F7E6] text-[#152B23] border-b border-[#C8A065]/30"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Description & Quick Email Row */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#152B23] text-[#84CDA7] text-[11px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#EDD2A2]" />
              <span>Zeelead Institute of Advanced Learning</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.06] text-[#152B23]">
              Connect &amp; grow with{" "}
              <span className="text-[#A54C2E]">practical guidance</span>
            </h1>

            <p className="text-sm sm:text-base text-[#152B23]/75 leading-relaxed max-w-lg">
              Reach out to our Manjeri team for course walkthroughs, batch
              timings, and personal career guidance built around real-world
              skills.
            </p>

            <form
              onSubmit={handleHeroQuickStart}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-md pt-1"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={quickEmail}
                onChange={(e) => setQuickEmail(e.target.value)}
                className="flex-1 rounded-xl bg-[#FFFDF7] border border-[#C8A065]/45 focus:border-[#152B23] focus:outline-none px-4 py-3 text-sm text-[#152B23] placeholder:text-[#152B23]/45 shadow-2xs"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#152B23] hover:bg-[#A54C2E] text-[#F8F7E6] font-heading font-bold text-xs sm:text-sm px-5 py-3 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>Start enquiry</span>
                <ArrowRight className="w-4 h-4 text-[#84CDA7]" />
              </button>
            </form>
          </div>

          {/* Right Column: Rounded Portrait Card + Floating Accent Card */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-md aspect-[4/3] rounded-3xl overflow-hidden bg-[#152B23] border border-[#C8A065]/40 shadow-xl">
              <img
                src={HERO_PORTRAIT_IMAGE}
                alt="Zeelead admissions and learning advisor"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071A10]/45 via-transparent to-transparent"
              />

              {/* Floating Card Inside Bottom-Left */}
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-60 rounded-2xl bg-[#FFFDF7]/95 backdrop-blur-md border border-[#C8A065]/45 p-3.5 shadow-lg">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#A54C2E]">
                  Admissions Desk
                </p>
                <p className="font-heading text-xs sm:text-sm font-extrabold text-[#152B23] mt-0.5">
                  1-on-1 Course Counselling
                </p>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#152B23] hover:text-[#A54C2E] mt-1.5 transition-colors"
                >
                  <span>Browse courses</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. CONTACT DETAILS SECTION
      ===================================================================== */}
      <section
        id="contact-details"
        data-navbar-theme="light"
        className="w-full py-16 sm:py-20 px-4 sm:px-8 lg:px-16 bg-[#FFFDF7] border-b border-[#C8A065]/30"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EDD2A2]/50 border border-[#C8A065]/40 text-[11px] font-bold uppercase tracking-widest text-[#A54C2E]">
              Contact Details
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#152B23]">
              How to reach our <span className="text-[#A54C2E]">campus team</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#152B23]/75 leading-relaxed">
              Direct phone, email, campus address, and social channels for
              students, parents, and partners.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* LEFT COLUMN: Phone Card + Mail Card */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-5">
              <a
                href={PHONE_HREF}
                className="group flex-1 rounded-2xl bg-[#F8F7E6] hover:bg-[#152B23] border border-[#C8A065]/45 hover:border-[#152B23] p-6 transition-all flex flex-col justify-between gap-4 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-[#152B23] group-hover:bg-[#84CDA7] text-[#84CDA7] group-hover:text-[#152B23] flex items-center justify-center transition-colors">
                    <PhoneCall className="w-4 h-4" />
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#A54C2E] group-hover:text-[#84CDA7] transition-colors" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#A54C2E] group-hover:text-[#EDD2A2]">
                    Phone
                  </p>
                  <p className="font-heading text-lg font-extrabold text-[#152B23] group-hover:text-[#F8F7E6] mt-0.5">
                    {PHONE_DISPLAY}
                  </p>
                  <p className="text-xs text-[#152B23]/70 group-hover:text-[#F8F7E6]/75 mt-1">
                    Call for batch availability and admissions help.
                  </p>
                </div>
              </a>

              <a
                href={EMAIL_HREF}
                className="group flex-1 rounded-2xl bg-[#F8F7E6] hover:bg-[#152B23] border border-[#C8A065]/45 hover:border-[#152B23] p-6 transition-all flex flex-col justify-between gap-4 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-[#152B23] group-hover:bg-[#84CDA7] text-[#84CDA7] group-hover:text-[#152B23] flex items-center justify-center transition-colors">
                    <Mail className="w-4 h-4" />
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#A54C2E] group-hover:text-[#84CDA7] transition-colors" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#A54C2E] group-hover:text-[#EDD2A2]">
                    Mail
                  </p>
                  <p className="font-heading text-base sm:text-lg font-extrabold text-[#152B23] group-hover:text-[#F8F7E6] mt-0.5 break-all">
                    {EMAIL_DISPLAY}
                  </p>
                  <p className="text-xs text-[#152B23]/70 group-hover:text-[#F8F7E6]/75 mt-1">
                    Write to us for syllabus details and inquiries.
                  </p>
                </div>
              </a>
            </div>

            {/* CENTER COLUMN: Center Image */}
            <div className="lg:col-span-4 rounded-3xl overflow-hidden bg-[#152B23] border border-[#C8A065]/45 min-h-[280px] sm:min-h-[340px] shadow-md">
              <img
                src={CENTER_DETAIL_IMAGE}
                alt="Zeelead learners and mentors at campus"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* RIGHT COLUMN: Location Address Card + Social Icons Card */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-5">
              <a
                href={CAMPUS_LOCATION.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 rounded-2xl bg-[#152B23] hover:bg-[#0D5C2F] text-[#F8F7E6] border border-[#C8A065]/40 p-6 flex flex-col justify-between gap-4 shadow-md transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-[#84CDA7]/15 border border-[#84CDA7]/35 text-[#84CDA7] flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#EDD2A2]">
                    <span>Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#84CDA7]">
                    Location Address
                  </p>
                  <p className="font-heading text-sm sm:text-base font-bold text-[#F8F7E6] mt-1 leading-relaxed">
                    {CAMPUS_ADDRESS}
                  </p>
                </div>
              </a>

              <div className="rounded-2xl bg-[#F8F7E6] border border-[#C8A065]/45 p-6 flex flex-col justify-between gap-4 shadow-2xs">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#A54C2E]">
                    Social Channels
                  </p>
                  <p className="font-heading text-sm font-extrabold text-[#152B23] mt-0.5">
                    Follow Zeelead Online
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="w-10 h-10 rounded-full bg-[#FFFDF7] hover:bg-[#152B23] border border-[#C8A065]/40 text-[#152B23] hover:text-[#84CDA7] flex items-center justify-center transition-colors"
                    >
                      {social.svg}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WORKING TIME, GOOGLE MAPS EMBED & CONTACT FORM (EQUAL HEIGHTS)
      ===================================================================== */}
      <section
        id="contact-form-section"
        data-navbar-theme="light"
        className="w-full py-14 sm:py-20 px-4 sm:px-8 lg:px-16 bg-[#F8F7E6]"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-stretch">
          {/* LEFT COLUMN: Our Working Time + Location Map (Matches Right Form Height) */}
          <div className="lg:col-span-6 flex flex-col gap-6 lg:h-full">
            <div className="rounded-2xl bg-[#FFFDF7] border border-[#C8A065]/40 p-6 space-y-4 shadow-2xs shrink-0">
              <div className="space-y-1">
                <h2 className="font-heading text-2xl font-extrabold text-[#152B23]">
                  Our Working Time
                </h2>
                <p className="text-xs sm:text-sm text-[#152B23]/75 leading-relaxed">
                  Visit our campus or connect with our team during regular
                  operating hours for guided walkthroughs and counselling.
                </p>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#152B23]/85 pt-1">
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#152B23] shrink-0" />
                  <span>
                    <strong className="font-semibold text-[#152B23]">
                      Monday – Friday:
                    </strong>{" "}
                    9:30 AM – 5:30 PM
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#A54C2E] shrink-0" />
                  <span>
                    <strong className="font-semibold text-[#152B23]">
                      Saturday:
                    </strong>{" "}
                    9:30 AM – 2:00 PM
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#152B23]/50 shrink-0" />
                  <span>
                    <strong className="font-semibold text-[#152B23]">
                      Sunday:
                    </strong>{" "}
                    By Appointment
                  </span>
                </li>
              </ul>
            </div>

            {/* LOCATION SECTION (Expands to Match Contact Form Bottom on lg+) */}
            <div className="rounded-2xl bg-[#FFFDF7] border border-[#C8A065]/45 p-4 sm:p-5 flex-1 flex flex-col gap-3 shadow-sm min-h-[240px]">
              <div className="flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-[#152B23] text-[#84CDA7] flex items-center justify-center shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#A54C2E]">
                    Location:
                  </p>
                </div>

                <a
                  href={CAMPUS_LOCATION.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#152B23] hover:bg-[#A54C2E] text-[#F8F7E6] font-heading font-bold text-[11px] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#84CDA7]" />
                </a>
              </div>

              <div className="group relative w-full flex-1 min-h-[190px] rounded-2xl overflow-hidden border border-[#C8A065]/45 bg-[#F8F7E6]">
                <iframe
                  title={CAMPUS_LOCATION.label}
                  src={mapEmbedSrc}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />

                {/* Bottom Redirect Strip Over Map */}
                <a
                  href={CAMPUS_LOCATION.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#152B23]/92 hover:bg-[#152B23] backdrop-blur-md border border-[#84CDA7]/25 px-4 py-2.5 flex items-center justify-between gap-3 text-[#F8F7E6] shadow-lg transition-colors"
                >
                  <div className="min-w-0">
                    <p className="font-heading text-xs font-bold text-[#F8F7E6] truncate">
                      {CAMPUS_LOCATION.label}
                    </p>
                    <p className="text-[11px] text-[#F8F7E6]/75 truncate">
                      {CAMPUS_LOCATION.query}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-heading font-bold text-[#84CDA7] shrink-0">
                    <span>Directions</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Get In Touch Form Card */}
          <div className="lg:col-span-6 lg:h-full rounded-2xl bg-[#FFFDF7] border border-[#C8A065]/45 p-6 sm:p-8 shadow-md flex flex-col justify-between gap-5">
            <div className="space-y-1 shrink-0">
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#EDD2A2]/50 border border-[#C8A065]/35 text-[10px] font-bold uppercase tracking-wider text-[#A54C2E]">
                Contact Us
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#152B23]">
                Get In Touch !
              </h2>
            </div>

            {submitted ? (
              <div className="rounded-2xl bg-[#F8F7E6] border border-[#C8A065]/45 p-7 text-center space-y-3 my-auto">
                <div className="w-12 h-12 rounded-full bg-[#84CDA7] text-[#152B23] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-lg font-extrabold text-[#152B23]">
                  Message Received
                </h3>
                <p className="text-xs sm:text-sm text-[#152B23]/80 max-w-sm mx-auto">
                  Thank you,{" "}
                  <span className="font-bold">{formData.name || "there"}</span>.
                  Our team will reach out to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setErrorMsg(null);
                    setFormData({
                      email: "",
                      name: "",
                      phone: "",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#152B23] hover:bg-[#A54C2E] text-[#F8F7E6] font-heading font-bold text-xs transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#152B23] focus:bg-white focus:outline-none px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#152B23] focus:bg-white focus:outline-none px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                    >
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="Phone"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#152B23] focus:bg-white focus:outline-none px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#152B23] focus:bg-white focus:outline-none px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    placeholder="Message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#152B23] focus:bg-white focus:outline-none px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45 resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-semibold text-[#A54C2E]">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#84CDA7] hover:bg-[#152B23] disabled:opacity-60 text-[#152B23] hover:text-[#F8F7E6] font-heading font-bold text-xs sm:text-sm px-6 py-3 transition-colors shadow-2xs cursor-pointer"
                >
                  <span>{submitting ? "Submitting..." : "Submit Button"}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}