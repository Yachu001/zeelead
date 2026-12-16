"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Send,
  Sparkles,
} from "lucide-react";

export interface TechContactSectionProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  phoneDisplay?: string;
  phoneHref?: string;
  emailDisplay?: string;
  emailHref?: string;
  whatsappNumber?: string;
  whatsappPrefill?: string;
  campusName?: string;
  campusAddress?: string;
  hoursSummary?: string;
  courseOptions?: string[];
  defaultCourse?: string;
}

const DEFAULT_COURSE_OPTIONS = [
  "Mobile & Laptop Service Technician",
  "Finance & Accounting Track",
  "Management & Administration Track",
  "General Counselling / Batch Info",
];

export function TechContactSection({
  eyebrow = "ADMISSIONS & COUNSELLING • MANJERI CAMPUS",
  heading = "Connect With Our Team",
  subheading = "Have questions about offline lab batches, course eligibility, or syllabus details? Send an enquiry or reach out directly.",
  phoneDisplay = "+91 62359 99666",
  phoneHref = "tel:+916235999666",
  emailDisplay = "admissions@zeelead.in",
  emailHref = "mailto:admissions@zeelead.in",
  whatsappNumber = "916235999666",
  whatsappPrefill = "Hello Zeelead! I would like to enquire about the upcoming batch and syllabus details.",
  campusName = "Zeelead Manjeri Campus",
  campusAddress = "JSS Building, CH Bypass Junction, Manjeri, Malappuram, Kerala",
  hoursSummary = "Mon – Sat: 9:30 AM – 5:30 PM",
  courseOptions = DEFAULT_COURSE_OPTIONS,
  defaultCourse = DEFAULT_COURSE_OPTIONS[0],
}: TechContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    course: defaultCourse,
    mode: "Offline (Campus Lab)",
    message: "",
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
          formId: "course-tech",
          formName: "Tech Course Enquiry",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          whatsapp: formData.phone,
          subject: `${formData.course} (${formData.mode})`,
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

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappPrefill
  )}`;

  return (
    <section
      id="tech-contact-section"
      data-navbar-theme="light"
      aria-labelledby="tech-contact-heading"
      className="relative w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#F8F7E6] text-[#152B23] border-t border-[#C8A065]/35 overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#84CDA7]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A065]/50 bg-[#FFFDF7] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#A54C2E] shadow-2xs">
            <Sparkles
              className="h-3.5 w-3.5 text-[#0D5C2F]"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </span>

          <h2
            id="tech-contact-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#152B23] leading-[1.08]"
          >
            {heading}
          </h2>

          <p className="text-sm sm:text-base text-[#152B23]/80 leading-relaxed">
            {subheading}
          </p>
        </div>

        {/* Main Split: Left Direct Contact & Campus Card | Right Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* LEFT COLUMN (5 cols): Direct Contact Channels & WhatsApp */}
          <div className="lg:col-span-5 rounded-[2rem] bg-[#152B23] text-[#F8F7E6] border border-[#C8A065]/40 p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_18px_42px_rgba(21,43,35,0.16)]">
            <div className="space-y-5">
              <div className="space-y-1.5">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#EDD2A2]">
                  Direct Desk
                </span>
                <h3 className="font-heading text-2xl font-extrabold text-[#F8F7E6] leading-snug">
                  Talk to Our Admissions Team
                </h3>
                <p className="text-xs sm:text-sm text-[#F8F7E6]/75 leading-relaxed">
                  Reach out directly for batch schedules, course counselling, or
                  visiting the Manjeri campus.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={phoneHref}
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-[#071A10]/70 hover:bg-[#0D5C2F] border border-white/10 p-4 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#84CDA7]/15 text-[#84CDA7]">
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#84CDA7]">
                        Phone
                      </p>
                      <p className="font-heading text-sm font-extrabold text-[#F8F7E6] truncate">
                        {phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#84CDA7] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={emailHref}
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-[#071A10]/70 hover:bg-[#0D5C2F] border border-white/10 p-4 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDD2A2]/15 text-[#EDD2A2]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#EDD2A2]">
                        Email
                      </p>
                      <p className="font-heading text-sm font-extrabold text-[#F8F7E6] truncate">
                        {emailDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#EDD2A2] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <div className="rounded-2xl bg-[#071A10]/55 border border-[#C8A065]/25 p-4 space-y-2">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#84CDA7]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#F8F7E6]">
                        {campusName}
                      </p>
                      <p className="text-xs text-[#F8F7E6]/75 leading-relaxed mt-0.5">
                        {campusAddress}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pl-7 text-[11px] text-[#EDD2A2]">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{hoursSummary}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Instant WhatsApp Action */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#071A10] font-heading font-extrabold text-xs sm:text-sm px-6 py-3.5 transition-colors shadow-md"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* RIGHT COLUMN (7 cols): Structured Enquiry Form */}
          <div className="lg:col-span-7 rounded-[2rem] bg-[#FFFDF7] border border-[#C8A065]/45 p-6 sm:p-8 lg:p-10 shadow-[0_12px_34px_rgba(21,43,35,0.06)] flex flex-col justify-center">
            {submitted ? (
              <div className="rounded-2xl bg-[#F8F7E6] border border-[#0D5C2F]/30 p-8 text-center space-y-3.5">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#84CDA7] text-[#071A10]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl font-extrabold text-[#152B23]">
                  Enquiry Submitted
                </h3>
                <p className="mx-auto max-w-md text-xs sm:text-sm text-[#152B23]/80 leading-relaxed">
                  Thank you,{" "}
                  <span className="font-bold text-[#152B23]">
                    {formData.name || "there"}
                  </span>
                  . Our admissions team has noted your interest in{" "}
                  <span className="font-semibold text-[#0D5C2F]">
                    {formData.course}
                  </span>{" "}
                  and will connect with you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setErrorMsg(null);
                    setFormData({
                      name: "",
                      phone: "",
                      email: "",
                      course: defaultCourse,
                      mode: "Offline (Campus Lab)",
                      message: "",
                    });
                  }}
                  className="inline-flex items-center justify-center rounded-full bg-[#152B23] hover:bg-[#0D5C2F] px-6 py-2.5 text-xs font-heading font-extrabold text-[#F8F7E6] transition-colors cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div className="space-y-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#A54C2E]">
                    Send an Enquiry
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#152B23]">
                    Request Course &amp; Batch Info
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="tech-contact-name"
                    className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="tech-contact-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#0D5C2F] focus:bg-white focus:outline-none px-4 py-3 text-sm text-[#152B23] placeholder:text-[#152B23]/45 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="tech-contact-phone"
                      className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="tech-contact-phone"
                      type="tel"
                      required
                      placeholder="+91 90000 00000"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#0D5C2F] focus:bg-white focus:outline-none px-4 py-3 text-sm text-[#152B23] placeholder:text-[#152B23]/45 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="tech-contact-email"
                      className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="tech-contact-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#0D5C2F] focus:bg-white focus:outline-none px-4 py-3 text-sm text-[#152B23] placeholder:text-[#152B23]/45 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="tech-contact-course"
                      className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                    >
                      Programme / Topic
                    </label>
                    <select
                      id="tech-contact-course"
                      value={formData.course}
                      onChange={(e) =>
                        setFormData({ ...formData, course: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#0D5C2F] focus:bg-white focus:outline-none px-4 py-3 text-sm text-[#152B23] transition-colors"
                    >
                      {courseOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="tech-contact-mode"
                      className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                    >
                      Preferred Format
                    </label>
                    <select
                      id="tech-contact-mode"
                      value={formData.mode}
                      onChange={(e) =>
                        setFormData({ ...formData, mode: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#0D5C2F] focus:bg-white focus:outline-none px-4 py-3 text-sm text-[#152B23] transition-colors"
                    >
                      <option value="Offline (Campus Lab)">
                        Offline (Campus Lab)
                      </option>
                      <option value="Campus Counselling Visit">
                        Campus Counselling Visit
                      </option>
                      <option value="Callback / Phone Guidance">
                        Callback / Phone Guidance
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="tech-contact-message"
                    className="block font-heading text-xs font-bold text-[#152B23] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="tech-contact-message"
                    rows={3}
                    placeholder="Ask about syllabus modules, lab sessions, eligibility, or batch timings..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full rounded-xl bg-[#F8F7E6] border border-[#C8A065]/45 focus:border-[#0D5C2F] focus:bg-white focus:outline-none px-4 py-3 text-sm text-[#152B23] placeholder:text-[#152B23]/45 resize-none transition-colors"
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
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#152B23] hover:bg-[#0D5C2F] disabled:opacity-60 text-[#F8F7E6] font-heading font-extrabold text-xs sm:text-sm px-7 py-3.5 transition-colors shadow-md cursor-pointer"
                >
                  <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
                  <Send
                    className="h-4 w-4 text-[#84CDA7]"
                    aria-hidden="true"
                  />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TechContactSection;