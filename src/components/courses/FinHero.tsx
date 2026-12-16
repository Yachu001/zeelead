"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  CheckCircle2,
  Download,
  FileText,
  Landmark,
  PhoneCall,
  Sparkles,
  X,
} from "lucide-react";

export interface FinHeroProps {
  badge?: string;
  denomination?: string;
  serialCode?: string;
  headline?: string;
  highlight?: string;
  subcopy?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  brochureUrl?: string;
  brochureFileName?: string;
  courseTitle?: string;
  formId?: string;
}

/* -------------------------------------------------------------------------- */
/*  Animation constants                                                        */
/* -------------------------------------------------------------------------- */

/** Number of accordion panels the note is folded into. */
const PANELS = 4;
/** Fold angle (a hair under 180° so the layers never z-fight). */
const FOLD_ANGLE = 172;
/** Seconds each panel takes to swing open. */
const UNFOLD_DURATION = 1.05;
/** Gap between one panel starting to open and the next. */
const UNFOLD_STEP = 0.42;
/** Delay before the first panel starts moving. */
const UNFOLD_BASE = 0.25;
/** Total time until the last panel lies flat. */
const TOTAL_TIME = UNFOLD_BASE + UNFOLD_STEP * (PANELS - 2) + UNFOLD_DURATION;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const NO_MOTION = { duration: 0 };

/* -------------------------------------------------------------------------- */
/*  Validation & download helpers                                             */
/* -------------------------------------------------------------------------- */

function normalizeTenDigitMobile(raw: string): string | null {
  const digitsOnly = raw.replace(/\D/g, "");
  let tenDigit = digitsOnly;

  if (digitsOnly.length === 12 && digitsOnly.startsWith("91")) {
    tenDigit = digitsOnly.slice(2);
  } else if (digitsOnly.length === 11 && digitsOnly.startsWith("0")) {
    tenDigit = digitsOnly.slice(1);
  }

  // Real 10-digit mobile number (6-9 start for Indian mobile numbers, not all identical digits)
  if (!/^[6-9]\d{9}$/.test(tenDigit)) {
    return null;
  }
  if (/^(\d)\1{9}$/.test(tenDigit)) {
    return null;
  }

  return tenDigit;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

async function startBrochureDownload(
  url: string,
  fileName = "finance-brochure.pdf"
) {
  const encodedUrl = encodeURI(url);
  const res = await fetch(encodedUrl, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(
      `Brochure file (${url}) is not available on the site yet (status ${res.status}).`
    );
  }

  const blob = await res.blob();
  const blobUrl = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => window.URL.revokeObjectURL(blobUrl), 1500);
}

/* -------------------------------------------------------------------------- */
/*  Dark currency note artwork (rendered once per panel, offset to line up)    */
/* -------------------------------------------------------------------------- */

function NoteFrontArt({ value }: { value: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border-[2.5px] sm:border-[3px] border-[#C8A065]/65 bg-gradient-to-br from-[#071A10] via-[#152B23] to-[#0D5C2F]">
      {/* Guilloche rosettes */}
      <div
        className="absolute left-[14%] top-1/2 aspect-square h-[130%] -translate-y-1/2 rounded-full opacity-[0.16]"
        style={{
          backgroundImage:
            "repeating-radial-gradient(circle, #84CDA7 0 1px, transparent 1px 8px)",
        }}
      />
      <div
        className="absolute left-[86%] top-1/2 aspect-square h-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.16]"
        style={{
          backgroundImage:
            "repeating-radial-gradient(circle, #EDD2A2 0 1px, transparent 1px 8px)",
        }}
      />

      {/* Fine dot grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(#84CDA7 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Centre watermark rings */}
      <div className="absolute left-1/2 top-1/2 aspect-square h-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#C8A065]/25" />
      <div className="absolute left-1/2 top-1/2 aspect-square h-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#84CDA7]/20" />

      {/* Security thread */}
      <div
        className="absolute inset-y-0 left-[72%] w-2"
        style={{
          backgroundImage:
            "repeating-linear-gradient(180deg, rgba(237,210,162,0.42) 0 10px, transparent 10px 16px)",
        }}
      />

      {/* Micro-print band */}
      <div className="absolute inset-x-0 bottom-7 sm:bottom-11 whitespace-nowrap text-center font-mono text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.5em] text-[#EDD2A2]/25">
        {"★ PRACTICAL FINANCE ★ ZEELEAD ★ LEDGER ★ ".repeat(10)}
      </div>

      {/* Large corner numerals */}
      <span className="absolute bottom-3.5 left-5 font-mono text-lg font-black text-[#EDD2A2]/30 sm:bottom-6 sm:left-10 sm:text-4xl">
        {value}
      </span>
      <span className="absolute bottom-3.5 right-5 font-mono text-lg font-black text-[#EDD2A2]/30 sm:bottom-6 sm:right-10 sm:text-4xl">
        {value}
      </span>

      {/* Engraved inner border */}
      <div className="absolute inset-2.5 rounded-[1.15rem] border border-dashed border-[#C8A065]/45 sm:inset-4 sm:rounded-[1.5rem] sm:border-2" />
    </div>
  );
}

function NoteBackArt() {
  return (
    <div className="relative h-full w-full border-y-[2.5px] sm:border-y-[3px] border-[#C8A065]/60 bg-gradient-to-br from-[#071A10] via-[#152B23] to-[#071A10]">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: "radial-gradient(#EDD2A2 1px, transparent 1px)",
          backgroundSize: "10px 10px",
        }}
      />
      <div className="absolute left-1/2 top-1/2 aspect-square h-3/5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#84CDA7]/30" />
      <div className="absolute inset-2.5 sm:inset-3 border border-dashed border-[#C8A065]/40" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  One folding panel — nested so every hinge inherits its parent's rotation   */
/* -------------------------------------------------------------------------- */

interface FoldPanelProps {
  index: number;
  reduced: boolean;
  value: string;
}

function FoldPanel({ index, reduced, value }: FoldPanelProps) {
  const isRoot = index === 0;
  const isLast = index === PANELS - 1;
  // Alternate the hinge direction so the paper zig-zags like an accordion.
  const direction = index % 2 === 1 ? 1 : -1;

  const transition = reduced
    ? NO_MOTION
    : {
        duration: UNFOLD_DURATION,
        delay: UNFOLD_BASE + UNFOLD_STEP * (index - 1),
        ease: EASE,
      };

  const hingeVariants: Variants = {
    closed: { rotateY: isRoot ? 0 : direction * FOLD_ANGLE },
    open: { rotateY: 0, transition },
  };

  const shadeVariants: Variants = {
    closed: { opacity: 0.6 },
    open: {
      opacity: 0,
      transition: reduced ? NO_MOTION : { ...transition, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={hingeVariants}
      className={`absolute inset-y-0 ${isRoot ? "left-0" : "left-full"}`}
      style={{
        width: isRoot ? `${100 / PANELS}%` : "100%",
        originX: 0,
        originY: 0.5,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Front face: a slice of the full-width printed artwork */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden"
        style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
      >
        <div
          className="absolute inset-y-0"
          style={{ width: `${PANELS * 100}%`, left: `-${index * 100}%` }}
        >
          <NoteFrontArt value={value} />
        </div>

        {/* Crease highlight along the hinge */}
        {!isRoot && (
          <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/35 via-[#EDD2A2]/10 to-transparent" />
        )}

        {/* Depth shading that lifts as the panel flattens */}
        {!isRoot && (
          <motion.div
            variants={shadeVariants}
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 to-black/15"
          />
        )}
      </div>

      {/* Back face: shown while the panel is folded over */}
      {!isRoot && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 overflow-hidden ${
            isLast ? "rounded-r-[1.5rem] sm:rounded-r-[2rem]" : ""
          }`}
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <NoteBackArt />
        </div>
      )}

      {/* Next panel hinges off this panel's right edge */}
      {!isLast && <FoldPanel index={index + 1} reduced={reduced} value={value} />}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                       */
/* -------------------------------------------------------------------------- */

export function FinHero({
  badge = "ZEELEAD FINANCE SCHOOL • PRACTICAL TRACK",
  denomination = "₹500 • FIN",
  serialCode = "ZLD 2026 FIN 01",
  headline = "Master Practical",
  highlight = "Finance & Accounting",
  subcopy = "Build real-world confidence in accounting workflows, GST & taxation basics, financial statements, and business numbers through hands-on practice.",
  primaryCtaLabel = "Enquire Now",
  primaryCtaHref = "/contact",
  secondaryCtaLabel = "Get Syllabus",
  secondaryCtaHref = "#fin-syllabus",
  brochureUrl = "/ finance-brochure.pdf",
  brochureFileName = "finance-brochure.pdf",
  courseTitle = "Practical Finance & Accounting",
  formId = "brochure-finance",
}: FinHeroProps) {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  // Syllabus popup modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReduced(prefersReduced);
    // Wait one frame so the folded state is painted before opening.
    const frame = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Lock background scroll & interaction when popup modal is open
  useEffect(() => {
    if (!modalOpen) return;

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const blockBackgroundEvent = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-fin-syllabus-popup="true"]')) return;
      e.preventDefault();
      e.stopPropagation();
    };

    window.addEventListener("wheel", blockBackgroundEvent, {
      capture: true,
      passive: false,
    });
    window.addEventListener("touchmove", blockBackgroundEvent, {
      capture: true,
      passive: false,
    });

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.removeEventListener("wheel", blockBackgroundEvent, {
        capture: true,
      } as EventListenerOptions);
      window.removeEventListener("touchmove", blockBackgroundEvent, {
        capture: true,
      } as EventListenerOptions);
    };
  }, [modalOpen]);

  const handleOpenModal = () => {
    setErrorMsg(null);
    setDownloaded(false);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setDownloaded(false);
    setErrorMsg(null);
    setName("");
    setMobile("");
    setEmail("");
  };

  const handleSyllabusSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const validMobile = normalizeTenDigitMobile(mobile);
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!validMobile) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formId,
          formName: `Brochure Download — ${courseTitle}`,
          name: trimmedName,
          phone: validMobile,
          whatsapp: validMobile,
          email: trimmedEmail,
          subject: `Syllabus Brochure Download (${courseTitle})`,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        throw new Error(
          data?.error || "Could not submit details. Please try again."
        );
      }

      await startBrochureDownload(brochureUrl, brochureFileName);
      setDownloaded(true);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Could not submit details. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const noteValue = denomination.split("•")[0].trim() || "₹500";

  // The whole note drifts from a centred, tilted, folded strip to full width.
  const stageVariants: Variants = {
    closed: { x: "37.5%", rotateX: 10, rotateY: -18, scale: 0.92 },
    open: {
      x: "0%",
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      transition: reduced ? NO_MOTION : { duration: TOTAL_TIME, ease: EASE },
    },
  };

  // Printed text is revealed panel-by-panel, following the flat frontier.
  const contentVariants: Variants = {
    closed: { clipPath: "inset(0 100% 0 0)" },
    open: reduced
      ? { clipPath: "inset(0 0% 0 0)", transition: NO_MOTION }
      : {
          clipPath: [
            "inset(0 100% 0 0)",
            "inset(0 75% 0 0)",
            "inset(0 50% 0 0)",
            "inset(0 25% 0 0)",
            "inset(0 0% 0 0)",
          ],
          transition: {
            duration: TOTAL_TIME,
            times: [0, 0.33, 0.58, 0.79, 1],
            ease: "easeInOut",
          },
        },
  };

  return (
    <section
      id="fin-hero"
      data-navbar-theme="light"
      aria-labelledby="fin-hero-heading"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden border-b border-[#C8A065]/35 bg-[#F8F7E6] px-3.5 pb-14 pt-24 text-[#F8F7E6] sm:px-8 sm:pb-16 lg:px-14"
    >
      <div className={modalOpen ? "pointer-events-none select-none" : ""}>
        {/* Subtle Light-Theme Brand Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/4 h-80 w-80 rounded-full bg-[#84CDA7]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-1/5 h-96 w-96 rounded-full bg-[#EDD2A2]/45 blur-3xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl">
          {/* Shadow layer (kept separate: filters flatten 3D) */}
          <div
            className="w-full"
            style={{ filter: "drop-shadow(0 24px 38px rgba(21,43,35,0.26))" }}
          >
            {/* Perspective camera */}
            <div style={{ perspective: 1800, perspectiveOrigin: "50% 35%" }}>
              {/* 3D stage */}
              <motion.div
                initial="closed"
                animate={ready ? "open" : "closed"}
                variants={stageVariants}
                className="relative w-full"
                style={{ transformStyle: "preserve-3d", originX: 0.5, originY: 0.5 }}
              >
                {/* Folding dark currency note (decorative) */}
                <FoldPanel index={0} reduced={reduced} value={noteValue} />

                {/* Printed content inside the dark currency note */}
                <motion.div
                  variants={contentVariants}
                  className="relative px-4 py-6 sm:p-10 lg:p-14"
                  style={{ z: 1 }}
                >
                  {/* Denomination + serial stamps */}
                  <div
                    aria-hidden="true"
                    className="mb-5 hidden items-center justify-between font-mono text-xs font-extrabold tracking-[0.22em] text-[#EDD2A2]/90 md:flex"
                  >
                    <span>{denomination}</span>
                    <span className="inline-flex items-center gap-1.5 uppercase">
                      <Landmark className="h-3.5 w-3.5 text-[#84CDA7]" />
                      <span>Reserve Ledger Note</span>
                    </span>
                    <span>{serialCode}</span>
                  </div>

                  <div className="mx-auto max-w-4xl space-y-3 py-1 text-center sm:space-y-6 sm:py-2">
                    <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#C8A065]/45 bg-[#071A10]/90 px-3 py-1 text-[9.5px] font-extrabold uppercase tracking-[0.11em] text-[#EDD2A2] shadow-sm sm:gap-2 sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[0.14em]">
                      <Sparkles
                        className="h-3 w-3 shrink-0 text-[#84CDA7] sm:h-3.5 sm:w-3.5"
                        aria-hidden="true"
                      />
                      <span className="truncate">{badge}</span>
                    </div>

                    <h1
                      id="fin-hero-heading"
                      className="font-heading text-xl min-[380px]:text-2xl font-black leading-[1.12] tracking-tight text-[#F8F7E6] sm:text-5xl sm:leading-[1.06] lg:text-6xl"
                    >
                      <span className="block sm:inline">{headline} </span>
                      <span className="mt-1.5 inline-block whitespace-nowrap rounded-lg bg-[#84CDA7] px-2.5 py-0.5 text-[18px] min-[380px]:text-[21px] text-[#071A10] sm:mt-0 sm:rounded-xl sm:px-4 sm:py-1 sm:text-5xl lg:text-6xl">
                        {highlight}
                      </span>
                    </h1>

                    <p className="mx-auto max-w-2xl text-xs font-medium leading-relaxed text-[#F8F7E6]/85 sm:text-base lg:text-lg">
                      {subcopy}
                    </p>

                    {/* Big Screen Buttons (Inside Currency Note) */}
                    <div className="hidden items-center justify-center gap-4 pt-2 sm:flex sm:flex-row">
                      <Link
                        href={primaryCtaHref}
                        tabIndex={modalOpen ? -1 : undefined}
                        className="inline-flex w-auto items-center justify-center gap-2 rounded-full bg-[#84CDA7] px-7 py-3.5 font-heading text-base font-extrabold text-[#071A10] shadow-[0_10px_24px_rgba(0,0,0,0.32)] transition-all hover:-translate-y-0.5 hover:bg-[#EDD2A2]"
                      >
                        <PhoneCall className="h-4 w-4" aria-hidden="true" />
                        <span>{primaryCtaLabel}</span>
                      </Link>

                      <button
                        type="button"
                        data-syllabus-target={secondaryCtaHref}
                        tabIndex={modalOpen ? -1 : undefined}
                        onClick={handleOpenModal}
                        className="inline-flex w-auto cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#C8A065]/65 bg-[#FFFDF7] px-7 py-3.5 font-heading text-base font-extrabold text-[#152B23] transition-all hover:-translate-y-0.5 hover:bg-[#F8F7E6]"
                      >
                        <Download
                          className="h-4 w-4 text-[#0D5C2F]"
                          aria-hidden="true"
                        />
                        <span>{secondaryCtaLabel}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Small Screen Buttons (Outside Below the Currency Note, Side by Side) */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduced
                ? NO_MOTION
                : { duration: 0.55, delay: TOTAL_TIME * 0.65, ease: EASE }
            }
            className="mt-5 grid grid-cols-2 gap-2.5 sm:hidden"
          >
            <Link
              href={primaryCtaHref}
              tabIndex={modalOpen ? -1 : undefined}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#152B23] px-4 py-3 font-heading text-xs font-extrabold text-[#F8F7E6] shadow-[0_8px_20px_rgba(21,43,35,0.22)] transition-colors hover:bg-[#0D5C2F] whitespace-nowrap"
            >
              <PhoneCall className="h-3.5 w-3.5 shrink-0 text-[#84CDA7]" aria-hidden="true" />
              <span>{primaryCtaLabel}</span>
            </Link>

            <button
              type="button"
              data-syllabus-target={secondaryCtaHref}
              tabIndex={modalOpen ? -1 : undefined}
              onClick={handleOpenModal}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-[#152B23]/25 bg-[#FFFDF7] px-4 py-3 font-heading text-xs font-extrabold text-[#152B23] shadow-sm transition-colors hover:bg-[#EDD2A2]/40 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 shrink-0 text-[#0D5C2F]" aria-hidden="true" />
              <span>{secondaryCtaLabel}</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Syllabus Lead Form Popup & Download Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="fin-syllabus-modal-title"
          data-fin-syllabus-popup="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071A10]/80 p-4 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-[#C8A065]/45 bg-[#FFFDF7] p-6 text-[#152B23] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="Close syllabus popup"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C8A065]/40 bg-[#F8F7E6] text-[#152B23] transition-colors hover:bg-[#152B23] hover:text-[#F8F7E6]"
            >
              <X className="h-4 w-4" />
            </button>

            {downloaded ? (
              <div className="space-y-4 py-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#84CDA7] text-[#071A10]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h2
                  id="fin-syllabus-modal-title"
                  className="font-heading text-xl font-extrabold text-[#152B23]"
                >
                  Syllabus Download Started
                </h2>
                <p className="text-xs leading-relaxed text-[#152B23]/80 sm:text-sm">
                  Thank you, <span className="font-bold">{name}</span>. Your{" "}
                  <span className="font-semibold text-[#0D5C2F]">{courseTitle}</span>{" "}
                  brochure is downloading now.
                </p>
                <div className="flex flex-col items-center justify-center gap-2.5 pt-1 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => startBrochureDownload(brochureUrl, brochureFileName)}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#152B23] px-5 py-2.5 font-heading text-xs font-extrabold text-[#F8F7E6] transition-colors hover:bg-[#0D5C2F]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#84CDA7]" />
                    <span>Download Again</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#C8A065]/45 bg-[#F8F7E6] px-5 py-2.5 font-heading text-xs font-bold text-[#152B23] transition-colors hover:bg-[#EDD2A2]/35"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSyllabusSubmit} noValidate className="space-y-4">
                <div className="space-y-1.5 pr-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#152B23] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#84CDA7]">
                    <FileText className="h-3 w-3 text-[#EDD2A2]" />
                    <span>Syllabus Brochure</span>
                  </span>
                  <h2
                    id="fin-syllabus-modal-title"
                    className="font-heading text-xl font-extrabold leading-snug text-[#152B23] sm:text-2xl"
                  >
                    Get Syllabus
                  </h2>
                  <p className="text-xs font-semibold text-[#A54C2E]">
                    {courseTitle}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="fin-syllabus-name"
                    className="mb-1.5 block font-heading text-xs font-bold text-[#152B23]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fin-syllabus-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-[#C8A065]/45 bg-[#F8F7E6] px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45 focus:border-[#152B23] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="fin-syllabus-mobile"
                    className="mb-1.5 block font-heading text-xs font-bold text-[#152B23]"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="fin-syllabus-mobile"
                    type="tel"
                    inputMode="numeric"
                    required
                    placeholder="10-digit mobile number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full rounded-xl border border-[#C8A065]/45 bg-[#F8F7E6] px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45 focus:border-[#152B23] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="fin-syllabus-email"
                    className="mb-1.5 block font-heading text-xs font-bold text-[#152B23]"
                  >
                    Email *
                  </label>
                  <input
                    id="fin-syllabus-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#C8A065]/45 bg-[#F8F7E6] px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45 focus:border-[#152B23] focus:bg-white focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-semibold text-[#A54C2E]">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#152B23] px-6 py-3 font-heading text-xs font-extrabold text-[#F8F7E6] shadow-md transition-colors hover:bg-[#0D5C2F] disabled:opacity-60 sm:text-sm"
                >
                  <Download className="h-4 w-4 text-[#84CDA7]" />
                  <span>
                    {submitting
                      ? "Preparing Download..."
                      : "Submit & Download Syllabus"}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default FinHero;