"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { FormEvent, PointerEvent, ReactNode } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, Download, FileText, X } from "lucide-react";

export interface TechHeroSectionProps {
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  enquireLabel?: string;
  enquireHref?: string;
  onEnquire?: () => void;
  syllabusLabel?: string;
  syllabusHref?: string;
  onSyllabus?: () => void;
  courseTitle?: string;
  formId?: string;
  formName?: string;
  brochureUrl?: string;
  brochureFileName?: string;
  className?: string;
}

const SLICES = 20; // layers that build the phone's thickness

const CSS = `
.thx{
  --px:80%;            /* phone centre, x (of hero) */
  --py:50%;            /* phone centre, y (of hero) */
  --s:1;               /* phone scale */
  --ry:115deg;         /* phone rotation: >90deg turns the back toward the left */
  --reach:min(1650px,148vw);
  /* torch (flash LED) position, measured from the phone centre */
  --tx:calc(var(--px) - 26px * var(--s));
  --ty:calc(var(--py) - 213px * var(--s));
  --tilt-x:0deg; --tilt-y:0deg;

  /* darkness mask: opaque (dark) outside the cone and outside the reach */
  --cone:conic-gradient(from 0deg at var(--tx) var(--ty),
          #000 0deg,#000 202deg,transparent 231deg,transparent 269deg,#000 298deg,#000 360deg);
  --fall:radial-gradient(circle var(--reach) at var(--tx) var(--ty),
          transparent 0,transparent 62%,#000 100%);
  /* glow mask: opaque inside the cone */
  --beamcone:conic-gradient(from 0deg at var(--tx) var(--ty),
          transparent 0,transparent 208deg,#000 250deg,transparent 292deg,transparent 360deg);

  position:relative; isolation:isolate; overflow:hidden;
  min-height:max(100vh,700px);
  background:radial-gradient(circle at 78% 48%, #0D5C2F 0%, #152B23 38%, #071A10 85%);
  color:#F8F7E6;
  font-family:var(--font-inter),Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
}
.thx *{box-sizing:border-box}

.thx-ambient{position:absolute;inset:0;z-index:0;pointer-events:none;
  background:radial-gradient(48% 58% at var(--px) var(--py),rgba(132,205,167,.2),rgba(13,92,47,.13) 48%,transparent 78%)}
.thx-grid{position:absolute;inset:0;z-index:1;pointer-events:none;
  background-image:radial-gradient(rgba(248,247,230,.15) 1px,transparent 1.3px);
  background-size:28px 28px}

/* ---------- content (left) ---------- */
.thx-content{position:relative;z-index:2;max-width:1320px;min-height:inherit;margin:0 auto;
  padding:0 clamp(20px,6vw,88px);display:flex;align-items:center}
.thx-copy{max-width:min(40rem,54%);animation:thx-content-lit 5s ease-in-out infinite}
.thx-eyebrow{display:inline-flex;align-items:center;gap:.6rem;margin:0 0 1.4rem;
  font-family:var(--font-jakarta),Inter,sans-serif;
  font-size:.8rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#84CDA7}
.thx-eyebrow::before{content:"";width:28px;height:1.5px;background:#EDD2A2}
.thx-title{margin:0;font-family:var(--font-jakarta),Inter,sans-serif;
  font-size:clamp(2.4rem,5vw,4.4rem);line-height:1.04;font-weight:800;letter-spacing:-.03em;color:#F8F7E6}
.thx-accent{color:#EDD2A2}
.thx-desc{margin:1.5rem 0 0;max-width:34rem;font-size:clamp(1rem,1.25vw,1.15rem);line-height:1.65;color:rgba(248,247,230,.85)}
.thx-actions{display:flex;flex-wrap:wrap;gap:14px;margin-top:2.2rem}
.thx-btn{display:inline-flex;align-items:center;gap:.6rem;padding:.9rem 1.5rem;border-radius:999px;
  font-family:var(--font-jakarta),Inter,sans-serif;
  font:700 .95rem/1 var(--font-jakarta),Inter,sans-serif;text-decoration:none;cursor:pointer;
  transition:transform .2s,background .2s,border-color .2s,color .2s}
.thx-btn:focus-visible{outline:2px solid #84CDA7;outline-offset:3px}
.thx-btn svg{width:18px;height:18px;flex:none}
.thx-btn-primary{background:#84CDA7;color:#071A10;box-shadow:0 10px 30px -10px rgba(132,205,167,.6)}
.thx-btn-primary:hover{background:#EDD2A2;color:#071A10;transform:translateY(-2px)}
.thx-btn-ghost{color:#F8F7E6;border:1px solid rgba(200,160,101,.62);background:rgba(7,26,16,.6)}
.thx-btn-ghost:hover{border-color:#84CDA7;color:#84CDA7;transform:translateY(-2px)}

/* ---------- darkness + 5s repeating light (~10% softer highlight peak) ---------- */
.thx-dark{position:absolute;inset:0;z-index:3;pointer-events:none;background:rgba(7,26,16,.92);
  -webkit-mask-image:var(--cone),var(--fall);mask-image:var(--cone),var(--fall)}
.thx-beam{position:absolute;inset:0;z-index:6;pointer-events:none;mix-blend-mode:screen;
  background:radial-gradient(circle var(--reach) at var(--tx) var(--ty),
    rgba(248,247,230,.38),rgba(237,210,162,.21) 38%,rgba(132,205,167,.11) 62%,transparent 80%);
  -webkit-mask-image:var(--beamcone);mask-image:var(--beamcone);
  animation:thx-torch-blink 5s ease-in-out infinite}
.thx-flare{position:absolute;z-index:6;left:var(--tx);top:var(--ty);width:400px;height:400px;
  margin:-200px 0 0 -200px;pointer-events:none;mix-blend-mode:screen;transform:scale(var(--s));
  background:radial-gradient(circle,rgba(255,253,247,.92) 0,rgba(248,247,230,.76) 10%,
    rgba(237,210,162,.4) 26%,rgba(132,205,167,.16) 48%,transparent 70%);
  animation:thx-flare-blink 5s ease-in-out infinite}

/* ---------- 3D phone (right) ---------- */
.thx-stage{position:absolute;z-index:5;left:var(--px);top:var(--py);width:0;height:0;
  perspective:1600px;transform:scale(var(--s));transform-origin:0 0;pointer-events:none}
.thx-tilt{position:absolute;left:-120px;top:-250px;width:240px;height:500px;transform-style:preserve-3d;
  transform:rotateX(var(--tilt-x)) rotateY(calc(var(--ry) + var(--tilt-y)));
  transition:transform .35s cubic-bezier(.2,.7,.2,1)}
.thx-sway{position:absolute;inset:0;transform-style:preserve-3d;animation:thx-sway 9s ease-in-out infinite alternate}
.thx-slice{position:absolute;inset:0;border-radius:40px;
  background:linear-gradient(180deg,#C8A065 0%,#264A3B 22%,#152B23 50%,#264A3B 78%,#C8A065 100%)}
.thx-back{position:absolute;inset:0;border-radius:40px;backface-visibility:hidden;
  transform:translateZ(-12px) rotateY(180deg);
  background:linear-gradient(160deg,#152B23 0%,#0D5C2F 48%,#071A10 100%);
  box-shadow:inset 0 0 0 1.5px rgba(200,160,101,.25)}
.thx-cam{position:absolute;left:16px;top:16px;width:100px;height:100px;border-radius:28px;
  background:linear-gradient(145deg,#1E3D2F,#071A10);
  box-shadow:inset 0 0 0 1.5px rgba(132,205,167,.25),0 6px 14px rgba(0,0,0,.55)}
.thx-lens{position:absolute;width:38px;height:38px;border-radius:50%;
  background:radial-gradient(circle at 35% 30%,#84CDA7 0,#0D5C2F 38%,#071A10 72%);
  box-shadow:0 0 0 3px #152B23,0 0 0 4px rgba(237,210,162,.2)}
.thx-flash{position:absolute;left:60px;top:14px;width:14px;height:14px;border-radius:50%;background:#F8F7E6;
  animation:thx-led-blink 5s ease-in-out infinite}
.thx-btnside{position:absolute;left:0;width:10px;margin-left:-5px;border-radius:3px;
  transform:rotateY(-90deg) translateZ(1.5px);
  background:linear-gradient(180deg,#EDD2A2,#C8A065)}

/* ---------- repeating 5s blink & highlight loop (~10% lower peak) ---------- */
@keyframes thx-torch-blink{
  0%, 100% {
    opacity: .6;
    filter: brightness(.86);
  }
  12% {
    opacity: .92;
    filter: brightness(1.24);
  }
  20% {
    opacity: .68;
    filter: brightness(.92);
  }
  30% {
    opacity: .94;
    filter: brightness(1.3);
  }
  58% {
    opacity: .8;
    filter: brightness(1.04);
  }
}
@keyframes thx-flare-blink{
  0%, 100% {
    opacity: .64;
    filter: brightness(.88);
  }
  12% {
    opacity: .92;
    filter: brightness(1.3);
  }
  20% {
    opacity: .7;
    filter: brightness(.94);
  }
  30% {
    opacity: .95;
    filter: brightness(1.36);
  }
  58% {
    opacity: .82;
    filter: brightness(1.06);
  }
}
@keyframes thx-led-blink{
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 6px 3px #F8F7E6, 0 0 16px 7px rgba(237,210,162,.78), 0 0 32px 12px rgba(132,205,167,.4);
  }
  12%, 30% {
    transform: scale(1.22);
    box-shadow: 0 0 9px 4px #FFFDF7, 0 0 24px 12px rgba(237,210,162,.92), 0 0 48px 20px rgba(132,205,167,.68);
  }
  20% {
    transform: scale(1.04);
    box-shadow: 0 0 6px 3px #F8F7E6, 0 0 18px 8px rgba(237,210,162,.82), 0 0 36px 14px rgba(132,205,167,.48);
  }
}
@keyframes thx-content-lit{
  0%, 100% {
    filter: brightness(.95);
  }
  12%, 30% {
    filter: brightness(1.08) drop-shadow(0 0 20px rgba(237,210,162,.13));
  }
}
@keyframes thx-sway{from{transform:rotateY(-2.5deg)}to{transform:rotateY(2.5deg)}}
@media (prefers-reduced-motion:reduce){
  .thx-copy,.thx-beam,.thx-flare,.thx-flash,.thx-sway{animation:none}
  .thx-tilt{transition:none}
}

/* ---------- responsive ---------- */
@media (max-width:1100px){.thx{--px:82%;--s:.8}}
@media (max-width:767px){
  .thx-stage{display:none}
  .thx{
    --px:78%;--py:200px;--s:.5;--reach:1300px;
    min-height:0;
    /* phone sits above the text, so the beam points down-left */
    --cone:conic-gradient(from 0deg at var(--tx) var(--ty),
            #000 0deg,#000 135deg,transparent 165deg,transparent 240deg,#000 270deg,#000 360deg);
    --beamcone:conic-gradient(from 0deg at var(--tx) var(--ty),
            transparent 0,transparent 140deg,#000 200deg,transparent 262deg,transparent 360deg);
  }
  .thx-content{align-items:flex-end;padding-top:370px;padding-bottom:64px}
  .thx-copy{max-width:100%}
}
`;

function startBrochureDownload(url: string, fileName?: string) {
  const link = document.createElement("a");
  link.href = url;
  if (fileName) {
    link.download = fileName;
  } else {
    link.setAttribute("download", "");
  }
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function TechHeroSection({
  eyebrow = "Zeelead Institute of Advanced Learning • Full Offline",
  title = (
    <>
      Build a career in <span className="thx-accent">mobile &amp; laptop tech</span>.
    </>
  ),
  description = "Hands-on offline training in diagnostics, chip-level repair, schematic reading, and device servicing at our campus lab.",
  enquireLabel = "Enquire Now",
  enquireHref = "#tech-contact-section",
  onEnquire,
  syllabusLabel = "Syllabus",
  syllabusHref = "#syllabus",
  onSyllabus,
  courseTitle = "Mobile & Laptop Service Technician",
  formId = "brochure-tech",
  formName = "Brochure Download — Tech Course",
  brochureUrl = "/tech-brochure.pdf",
  brochureFileName = "tech-brochure.pdf",
  className = "",
}: TechHeroSectionProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [leadData, setLeadData] = useState({
    name: "",
    phone: "",
    email: "",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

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
      if (target?.closest('[data-brochure-popup="true"]')) return;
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

  // Phone follows the pointer a little.
  const onMove = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      if (modalOpen) return;
      const el = rootRef.current;
      if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--tilt-y", `${(nx * 12).toFixed(2)}deg`);
      el.style.setProperty("--tilt-x", `${(-ny * 8).toFixed(2)}deg`);
    },
    [modalOpen]
  );

  const onLeave = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  }, []);

  const handleSyllabusClick = () => {
    onSyllabus?.();
    setErrorMsg(null);
    setDownloaded(false);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setDownloaded(false);
    setErrorMsg(null);
    setLeadData({ name: "", phone: "", email: "" });
  };

  const handleModalSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formId,
          formName,
          name: leadData.name,
          phone: leadData.phone,
          whatsapp: leadData.phone,
          email: leadData.email,
          subject: `Syllabus Brochure Download (${courseTitle})`,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        throw new Error(
          data?.error || "Could not submit details. Please try again."
        );
      }

      setDownloaded(true);
      startBrochureDownload(brochureUrl, brochureFileName);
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

  const modalNode =
    mounted && modalOpen
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="tech-brochure-modal-title"
            data-brochure-popup="true"
            className="fixed inset-0 z-[9999] flex min-h-dvh w-screen items-center justify-center overflow-y-auto bg-[#071A10]/80 p-4 backdrop-blur-sm"
            onClick={handleCloseModal}
          >
            <div
              className="relative my-auto w-full max-w-md rounded-3xl border border-[#C8A065]/45 bg-[#FFFDF7] p-6 text-[#152B23] shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close syllabus download popup"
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
                    id="tech-brochure-modal-title"
                    className="font-heading text-xl font-extrabold text-[#152B23]"
                  >
                    Brochure Download Started
                  </h2>
                  <p className="text-xs leading-relaxed text-[#152B23]/80 sm:text-sm">
                    Thank you, <span className="font-bold">{leadData.name}</span>.
                    Your brochure for{" "}
                    <span className="font-semibold text-[#0D5C2F]">{courseTitle}</span>{" "}
                    is downloading now.
                  </p>
                  <div className="flex flex-col items-center justify-center gap-2.5 pt-1 sm:flex-row">
                    <a
                      href={brochureUrl}
                      download={brochureFileName}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#152B23] px-5 py-2.5 font-heading text-xs font-extrabold text-[#F8F7E6] transition-colors hover:bg-[#0D5C2F]"
                    >
                      <Download className="h-3.5 w-3.5 text-[#84CDA7]" />
                      <span>Download Again</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#C8A065]/45 bg-[#F8F7E6] px-5 py-2.5 font-heading text-xs font-bold text-[#152B23] transition-colors hover:bg-[#EDD2A2]/35"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleModalSubmit} className="space-y-4">
                  <div className="space-y-1.5 pr-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#152B23] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#84CDA7]">
                      <FileText className="h-3 w-3 text-[#EDD2A2]" />
                      <span>Syllabus Brochure</span>
                    </span>
                    <h2
                      id="tech-brochure-modal-title"
                      className="font-heading text-xl font-extrabold text-[#152B23] sm:text-2xl"
                    >
                      Get the Brochure
                    </h2>
                    <p className="text-xs font-semibold text-[#A54C2E]">
                      {courseTitle}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="tech-brochure-name"
                      className="mb-1.5 block font-heading text-xs font-bold text-[#152B23]"
                    >
                      Name *
                    </label>
                    <input
                      id="tech-brochure-name"
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={leadData.name}
                      onChange={(e) =>
                        setLeadData({ ...leadData, name: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#C8A065]/45 bg-[#F8F7E6] px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45 focus:border-[#152B23] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="tech-brochure-phone"
                      className="mb-1.5 block font-heading text-xs font-bold text-[#152B23]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="tech-brochure-phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={leadData.phone}
                      onChange={(e) =>
                        setLeadData({ ...leadData, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#C8A065]/45 bg-[#F8F7E6] px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45 focus:border-[#152B23] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="tech-brochure-email"
                      className="mb-1.5 block font-heading text-xs font-bold text-[#152B23]"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="tech-brochure-email"
                      type="email"
                      placeholder="you@example.com"
                      value={leadData.email}
                      onChange={(e) =>
                        setLeadData({ ...leadData, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#C8A065]/45 bg-[#F8F7E6] px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45 focus:border-[#152B23] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-semibold text-[#A54C2E]">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#152B23] px-6 py-3 font-heading text-xs font-extrabold text-[#F8F7E6] shadow-md transition-colors hover:bg-[#0D5C2F] disabled:opacity-60 sm:text-sm"
                  >
                    <Download className="h-4 w-4 text-[#84CDA7]" />
                    <span>
                      {submitting ? "Submitting..." : "Submit & Download Brochure"}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <section
      ref={rootRef}
      data-navbar-theme="dark"
      className={`thx ${className}`.trim()}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div className="thx-ambient" aria-hidden="true" />
      <div className="thx-grid" aria-hidden="true" />

      {/* Left: content (lives in the dark, revealed by the torch) */}
      <div className="thx-content">
        <div className="thx-copy">
          {eyebrow && <p className="thx-eyebrow">{eyebrow}</p>}
          <h1 className="thx-title">{title}</h1>
          <p className="thx-desc">{description}</p>
          <div className="thx-actions">
            <a className="thx-btn thx-btn-primary" href={enquireHref} onClick={onEnquire}>
              {enquireLabel}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <button
              type="button"
              data-syllabus-href={syllabusHref}
              className="thx-btn thx-btn-ghost"
              onClick={handleSyllabusClick}
            >
              {syllabusLabel}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 4v12M7 11l5 5 5-5M5 20h14" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Darkness with a cone cut out where the torch shines */}
      <div className="thx-dark" aria-hidden="true" />

      {/* Right: phone, edge toward the viewer, back toward the left */}
      <div className="thx-stage" aria-hidden="true">
        <div className="thx-tilt">
          <div className="thx-sway">
            {Array.from({ length: SLICES }, (_, i) => (
              <div
                key={i}
                className="thx-slice"
                style={{ transform: `translateZ(${(-12 + (i * 24) / (SLICES - 1)).toFixed(2)}px)` }}
              />
            ))}
            {/* volume/side buttons on the visible edge */}
            <div className="thx-btnside" style={{ top: 120, height: 46 }} />
            <div className="thx-btnside" style={{ top: 176, height: 46 }} />
            <div className="thx-btnside" style={{ top: 78, height: 22 }} />
            <div className="thx-back">
              <div className="thx-cam">
                <i className="thx-lens" style={{ left: 10, top: 10 }} />
                <i className="thx-lens" style={{ left: 10, top: 52 }} />
                <i className="thx-flash" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Light drawn on top of everything */}
      <div className="thx-beam" aria-hidden="true" />
      <div className="thx-flare" aria-hidden="true" />

      {modalNode}
    </section>
  );
}