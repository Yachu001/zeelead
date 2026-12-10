"use client";

import { Award, BadgeCheck, FileCheck2, ShieldCheck } from "lucide-react";

export interface CertificationBannerItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  icon: "award" | "shield" | "file";
}

export interface TechCertificationsProps {
  eyebrow?: string;
  heading?: string;
  certifications?: CertificationBannerItem[];
}

const DEFAULT_CERTIFICATIONS: CertificationBannerItem[] = [
  {
    id: "zeelead-completion",
    badge: "Course Credential",
    title: "Zeelead Completion Certificate",
    subtitle: "Awarded upon completing all offline modules & lab evaluations",
    icon: "award",
  },
  {
    id: "practical-bench-record",
    badge: "Skill Assessment",
    title: "Practical Bench & Diagnostic Record",
    subtitle: "Documents hands-on mobile, laptop & rework checkpoints",
    icon: "shield",
  },
  {
    id: "ojt-internship-letter",
    badge: "Training Milestone",
    title: "Internship & OJT Completion Record",
    subtitle: "Verifies supervised workshop & service floor experience",
    icon: "file",
  },
];

function renderCertIcon(icon: CertificationBannerItem["icon"]) {
  switch (icon) {
    case "award":
      return <Award className="h-5 w-5" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
    case "file":
      return <FileCheck2 className="h-5 w-5" aria-hidden="true" />;
  }
}

export function TechCertifications({
  eyebrow = "RECOGNITION & CREDENTIALS",
  heading = "Certifications You Earn",
  certifications = DEFAULT_CERTIFICATIONS,
}: TechCertificationsProps) {
  const items = certifications.slice(0, 3);

  return (
    <section
      id="tech-certifications"
      data-navbar-theme="light"
      aria-labelledby="tech-certifications-heading"
      className="w-full min-h-[30vh] bg-[#FFFFFF] text-[#152B23] py-10 sm:py-12 px-4 sm:px-8 lg:px-14 flex items-center"
    >
      <div className="w-full flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        {/* Left Banner Title */}
        <div className="xl:w-[27%] shrink-0 space-y-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7EE] border border-[#0D5C2F]/25 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#0D5C2F]">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{eyebrow}</span>
          </span>

          <h2
            id="tech-certifications-heading"
            className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-[#152B23] leading-[1.1]"
          >
            {heading}
          </h2>
        </div>

        {/* Right 3 Certification Banner Cards */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
          {items.map((cert, idx) => {
            const isDarkCard = idx === 0;
            return (
              <article
                key={cert.id}
                className={`rounded-2xl border p-4 flex items-start gap-3.5 transition-transform duration-200 hover:-translate-y-0.5 ${
                  isDarkCard
                    ? "bg-[#152B23] border-[#152B23] text-[#F8F7E6]"
                    : idx === 1
                    ? "bg-[#E6F7EE] border-[#0D5C2F]/25 text-[#152B23]"
                    : "bg-[#F5F3E8] border-[#C8A065]/45 text-[#152B23]"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isDarkCard
                      ? "bg-[#84CDA7] text-[#071A10]"
                      : idx === 1
                      ? "bg-[#0D5C2F] text-[#F8F7E6]"
                      : "bg-[#152B23] text-[#EDD2A2]"
                  }`}
                >
                  {renderCertIcon(cert.icon)}
                </span>

                <div className="min-w-0 space-y-1">
                  <span
                    className={`block text-[10px] font-extrabold uppercase tracking-wider ${
                      isDarkCard
                        ? "text-[#EDD2A2]"
                        : idx === 1
                        ? "text-[#0D5C2F]"
                        : "text-[#A54C2E]"
                    }`}
                  >
                    {cert.badge}
                  </span>

                  <h3 className="font-heading text-sm font-extrabold leading-snug">
                    {cert.title}
                  </h3>

                  <p
                    className={`text-[11px] leading-snug ${
                      isDarkCard ? "text-[#F8F7E6]/80" : "text-[#152B23]/75"
                    }`}
                  >
                    {cert.subtitle}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TechCertifications;