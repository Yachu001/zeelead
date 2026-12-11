"use client";

import { useState } from "react";
import { Award, BadgeCheck } from "lucide-react";

export interface BusCertificateItem {
  id: string;
  badge: string;
  title: string;
  code: string;
  certificateImage?: string;
  certificateImageAlt?: string;
}

export interface BusCertificationsSectionProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  certificates?: BusCertificateItem[];
}

const DEFAULT_BUS_CERTIFICATES: BusCertificateItem[] = [
  {
    id: "management-completion",
    badge: "Course Credential",
    title: "Certificate in Business Management",
    code: "ZM-101",
  },
  {
    id: "operations-mis-record",
    badge: "Practical Assessment",
    title: "Operations & MIS Proficiency Record",
    code: "ZM-202",
  },
  {
    id: "capstone-simulation",
    badge: "Capstone Milestone",
    title: "Live Business Simulation Credential",
    code: "ZM-303",
  },
];

function CertificateSheet({ item }: { item: BusCertificateItem }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(
    item.certificateImage && item.certificateImage.trim() && !imgFailed
  );

  // Mobile (< md): horizontal (aspect-[4/3])
  // Mid-size (md to < lg): vertical (md:aspect-[3/4])
  // Big screens (lg+): three certificates across (lg:aspect-[4/3])
  const aspectClasses =
    "aspect-[4/3] md:aspect-[3/4] lg:aspect-[4/3] w-full";

  if (showImage && item.certificateImage) {
    return (
      <figure className="group w-full">
        <img
          src={item.certificateImage}
          alt={item.certificateImageAlt ?? item.title}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className={`${aspectClasses} rounded-2xl border-2 border-[#C8A065] bg-[#071A10] object-cover shadow-[0_18px_36px_rgba(7,26,16,0.28)] transition-transform duration-300 group-hover:-translate-y-1`}
        />
      </figure>
    );
  }

  return (
    <figure
      aria-label={item.title}
      className={`${aspectClasses} group flex flex-col justify-between rounded-2xl border-2 border-[#C8A065] bg-gradient-to-br from-[#152B23] via-[#0E211A] to-[#071A10] p-2.5 sm:p-3 text-[#F8F7E6] shadow-[0_18px_36px_rgba(7,26,16,0.28)] transition-transform duration-300 group-hover:-translate-y-1`}
    >
      <div className="flex h-full flex-col justify-between rounded-xl border border-dashed border-[#C8A065]/70 bg-[#071A10]/45 px-3.5 py-3 sm:py-4 text-center">
        <div>
          <p className="font-heading text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] text-[#F8F7E6]">
            ZEELEAD
          </p>
          <p className="mt-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.15em] text-[#EDD2A2]">
            {item.badge}
          </p>
        </div>

        <div className="my-2 space-y-1.5 border-y border-[#C8A065]/35 py-2.5">
          <p className="font-heading text-xs sm:text-sm font-extrabold leading-snug text-[#84CDA7]">
            {item.title}
          </p>
          <div className="mx-auto h-0.5 w-20 rounded-full bg-[#F8F7E6]/20" />
          <div className="mx-auto h-0.5 w-14 rounded-full bg-[#EDD2A2]/25" />
        </div>

        <div className="flex items-end justify-between text-[8px] font-mono font-bold text-[#F8F7E6]/75">
          <span>{item.code}</span>
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#84CDA7] text-[#071A10] shadow-xs">
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="font-serif italic text-[9.5px] text-[#EDD2A2]">
            Zeelead
          </span>
        </div>
      </div>
    </figure>
  );
}

export function BusCertificationsSection({
  eyebrow = "RECOGNITION & CREDENTIALS",
  heading = "Certifications You Earn",
  description = "Complete your business management modules, practical SOP and MIS workbooks, and live business simulation to earn official credentials recognizing your workplace readiness.",
  certificates = DEFAULT_BUS_CERTIFICATES,
}: BusCertificationsSectionProps) {
  const items = certificates.slice(0, 3);

  return (
    <section
      id="bus-certifications"
      data-navbar-theme="light"
      aria-labelledby="bus-certifications-heading"
      className="w-full border-y border-[#C8A065]/35 bg-[#F8F7E6] px-4 py-14 sm:px-8 lg:px-14 lg:py-20 text-[#152B23]"
    >
      <div className="mx-auto max-w-7xl space-y-10 sm:space-y-12">
        {/* Top Title + Description */}
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D5C2F]/25 bg-[#E6F7EE] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0D5C2F]">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{eyebrow}</span>
          </span>

          <h2
            id="bus-certifications-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.08] tracking-tight text-[#152B23]"
          >
            {heading}
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-[#152B23]/80">
            {description}
          </p>
        </div>

        {/* Bottom Three Dark-Themed Certificates */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-5 lg:gap-8">
          {items.map((cert) => (
            <CertificateSheet key={cert.id} item={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BusCertificationsSection;