"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type SectionItem = {
  id: string;
  label: string;
  icon:
    | "intro"
    | "collection"
    | "usage"
    | "cookies"
    | "sharing"
    | "security"
    | "rights"
    | "changes"
    | "contact";
};

const SECTIONS: SectionItem[] = [
  { id: "overview", label: "Privacy Overview", icon: "intro" },
  { id: "information-collected", label: "Information We Collect", icon: "collection" },
  { id: "how-we-use", label: "How We Use Information", icon: "usage" },
  { id: "cookies-analytics", label: "Cookies & Analytics", icon: "cookies" },
  { id: "sharing-disclosure", label: "Sharing & Disclosure", icon: "sharing" },
  { id: "data-retention-security", label: "Security & Retention", icon: "security" },
  { id: "your-rights", label: "Your Privacy Rights", icon: "rights" },
  { id: "updates", label: "Policy Updates", icon: "changes" },
  { id: "contact", label: "Contact Information", icon: "contact" },
];

function SectionIcon({ kind }: { kind: SectionItem["icon"] }) {
  switch (kind) {
    case "intro":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8h.01M11 12h1v4h1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "collection":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "usage":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "cookies":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 9.5h.01M15 10h.01M11 15h.01M15.5 14.5h.01" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "sharing":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "security":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 2L4 6v6c0 5.25 3.4 10.15 8 11.5 4.6-1.35 8-6.25 8-11.5V6l-8-4z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "rights":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "changes":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3 3v5h5M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 16h5v5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "contact":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function PrivacyPolicy() {
  const [activeId, setActiveId] = useState<string>("overview");

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-[#081C15] text-[#F6F4EC] selection:bg-[#B8F246] selection:text-[#081C15]">
      {/* Top Banner Header */}
      <section className="relative overflow-hidden border-b border-[#183A2E] bg-gradient-to-br from-[#0E2E22] via-[#081C15] to-[#05120D] pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[#B8F246]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-7 text-center sm:px-10 lg:px-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B8F246]/30 bg-[#0D2A20] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#B8F246]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B8F246]" />
            Legal &amp; Data Protection
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#F6F4EC] sm:text-5xl lg:text-6xl">
            Privacy <span className="text-[#B8F246]">Policy</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#B7C7C0] sm:text-base">
            How Zeelead Institute of Advanced Learning collects, uses, safeguards, and manages
            personal information shared through our website, admissions enquiries, and campus
            services.
          </p>

          <p className="mt-4 text-xs font-medium uppercase tracking-wider text-[#8CA39A]">
            Effective Date: December 14, 2026 &nbsp;&bull;&nbsp; Manjeri, Kerala, India
          </p>
        </div>
      </section>

      {/* Main Content with Sticky Table of Contents */}
      <section className="mx-auto max-w-6xl px-7 py-14 sm:px-10 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sidebar: Table of Contents */}
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-white/10 bg-[#0B241B]/90 p-5 shadow-lg backdrop-blur-md lg:sticky lg:top-28">
              <p className="px-2 text-xs font-semibold uppercase tracking-wider text-[#9FB3AB]">
                Table of contents
              </p>

              <nav aria-label="Table of contents" className="mt-3 flex flex-col gap-1">
                {SECTIONS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setActiveId(item.id)}
                      className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                        isActive
                          ? "bg-[#B8F246] text-[#081C15] font-semibold shadow-[0_0_20px_rgba(184,242,70,0.25)]"
                          : "text-[#C6D4CE] hover:bg-[#113427] hover:text-[#F6F4EC]"
                      }`}
                    >
                      <SectionIcon kind={item.icon} />
                      <span className="truncate">{item.label}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Right Column: Privacy Policy Body */}
          <div className="space-y-12 lg:col-span-8">
            <article id="overview" className="scroll-mt-28">
              <h2 className="text-2xl font-bold tracking-tight text-[#F6F4EC] sm:text-3xl">
                Welcome to Zeelead Privacy Policy
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                This Privacy Policy explains how{" "}
                <strong className="font-semibold text-[#F6F4EC]">
                  Zeelead Institute of Advanced Learning
                </strong>{" "}
                (&ldquo;Zeelead,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;)
                handles personal information when you visit our website, request counseling or
                brochures, book a campus visit, or apply for programs or roles.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                By using our website or submitting your details through our forms, you acknowledge
                the practices described in this policy and our{" "}
                <Link
                  href="/terms"
                  className="font-semibold text-[#B8F246] underline underline-offset-4 hover:text-[#d4ff7a]"
                >
                  Terms &amp; Conditions
                </Link>
                .
              </p>
            </article>

            <article
              id="information-collected"
              className="scroll-mt-28 border-t border-[#183A2E] pt-10"
            >
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                1. Information We Collect
              </h2>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                <li>
                  <strong className="font-semibold text-[#F6F4EC]">
                    Contact &amp; Enquiry Details:
                  </strong>{" "}
                  Name, phone number, email address, preferred course or school, and messages you
                  provide when requesting counseling, callbacks, brochures, or campus visits.
                </li>
                <li>
                  <strong className="font-semibold text-[#F6F4EC]">
                    Application &amp; Learner Information:
                  </strong>{" "}
                  Educational background, career interests, or application details voluntarily
                  submitted for admissions or opportunities.
                </li>
                <li>
                  <strong className="font-semibold text-[#F6F4EC]">
                    Technical &amp; Usage Data:
                  </strong>{" "}
                  Browser type, device information, pages visited, and approximate referral data used
                  to maintain site performance and security.
                </li>
              </ol>
            </article>

            <article id="how-we-use" className="scroll-mt-28 border-t border-[#183A2E] pt-10">
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                2. How We Use Information
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                We use the information we collect for legitimate educational and operational
                purposes, including to:
              </p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8F246]" />
                  <span>
                    Respond to admissions enquiries, counseling requests, and campus visit bookings.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8F246]" />
                  <span>
                    Share requested program details, schedules, and relevant academic updates.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8F246]" />
                  <span>
                    Improve our website content, course information, and learner support experience.
                  </span>
                </li>
              </ul>
            </article>

            <article
              id="cookies-analytics"
              className="scroll-mt-28 border-t border-[#183A2E] pt-10"
            >
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                3. Cookies &amp; Analytics
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                We may use cookies and similar technologies to support core website functionality and
                understand visitor traffic patterns. You can manage or disable cookies through your
                browser settings, though doing so may affect certain site features.
              </p>
            </article>

            <article
              id="sharing-disclosure"
              className="scroll-mt-28 border-t border-[#183A2E] pt-10"
            >
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                4. Sharing &amp; Disclosure
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                We do not sell personal contact lists to third-party data brokers. Information may be
                shared internally among authorized Zeelead staff or with trusted service providers
                that assist in operating our website, communications, or campus systems, as well as
                where required by applicable law.
              </p>
            </article>

            <article
              id="data-retention-security"
              className="scroll-mt-28 border-t border-[#183A2E] pt-10"
            >
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                5. Security &amp; Data Retention
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                We apply reasonable administrative and technical safeguards to protect submitted
                information against unauthorized access, alteration, or disclosure, and retain records
                only as long as needed for admissions follow-up, academic operations, or legal
                compliance. No method of internet transmission is completely risk-free.
              </p>
            </article>

            <article id="your-rights" className="scroll-mt-28 border-t border-[#183A2E] pt-10">
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                6. Your Privacy Rights
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                You may contact us to request access to, correction of, or deletion of personal
                information you have submitted through our website, subject to applicable Indian laws
                and academic or administrative record requirements.
              </p>
            </article>

            <article id="updates" className="scroll-mt-28 border-t border-[#183A2E] pt-10">
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                7. Policy Updates
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                We may update this Privacy Policy periodically to reflect changes in our website,
                services, or legal obligations. The effective date at the top of this page indicates
                the latest version.
              </p>
            </article>

            <article
              id="contact"
              className="scroll-mt-28 rounded-2xl border border-[#1E4637] bg-[#0B241B]/90 p-6 sm:p-8"
            >
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                8. Contact Information
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                For questions or requests regarding this Privacy Policy, contact{" "}
                <strong className="font-semibold text-[#F6F4EC]">
                  Zeelead Institute of Advanced Learning
                </strong>{" "}
                in Manjeri, Kerala, at{" "}
                <a
                  href="mailto:mmzeelead@gmail.com"
                  className="font-semibold text-[#B8F246] underline underline-offset-4 hover:text-[#d4ff7a]"
                >
                  mmzeelead@gmail.com
                </a>{" "}
                or visit our{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-[#B8F246] underline underline-offset-4 hover:text-[#d4ff7a]"
                >
                  Contact page
                </Link>
                .
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
