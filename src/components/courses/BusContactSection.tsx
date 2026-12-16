"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Send,
} from "lucide-react";

export interface BusContactSectionProps {
  heading?: string;
  subheading?: string;
  phoneDisplay?: string;
  phoneHref?: string;
  emailDisplay?: string;
  emailHref?: string;
  whatsappNumber?: string;
  campusAddress?: string;
}

export function BusContactSection({
  heading = "Enquire About Business Management",
  subheading = "Have questions about batch timings, eligibility, or campus counselling in Manjeri? Reach out directly or send us a quick message.",
  phoneDisplay = "+91 62359 99666",
  phoneHref = "tel:+916235999666",
  emailDisplay = "admissions@zeelead.in",
  emailHref = "mailto:admissions@zeelead.in",
  whatsappNumber = "916235999666",
  campusAddress = "JSS Building, CH Bypass Junction, Manjeri, Malappuram, Kerala",
}: BusContactSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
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
          formId: "course-business",
          formName: "Business Course Enquiry",
          name,
          phone,
          whatsapp: phone,
          subject: heading,
          message,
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
    "Hello Zeelead! I would like to enquire about the Business Management course."
  )}`;

  return (
    <section
      id="bus-contact-section"
      data-navbar-theme="light"
      aria-labelledby="bus-contact-heading"
      className="w-full border-t border-[#C8A065]/35 bg-[#F8F7E6] px-4 py-14 text-[#152B23] sm:px-8 lg:px-14 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Direct Contact Details */}
        <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#C8A065]/40 bg-[#152B23] p-6 text-[#F8F7E6] sm:p-8 lg:col-span-5">
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-[#84CDA7]/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#84CDA7]">
              Business Management • Manjeri
            </span>

            <h2
              id="bus-contact-heading"
              className="font-heading text-2xl font-black leading-tight text-[#F8F7E6] sm:text-3xl"
            >
              {heading}
            </h2>

            <p className="text-xs leading-relaxed text-[#F8F7E6]/80 sm:text-sm">
              {subheading}
            </p>

            <div className="space-y-2.5 pt-2 text-xs sm:text-sm">
              <a
                href={phoneHref}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#071A10]/60 px-4 py-3 transition-colors hover:bg-[#0D5C2F]"
              >
                <PhoneCall className="h-4 w-4 shrink-0 text-[#84CDA7]" aria-hidden="true" />
                <span className="font-bold">{phoneDisplay}</span>
              </a>

              <a
                href={emailHref}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#071A10]/60 px-4 py-3 transition-colors hover:bg-[#0D5C2F]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#EDD2A2]" aria-hidden="true" />
                <span className="font-bold">{emailDisplay}</span>
              </a>

              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#071A10]/60 px-4 py-3 text-[#F8F7E6]/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#84CDA7]" aria-hidden="true" />
                <span>{campusAddress}</span>
              </div>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#84CDA7] px-5 py-3 font-heading text-xs font-extrabold text-[#071A10] transition-colors hover:bg-[#EDD2A2] sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Right: Simple Enquiry Form */}
        <div className="flex flex-col justify-center rounded-3xl border border-[#C8A065]/45 bg-[#FFFDF7] p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="space-y-3 rounded-2xl border border-[#0D5C2F]/30 bg-[#F8F7E6] p-7 text-center">
              <CheckCircle2
                className="mx-auto h-10 w-10 text-[#0D5C2F]"
                aria-hidden="true"
              />
              <h3 className="font-heading text-xl font-extrabold text-[#152B23]">
                Enquiry Sent
              </h3>
              <p className="text-xs leading-relaxed text-[#152B23]/80 sm:text-sm">
                Thank you, <span className="font-bold">{name || "there"}</span>. Our admissions team will reach out shortly with Business Management batch details.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setErrorMsg(null);
                  setName("");
                  setPhone("");
                  setMessage("");
                }}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#152B23] px-5 py-2 font-heading text-xs font-extrabold text-[#F8F7E6] transition-colors hover:bg-[#0D5C2F]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-heading text-xl font-extrabold text-[#152B23] sm:text-2xl">
                Request Batch &amp; Syllabus Details
              </h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bus-contact-name"
                    className="mb-1.5 block font-heading text-xs font-bold text-[#152B23]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="bus-contact-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-[#C8A065]/45 bg-[#F8F7E6] px-4 py-3 text-sm text-[#152B23] placeholder:text-[#152B23]/45 focus:border-[#0D5C2F] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bus-contact-phone"
                    className="mb-1.5 block font-heading text-xs font-bold text-[#152B23]"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="bus-contact-phone"
                    type="tel"
                    required
                    placeholder="+91 90000 00000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#C8A065]/45 bg-[#F8F7E6] px-4 py-3 text-sm text-[#152B23] placeholder:text-[#152B23]/45 focus:border-[#0D5C2F] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="bus-contact-message"
                  className="mb-1.5 block font-heading text-xs font-bold text-[#152B23]"
                >
                  Message (Optional)
                </label>
                <textarea
                  id="bus-contact-message"
                  rows={3}
                  placeholder="Ask about batch timings, eligibility, or campus visit..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full resize-none rounded-xl border border-[#C8A065]/45 bg-[#F8F7E6] px-4 py-3 text-sm text-[#152B23] placeholder:text-[#152B23]/45 focus:border-[#0D5C2F] focus:bg-white focus:outline-none"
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
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#152B23] px-7 py-3 font-heading text-xs font-extrabold text-[#F8F7E6] transition-colors hover:bg-[#0D5C2F] disabled:opacity-60 sm:w-auto sm:text-sm"
              >
                <span>{submitting ? "Submitting..." : "Send Enquiry"}</span>
                <Send className="h-4 w-4 text-[#84CDA7]" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default BusContactSection;