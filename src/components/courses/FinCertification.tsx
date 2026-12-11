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
      return <Award className="h-5 w-5" aria-hidden="true" />;
    case "ledger":
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
    case "tax":
      return <FileCheck2 className="h-5 w-5" aria-hidden="true" />;
    case "capstone":
      return <FolderKanban className="h-5 w-5" aria-hidden="true" />;
  }
}

/** Light "paper" cards. Each variant keeps its own accent so the four still read as a set. */
function getCardStyles(variant: FinCertificationItem["variant"]) {
  switch (variant) {
    case "dark":
      return {
        card: "bg-[#F8F7E6] border-[#84CDA7]",
        stripe: "bg-[#0D5C2F]",
        iconBox: "bg-[#0D5C2F] text-[#84CDA7]",
        category: "text-[#0D5C2F]",
        glow: "hover:shadow-[0_24px_50px_-12px_rgba(132,205,167,0.45)]",
      };
    case "mint":
      return {
        card: "bg-[#E7F5EC] border-[#84CDA7]",
        stripe: "bg-[#84CDA7]",
        iconBox: "bg-[#84CDA7] text-[#071A10]",
        category: "text-[#0D5C2F]",
        glow: "hover:shadow-[0_24px_50px_-12px_rgba(132,205,167,0.45)]",
      };
    case "straw":
      return {
        card: "bg-[#FBF1DC] border-[#EDD2A2]",
        stripe: "bg-[#EDD2A2]",
        iconBox: "bg-[#EDD2A2] text-[#071A10]",
        category: "text-[#8A6A2B]",
        glow: "hover:shadow-[0_24px_50px_-12px_rgba(237,210,162,0.45)]",
      };
    case "cream":
    default:
      return {
        card: "bg-[#FFFDF5] border-[#C8A065]",
        stripe: "bg-[#C8A065]",
        iconBox: "bg-[#C8A065] text-[#071A10]",
        category: "text-[#8A6A2B]",
        glow: "hover:shadow-[0_24px_50px_-12px_rgba(200,160,101,0.5)]",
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
    // Certificate "frame": white paper, gold double border, soft shadow
    <div className="mt-5 rounded-xl border-[3px] border-double border-[#C8A065] bg-white p-1.5 shadow-[0_8px_20px_-8px_rgba(7,26,16,0.35)] sm:mt-6">
      {showPhoto && imageSrc ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-[#F8F7E6]">
          <img
            src={imageSrc}
            alt={imageAlt ?? `${title} certificate`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-[16/10] w-full flex-col justify-between rounded-md bg-[#FFFDF5] px-3 py-2.5 text-[#071A10]"
        >
          <div className="text-center">
            <p className="font-heading text-[11px] font-black uppercase tracking-[0.2em]">
              Certificate
            </p>
            <p className="mt-0.5 line-clamp-1 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[#8A6A2B]">
              {category}
            </p>
            <div className="mx-auto mt-2 h-px w-20 bg-[#C8A065]/60" />
            <div className="mx-auto mt-1 h-px w-12 bg-[#C8A065]/40" />
          </div>

          <div className="flex items-end justify-between font-mono text-[8px] font-bold text-[#071A10]/60">
            <span className="block w-14 border-t border-[#071A10]/30 pt-0.5">Date</span>

            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#C8A065] text-[#071A10] ring-2 ring-[#C8A065]/30">
              <Award className="h-3.5 w-3.5" />
            </span>

            <span className="block w-16 text-right">
              <span className="block font-serif text-[10px] italic text-[#0D5C2F]">Zeelead</span>
              <span className="block border-t border-[#071A10]/30 pt-0.5">Signature</span>
            </span>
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
      data-navbar-theme="dark"
      aria-labelledby="fin-certifications-heading"
      className="relative w-full overflow-hidden border-y border-[#C8A065]/25 bg-[#071A10] px-4 py-16 text-[#F8F7E6] sm:px-8 sm:py-20 lg:px-14 lg:py-24"
    >
      {/* soft spotlight behind the cards so the light cards glow against the dark section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-[radial-gradient(ellipse_at_50%_100%,rgba(132,205,167,0.18),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-7xl space-y-10 sm:space-y-12">
        {/* Top Header */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#84CDA7]/35 bg-[#152B23] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#84CDA7]">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#84CDA7]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>

          <h2
            id="fin-certifications-heading"
            className="font-heading text-3xl font-black leading-[1.08] tracking-tight text-[#F8F7E6] sm:text-4xl lg:text-5xl"
          >
            {heading}
          </h2>

          <p className="max-w-2xl text-sm leading-relaxed text-[#F8F7E6]/80 sm:text-base">
            {subheading}
          </p>
        </div>

        {/* Four Credential Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 4).map((item, idx) => {
            const styles = getCardStyles(item.variant);

            return (
              <article
                key={item.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 p-5 pt-7 text-[#071A10] shadow-[0_14px_32px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-1.5 sm:p-6 sm:pt-8 ${styles.card} ${styles.glow}`}
              >
                {/* accent stripe */}
                <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-2 ${styles.stripe}`} />

                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-sm ${styles.iconBox}`}
                    >
                      {renderCertIcon(item.icon)}
                    </div>

                    {/* serial number, like a numbered certificate */}
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs font-extrabold tracking-widest text-[#071A10]/35"
                    >
                      No. {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p
                    className={`mt-4 font-mono text-[10px] font-extrabold uppercase leading-snug tracking-[0.16em] ${styles.category}`}
                  >
                    {item.category}
                  </p>

                  <h3 className="mt-1.5 font-heading text-lg font-extrabold leading-snug tracking-tight text-[#071A10] sm:text-xl">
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