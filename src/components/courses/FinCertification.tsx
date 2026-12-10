"use client";

import { useState } from "react";
import {
  Award,
  CheckCircle2,
  FileCheck2,
  FolderKanban,
  ShieldCheck,
} from "lucide-react";

export interface FinCertificationItem {
  id: string;
  category: string;
  title: string;
  variant: "dark" | "mint" | "straw" | "cream";
  icon: "certificate" | "ledger" | "tax" | "capstone";
  /** Certificate image URL for each card (e.g. "/images/certificates/cert-1.png") */
  certificateImage?: string;
  certificateImageAlt?: string;
}

export interface FinCertificationProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  items?: FinCertificationItem[];
}

const DEFAULT_FIN_CERTIFICATIONS: FinCertificationItem[] = [
  {
    id: "completion-certificate",
    category: "COURSE CREDENTIAL",
    title: "Zeelead Completion Certificate",
    variant: "dark",
    icon: "certificate",
    certificateImage: "/images/certificates/fin-completion-certificate.png",
    certificateImageAlt: "Zeelead Finance School Completion Certificate preview",
  },
  {
    id: "practical-ledgers-record",
    category: "SKILL ASSESSMENT",
    title: "Practical Ledgers & Tax Record",
    variant: "mint",
    icon: "ledger",
    certificateImage: "/images/certificates/fin-ledger-certificate.png",
    certificateImageAlt: "Practical Ledgers & Tax Record certificate preview",
  },
  {
    id: "gst-tds-compliance",
    category: "TAX & STATUTORY MILESTONE",
    title: "GST & TDS Compliance Record",
    variant: "straw",
    icon: "tax",
    certificateImage: "/images/certificates/fin-gst-certificate.png",
    certificateImageAlt: "GST & TDS Compliance Record certificate preview",
  },
  {
    id: "financial-mis-capstone",
    category: "CAPSTONE PORTFOLIO",
    title: "Financial MIS & Reporting Capstone",
    variant: "cream",
    icon: "capstone",
    certificateImage: "/images/certificates/fin-capstone-certificate.png",
    certificateImageAlt: "Financial MIS & Reporting Capstone certificate preview",
  },
];

function renderCertIcon(icon: FinCertificationItem["icon"]) {
  switch (icon) {
    case "certificate":
      return <Award className="h-4 w-4" aria-hidden="true" />;
    case "ledger":
      return <ShieldCheck className="h-4 w-4" aria-hidden="true" />;
    case "tax":
      return <FileCheck2 className="h-4 w-4" aria-hidden="true" />;
    case "capstone":
      return <FolderKanban className="h-4 w-4" aria-hidden="true" />;
  }
}

function getCardStyles(variant: FinCertificationItem["variant"]) {
  switch (variant) {
    case "dark":
      return {
        card: "bg-[#152B23] text-[#F8F7E6] border-[#071A10]",
        iconBox: "bg-[#84CDA7] text-[#071A10]",
        category: "text-[#EDD2A2]",
      };
    case "mint":
      return {
        card: "bg-[#E6F7EE] text-[#152B23] border-[#84CDA7]",
        iconBox: "bg-[#0D5C2F] text-[#F8F7E6]",
        category: "text-[#0D5C2F]",
      };
    case "straw":
      return {
        card: "bg-[#FBF3E2] text-[#152B23] border-[#C8A065]/70",
        iconBox: "bg-[#152B23] text-[#F8F7E6]",
        category: "text-[#A54C2E]",
      };
    case "cream":
    default:
      return {
        card: "bg-[#FFFDF7] text-[#152B23] border-[#C8A065]/45",
        iconBox: "bg-[#EDD2A2] text-[#152B23]",
        category: "text-[#A54C2E]",
      };
  }
}

function CertificateCardVisual({
  title,
  category,
  imageSrc,
  imageAlt,
}: {
  title: string;
  category: string;
  imageSrc?: string;
  imageAlt?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(imageSrc && imageSrc.trim() && !imgFailed);

  return (
    <div className="mt-4 sm:mt-5 overflow-hidden rounded-xl border-2 border-[#C8A065] bg-gradient-to-br from-[#FFFDF7] via-[#F8F7E6] to-[#EDD2A2] shadow-md">
      {showPhoto && imageSrc ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FFFDF7]">
          <img
            src={imageSrc}
            alt={imageAlt ?? `${title} certificate`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
        <div aria-hidden="true" className="p-2.5 text-[#152B23]">
          <div className="rounded-lg border border-dashed border-[#C8A065] px-3 py-2.5 text-center">
            <p className="font-heading text-[10px] font-black uppercase tracking-[0.18em] text-[#152B23]">
              Certificate
            </p>
            <p className="mt-0.5 font-mono text-[7.5px] font-bold uppercase tracking-[0.14em] text-[#A54C2E] line-clamp-1">
              {category}
            </p>

            <div className="my-2 space-y-1">
              <div className="mx-auto h-0.5 w-24 rounded-full bg-[#152B23]/20" />
              <div className="mx-auto h-0.5 w-16 rounded-full bg-[#152B23]/15" />
            </div>

            <div className="mt-2 flex items-end justify-between text-[7.5px] font-mono font-bold text-[#152B23]/70">
              <div className="text-left">
                <span className="block border-t border-[#152B23]/30 pt-0.5">
                  Date
                </span>
              </div>

              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#C8A065] text-[#071A10] shadow-2xs">
                <Award className="h-3 w-3" />
              </span>

              <div className="text-right">
                <span className="block italic font-serif text-[9px] text-[#152B23]">
                  Zeelead
                </span>
                <span className="block border-t border-[#152B23]/30 pt-0.5">
                  Signature
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function FinCertification({
  eyebrow = "RECOGNITION & CREDENTIALS",
  heading = "Certifications You Earn",
  subheading = "Practical records and completion credentials earned across ledgers, taxation, and financial reporting.",
  items = DEFAULT_FIN_CERTIFICATIONS,
}: FinCertificationProps) {
  return (
    <section
      id="fin-certifications"
      data-navbar-theme="light"
      aria-labelledby="fin-certifications-heading"
      className="relative w-full overflow-hidden border-y border-[#C8A065]/35 bg-[#F8F7E6] px-4 py-16 text-[#152B23] sm:px-8 sm:py-20 lg:px-14 lg:py-24"
    >
      <div className="mx-auto max-w-7xl space-y-10 sm:space-y-12">
        {/* Top Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#84CDA7] bg-[#E6F7EE] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0D5C2F]">
            <CheckCircle2
              className="h-3.5 w-3.5 text-[#0D5C2F]"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </div>

          <h2
            id="fin-certifications-heading"
            className="font-heading text-3xl font-black tracking-tight text-[#152B23] sm:text-4xl lg:text-5xl leading-[1.08]"
          >
            {heading}
          </h2>

          <p className="text-sm sm:text-base text-[#152B23]/80 leading-relaxed max-w-2xl">
            {subheading}
          </p>
        </div>

        {/* Four Credential Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 4).map((item) => {
            const styles = getCardStyles(item.variant);

            return (
              <article
                key={item.id}
                className={`group flex flex-col justify-between rounded-3xl border p-5 sm:p-6 shadow-[0_14px_32px_rgba(21,43,35,0.08)] transition-transform duration-300 hover:-translate-y-1 ${styles.card}`}
              >
                <div>
                  {/* Icon & Subtitle on Same Line (subtitle hidden on small screens) */}
                  <div className="flex items-center gap-3">
                    <div
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-2xs ${styles.iconBox}`}
                    >
                      {renderCertIcon(item.icon)}
                    </div>

                    <p
                      className={`hidden sm:block font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] leading-snug ${styles.category}`}
                    >
                      {item.category}
                    </p>
                  </div>

                  {/* Card Name */}
                  <h3 className="mt-3.5 sm:mt-4 font-heading text-lg sm:text-xl font-extrabold leading-snug tracking-tight">
                    {item.title}
                  </h3>
                </div>

                {/* Certificate Image */}
                <CertificateCardVisual
                  title={item.title}
                  category={item.category}
                  imageSrc={item.certificateImage}
                  imageAlt={item.certificateImageAlt}
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FinCertification;