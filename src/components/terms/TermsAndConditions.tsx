"use client";

import { useEffect, useState } from "react";

type SectionItem = {
  id: string;
  label: string;
  icon: "intro" | "admissions" | "conduct" | "ip" | "payments" | "liability" | "changes" | "contact";
};

const SECTIONS: SectionItem[] = [
  { id: "acceptance", label: "Acceptance of Terms", icon: "intro" },
  { id: "admissions", label: "Admissions & Programs", icon: "admissions" },
  { id: "conduct", label: "Learner & User Conduct", icon: "conduct" },
  { id: "intellectual-property", label: "Intellectual Property", icon: "ip" },
  { id: "fees-refunds", label: "Fees & Payments", icon: "payments" },
  { id: "liability", label: "Disclaimers & Liability", icon: "liability" },
  { id: "modifications", label: "Updates & Governing Law", icon: "changes" },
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
    case "admissions":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "conduct":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "ip":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 2L4 6v6c0 5.25 3.4 10.15 8 11.5 4.6-1.35 8-6.25 8-11.5V6l-8-4z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "payments":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M2 10h20" />
        </svg>
      );
    case "liability":
      return (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 9v4M12 17h.01" strokeLinecap="round" strokeLinejoin="round" />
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

export default function TermsAndConditions() {
  const [activeId, setActiveId] = useState<string>("acceptance");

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
            Legal &amp; Governance
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#F6F4EC] sm:text-5xl lg:text-6xl">
            Terms &amp; <span className="text-[#B8F246]">Conditions</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#B7C7C0] sm:text-base">
            Guidelines governing access to Zeelead Institute of Advanced Learning programs, campus
            services, career portals, and digital platforms.
          </p>

          <p className="mt-4 text-xs font-medium uppercase tracking-wider text-[#8CA39A]">
            Effective Date: December 12, 2026 &nbsp;•&nbsp; Manjeri, Kerala, India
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

          {/* Right Column: Terms Body */}
          <div className="space-y-12 lg:col-span-8">
            <article id="acceptance" className="scroll-mt-28">
              <h2 className="text-2xl font-bold tracking-tight text-[#F6F4EC] sm:text-3xl">
                Welcome to Zeelead Terms &amp; Conditions
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                These Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to and use of the
                websites, learning resources, admissions enquiries, and recruitment portals operated
                by <strong className="font-semibold text-[#F6F4EC]">Zeelead Institute of Advanced Learning</strong>{" "}
                (&ldquo;Zeelead,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;).
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                By browsing our site, submitting an enquiry or job application, or enrolling in a
                program, you agree to be bound by these Terms. If you do not agree with any part of
                these Terms, please discontinue use of our services.
              </p>
            </article>

            <article id="admissions" className="scroll-mt-28 border-t border-[#183A2E] pt-10">
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                1. Admissions &amp; Program Information
              </h2>
              <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                <li>
                  <strong className="font-semibold text-[#F6F4EC]">Accurate Submissions:</strong>{" "}
                  Information submitted through enquiry forms, counseling requests, or application
                  portals must be accurate, current, and complete.
                </li>
                <li>
                  <strong className="font-semibold text-[#F6F4EC]">Curriculum &amp; Schedules:</strong>{" "}
                  Cohort dates, schedules, faculty assignments, and syllabus modules across our
                  schools may be updated periodically to reflect current industry practices.
                </li>
                <li>
                  <strong className="font-semibold text-[#F6F4EC]">Eligibility &amp; Seat Allocation:</strong>{" "}
                  Enrollment is subject to eligibility checks, seat availability, and completion of
                  required onboarding steps.
                </li>
              </ol>
            </article>

            <article id="conduct" className="scroll-mt-28 border-t border-[#183A2E] pt-10">
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                2. Learner &amp; User Conduct
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                You agree to interact respectfully and lawfully across our campus, cohorts, and
                digital channels. You must not:
              </p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8F246]" />
                  <span>
                    Attempt unauthorized access to internal systems, assessment tools, or private
                    student or applicant records.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8F246]" />
                  <span>
                    Upload malicious files, spam, or misleading materials through any form or
                    application portal.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8F246]" />
                  <span>
                    Engage in harassment, academic dishonesty, or disruption of campus and classroom
                    activities.
                  </span>
                </li>
              </ul>
            </article>

            <article id="intellectual-property" className="scroll-mt-28 border-t border-[#183A2E] pt-10">
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                3. Intellectual Property
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                All course materials, lab templates, brand marks, logos, graphics, and site copy
                belong to Zeelead or its respective licensors. Personal, non-commercial study use is
                permitted where expressly granted; reproduction, redistribution, or commercial resale
                without prior written consent is prohibited.
              </p>
            </article>

            <article id="fees-refunds" className="scroll-mt-28 border-t border-[#183A2E] pt-10">
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                4. Fees &amp; Payments
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                Applicable program fees, payment schedules, installment terms, and refund or
                deferral rules are communicated prior to enrollment confirmation. All amounts and
                receipts are governed by the fee schedule issued at the time of registration.
              </p>
            </article>

            <article id="liability" className="scroll-mt-28 border-t border-[#183A2E] pt-10">
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                5. Disclaimers &amp; Limitation of Liability
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                Our website and informational materials are provided on an &ldquo;as is&rdquo; and
                &ldquo;as available&rdquo; basis. To the fullest extent permitted by applicable law,
                Zeelead is not liable for indirect, incidental, or consequential damages arising from
                site downtime, third-party links, or individual career outcomes.
              </p>
            </article>

            <article id="modifications" className="scroll-mt-28 border-t border-[#183A2E] pt-10">
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                6. Updates &amp; Governing Law
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                We may revise these Terms from time to time by updating the effective date on this
                page. These Terms are governed by the laws of India, with jurisdiction in Manjeri,
                Malappuram district, Kerala.
              </p>
            </article>

            <article
              id="contact"
              className="scroll-mt-28 rounded-2xl border border-[#1E4637] bg-[#0B241B]/90 p-6 sm:p-8"
            >
              <h2 className="text-xl font-bold tracking-tight text-[#F6F4EC] sm:text-2xl">
                7. Contact Information
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C6D4CE] sm:text-base">
                Questions regarding these Terms and Conditions can be directed to{" "}
                <strong className="font-semibold text-[#F6F4EC]">
                  Zeelead Institute of Advanced Learning
                </strong>{" "}
                in Manjeri, Kerala, or through our Contact page.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}