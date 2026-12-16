"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  FileText,
  GraduationCap,
  RotateCcw,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

export interface BusHeroCta {
  label: string;
  href: string;
}

export interface BusHeroSectionProps {
  eyebrow?: string;
  heading?: string;
  /** Part of `heading` shown in highlight color */
  highlight?: string;
  subheading?: string;
  primaryCta?: BusHeroCta;
  secondaryCta?: BusHeroCta;
  /** Brochure PDF path served from public/ */
  brochureUrl?: string;
  /** Downloaded file name */
  brochureFileName?: string;
  /** Course title sent with lead submission */
  courseTitle?: string;
  /** Form identifier sent to /api/leads */
  formId?: string;
  /** Labels on the three papers that fly out of the suitcase */
  highlights?: string[];
  /** Which side the suitcase sits on; the text flies out to the other side */
  suitcaseSide?: "left" | "right";
}

const SHEET_ICONS = [Target, TrendingUp, Users];

// Final resting spots of the three papers (case-local coordinates, px)
const SHEET_SPOTS = [
  { x: -98, y: -118, z: 8, rz: -11, ry: 8, ac: "#84CDA7" },
  { x: 0, y: -166, z: 36, rz: 2, ry: 0, ac: "#C8A065" },
  { x: 100, y: -114, z: 0, rz: 10, ry: -8, ac: "#EDD2A2" },
];

type CssVars = CSSProperties & Record<`--${string}`, string | number>;

function triggerBrochureDownload(url: string, fileName: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/** One side of a 3D box. `.bh-o` = outside, `.bh-i` = lining (seen from inside). */
function Face({
  cls,
  outer,
  vars,
  inside = true,
  children,
}: {
  cls: string;
  outer: string;
  vars?: CssVars;
  inside?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`bh-f ${cls}`} style={vars}>
      <i className={`bh-o ${outer}`}>{children}</i>
      {inside && <i className="bh-i" />}
    </div>
  );
}

export function BusHeroSection({
  eyebrow = "ZEELEAD MANAGEMENT SCHOOL • OFFLINE (MANJERI)",
  heading = "Build Sharp Management & Operations Skills.",
  highlight = "Management",
  subheading = "Hands-on training in business operations, office administration, team coordination, and MIS reporting—designed to prepare you for real organizational roles in Manjeri and beyond.",
  primaryCta = { label: "Enquire Now", href: "/contact" },
  secondaryCta = { label: "Get Syllabus", href: "#syllabus" },
  brochureUrl = "/management-brochure.pdf",
  brochureFileName = "management-brochure.pdf",
  courseTitle = "Certificate Course in Business Management",
  formId = "brochure-management",
  highlights = ["Strategy", "Operations", "Leadership"],
  suitcaseSide = "left",
}: BusHeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [ready, setReady] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [vars, setVars] = useState<CssVars>({
    "--s": 1,
    "--fx": "600px",
    "--fy": "-600px",
    "--ex": "-300px",
    "--ey": "0px",
  });

  // Syllabus popup modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Measures where the suitcase is and where the text sits, so the fly-in start
  // point and the "text pops out of the case" offsets are exact at any screen size.
  const measure = useCallback(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const anchor = anchorRef.current;
    const content = contentRef.current;
    if (!section || !stage || !anchor || !content) return false;

    const sr = section.getBoundingClientRect();
    const st = stage.getBoundingClientRect();
    const a = anchor.getBoundingClientRect();
    const c = content.getBoundingClientRect();

    const s = Math.min(1.12, Math.max(0.46, Math.min(st.width / 540, st.height / 480)));

    // suitcase enters from the top-right corner of the section
    const fx = (sr.right - a.left + 280) / s;
    const fy = -((a.top - sr.top) + 320) / s;

    // text starts at the case opening and flies to its own spot
    const ex = a.left - (c.left + c.width / 2);
    const ey = a.top - 40 * s - (c.top + c.height / 2);

    setVars({
      "--s": s,
      "--fx": `${Math.round(fx)}px`,
      "--fy": `${Math.round(fy)}px`,
      "--ex": `${Math.round(ex)}px`,
      "--ey": `${Math.round(ey)}px`,
    });
    return true;
  }, []);

  useEffect(() => {
    let innerRaf = 0;
    const raf = requestAnimationFrame(() => {
      if (measure()) {
        innerRaf = requestAnimationFrame(() => setReady(true));
      }
    });
    const ro = new ResizeObserver(() => measure());
    if (stageRef.current) ro.observe(stageRef.current);
    if (contentRef.current) ro.observe(contentRef.current);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(innerRaf);
      ro.disconnect();
    };
  }, [measure]);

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
      if (target?.closest('[data-bus-brochure-popup="true"]')) return;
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

  const replay = () => {
    if (modalOpen) return;
    setReady(false);
    requestAnimationFrame(() => {
      measure();
      requestAnimationFrame(() => setReady(true));
    });
  };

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
    setPhone("");
    setEmail("");
  };

  const handleBrochureSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formId,
          formName: `Brochure Download — ${courseTitle}`,
          name,
          phone,
          whatsapp: phone,
          email,
          subject: `Syllabus Brochure Download (${courseTitle})`,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        throw new Error(
          data?.error || "Could not process request. Please try again."
        );
      }

      setDownloaded(true);
      triggerBrochureDownload(brochureUrl, brochureFileName);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Could not process request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const parts =
    highlight && heading.includes(highlight) ? heading.split(highlight) : null;

  const stageFirst = suitcaseSide === "left";

  const modalNode =
    mounted && modalOpen
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bus-brochure-modal-title"
            data-bus-brochure-popup="true"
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
                    id="bus-brochure-modal-title"
                    className="font-heading text-xl font-extrabold text-[#152B23]"
                  >
                    Syllabus Download Started!
                  </h2>
                  <p className="text-xs leading-relaxed text-[#152B23]/80 sm:text-sm">
                    Thank you, <span className="font-bold">{name}</span>. Your{" "}
                    <span className="font-semibold text-[#0D5C2F]">{courseTitle}</span>{" "}
                    brochure is downloading now.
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
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBrochureSubmit} className="space-y-4">
                  <div className="space-y-1.5 pr-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#152B23] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#84CDA7]">
                      <FileText className="h-3 w-3 text-[#EDD2A2]" />
                      <span>Course Brochure</span>
                    </span>
                    <h2
                      id="bus-brochure-modal-title"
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
                      htmlFor="bus-brochure-name"
                      className="mb-1.5 block font-heading text-xs font-bold text-[#152B23]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="bus-brochure-name"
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
                      htmlFor="bus-brochure-phone"
                      className="mb-1.5 block font-heading text-xs font-bold text-[#152B23]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="bus-brochure-phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#C8A065]/45 bg-[#F8F7E6] px-4 py-2.5 text-sm text-[#152B23] placeholder:text-[#152B23]/45 focus:border-[#152B23] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="bus-brochure-email"
                      className="mb-1.5 block font-heading text-xs font-bold text-[#152B23]"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="bus-brochure-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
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
                      {submitting ? "Preparing Download..." : "Submit & Download Syllabus"}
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
      ref={sectionRef}
      id="bus-hero"
      data-navbar-theme="dark"
      data-ready={ready}
      aria-labelledby="bus-hero-heading"
      style={vars}
      className="bh-root relative isolate w-full overflow-hidden bg-[#071A10] text-[#F8F7E6]"
    >
      <style>{css}</style>

      <div className={modalOpen ? "pointer-events-none select-none" : ""}>
        {/* background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_70%_at_28%_58%,rgba(132,205,167,0.17),transparent_70%),radial-gradient(40%_50%_at_92%_8%,rgba(200,160,101,0.14),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-70 [background-image:radial-gradient(rgba(237,210,162,0.12)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        />

        {/* warm glow spreading when lid opens */}
        <div aria-hidden="true" className="bh-beam pointer-events-none" />

        <div className="mx-auto grid max-w-7xl items-center gap-4 px-4 pb-14 pt-24 sm:gap-6 sm:px-8 lg:min-h-[min(100svh,860px)] lg:grid-cols-2 lg:gap-8 lg:px-14 lg:pb-16 lg:pt-16">
          {/* ───────── 3D suitcase stage ───────── */}
          <div
            ref={stageRef}
            className={`bh-stage relative h-[320px] sm:h-[420px] lg:h-[620px] ${
              stageFirst ? "" : "lg:order-2"
            }`}
            aria-hidden="true"
          >
            <div className="bh-hide bh-shadow" />

            <div ref={anchorRef} className="bh-hide bh-anchor">
              <div className="bh-fly">
                <div className="bh-spin">
                  <div className="bh-case">
                    {/* bottom half */}
                    <div className="bh-base">
                      <Face
                        cls="bh-b-front"
                        outer="bh-lea bh-st bh-trimtop"
                        vars={{ "--lc": "#152B23", "--li": "#0B2A1D" }}
                      >
                        <span className="bh-latch" style={{ left: "17%" }} />
                        <span className="bh-latch" style={{ right: "17%" }} />
                      </Face>
                      <Face
                        cls="bh-b-back"
                        outer="bh-lea bh-trimtop"
                        vars={{ "--lc": "#0D1E17", "--li": "#0D5C2F" }}
                      />
                      <Face
                        cls="bh-b-right"
                        outer="bh-lea bh-st bh-trimtop"
                        vars={{ "--lc": "#11241C", "--li": "#0B2A1D" }}
                      />
                      <Face
                        cls="bh-b-left"
                        outer="bh-lea bh-st bh-trimtop"
                        vars={{ "--lc": "#183128", "--li": "#0B2A1D" }}
                      />
                      <Face
                        cls="bh-b-bottom"
                        outer="bh-lea"
                        vars={{ "--lc": "#071A10", "--li": "#0A261A" }}
                      />

                      <div className="bh-handle" />

                      {/* papers that fly out */}
                      {SHEET_SPOTS.map((p, i) => {
                        const Icon = SHEET_ICONS[i] ?? Target;
                        return (
                          <div
                            key={i}
                            className="bh-sheetpos"
                            style={
                              {
                                "--i": i,
                                "--x": `${p.x}px`,
                                "--y": `${p.y}px`,
                                "--z": `${p.z}px`,
                                "--rz": `${p.rz}deg`,
                                "--ry": `${p.ry}deg`,
                                "--ac": p.ac,
                              } as CssVars
                            }
                          >
                            <div className="bh-sheetfloat">
                              <div className="bh-sheetface">
                                <span className="bh-ico">
                                  <Icon size={13} strokeWidth={2.5} />
                                </span>
                                <b>{highlights[i] ?? ""}</b>
                                <i className="bh-l" style={{ width: "86%" }} />
                                <i className="bh-l" style={{ width: "64%" }} />
                                <i className="bh-l" style={{ width: "74%" }} />
                                <span className="bh-bars">
                                  <u style={{ height: "34%" }} />
                                  <u style={{ height: "58%" }} />
                                  <u style={{ height: "46%" }} />
                                  <u style={{ height: "82%" }} />
                                  <u style={{ height: "100%" }} />
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* lid (hinged at the back edge) */}
                    <div className="bh-hinge">
                      <div className="bh-lidbox">
                        <Face
                          cls="bh-l-front"
                          outer="bh-lea bh-st bh-trimbot"
                          vars={{ "--lc": "#152B23", "--li": "#0B2A1D" }}
                        >
                          <span className="bh-catch" style={{ left: "17%" }} />
                          <span className="bh-catch" style={{ right: "17%" }} />
                        </Face>
                        <Face
                          cls="bh-l-back"
                          outer="bh-lea bh-trimbot"
                          vars={{ "--lc": "#0D1E17", "--li": "#0D5C2F" }}
                        />
                        <Face
                          cls="bh-l-right"
                          outer="bh-lea bh-st bh-trimbot"
                          vars={{ "--lc": "#11241C", "--li": "#0B2A1D" }}
                        />
                        <Face
                          cls="bh-l-left"
                          outer="bh-lea bh-st bh-trimbot"
                          vars={{ "--lc": "#183128", "--li": "#0B2A1D" }}
                        />
                        <Face
                          cls="bh-l-top"
                          outer="bh-lea bh-st"
                          vars={{ "--lc": "#0D5C2F", "--li": "#0B2A1D" }}
                        >
                          <span className="bh-plate">
                            <GraduationCap size={20} strokeWidth={2.4} />
                          </span>
                        </Face>
                        {/* lining of the lid: the side you see once it opens */}
                        <Face
                          cls="bh-l-bottom"
                          outer="bh-lining bh-pocket"
                          vars={{ "--li": "#0B2A1D" }}
                          inside={false}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={replay}
              tabIndex={modalOpen ? -1 : undefined}
              aria-label="Replay the suitcase animation"
              className="absolute bottom-1 left-1 z-20 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C8A065]/35 bg-[#152B23]/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#EDD2A2] backdrop-blur transition-colors hover:bg-[#152B23] focus-visible:outline-2 focus-visible:outline-[#84CDA7]"
              style={{ pointerEvents: modalOpen ? "none" : "auto" }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Replay
            </button>
          </div>

          {/* ───────── text that comes out of the case ───────── */}
          <div
            ref={contentRef}
            className={`bh-hide relative z-10 max-w-xl space-y-5 py-2 sm:space-y-6 sm:py-4 ${
              stageFirst ? "" : "lg:order-1"
            }`}
          >
            <div className="bh-emerge" style={{ "--i": 0 } as CssVars}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#84CDA7]/35 bg-[#152B23] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#84CDA7]">
                <GraduationCap className="h-3.5 w-3.5 text-[#EDD2A2]" aria-hidden="true" />
                <span>{eyebrow}</span>
              </span>
            </div>

            <h1
              id="bus-hero-heading"
              className="bh-emerge font-heading text-3xl font-black leading-[1.06] tracking-tight text-[#F8F7E6] sm:text-5xl lg:text-6xl"
              style={{ "--i": 1 } as CssVars}
            >
              {parts ? (
                <>
                  {parts[0]}
                  <span className="text-[#EDD2A2]">{highlight}</span>
                  {parts.slice(1).join(highlight)}
                </>
              ) : (
                heading
              )}
            </h1>

            <p
              className="bh-emerge max-w-lg text-sm leading-relaxed text-[#F8F7E6]/80 sm:text-base lg:text-lg"
              style={{ "--i": 2 } as CssVars}
            >
              {subheading}
            </p>

            <div
              className="bh-emerge flex flex-wrap items-center gap-3 pt-1"
              style={{ "--i": 3 } as CssVars}
            >
              <Link
                href={primaryCta.href}
                tabIndex={modalOpen ? -1 : undefined}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#84CDA7] px-6 py-3 font-heading text-sm font-extrabold text-[#071A10] transition-colors hover:bg-[#EDD2A2]"
              >
                <span>{primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                data-syllabus-target={secondaryCta.href}
                tabIndex={modalOpen ? -1 : undefined}
                onClick={handleOpenModal}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C8A065]/60 bg-[#152B23]/70 px-6 py-3 font-heading text-sm font-extrabold text-[#F8F7E6] transition-colors hover:border-[#EDD2A2] hover:bg-[#152B23]"
              >
                <Download className="h-4 w-4 text-[#84CDA7]" aria-hidden="true" />
                <span>{secondaryCta.label}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {modalNode}
    </section>
  );
}

export default BusHeroSection;

const css = `
.bh-root {
  --w: 360px; --d: 236px; --hb: 74px; --hl: 50px;
  --gold: #C8A065;
}

/* hide everything until the first measurement is done (avoids a flash of the end state) */
.bh-root[data-ready="false"] .bh-hide { opacity: 0; }

/* warm light spread when the lid swings open */
.bh-beam {
  position: absolute;
  inset: 0;
  z-index: 0;
  opacity: 0;
  background: radial-gradient(
    ellipse 52% 48% at 42% 52%,
    rgba(237, 210, 162, 0.22),
    rgba(132, 205, 167, 0.1) 55%,
    transparent 78%
  );
}

/* ---------- 3D scene ---------- */
.bh-stage { perspective: 1300px; perspective-origin: 50% 30%; }
.bh-anchor {
  position: absolute; left: 50%; top: 66%; width: 0; height: 0;
  transform-style: preserve-3d; transform: scale(var(--s, 1));
}
.bh-fly, .bh-spin { position: absolute; left: 0; top: 0; width: 0; height: 0; transform-style: preserve-3d; }
.bh-case {
  position: absolute; left: calc(var(--w) / -2); top: calc(var(--hb) / -2);
  width: var(--w); height: var(--hb);
  transform-style: preserve-3d;
  transform: rotateX(-24deg) rotateY(26deg);
}
.bh-base { position: absolute; inset: 0; transform-style: preserve-3d; }

.bh-shadow {
  position: absolute; left: 50%; top: calc(66% + 78px * var(--s, 1));
  width: calc(450px * var(--s, 1)); height: calc(86px * var(--s, 1));
  transform: translate(-50%, -50%);
  background: radial-gradient(closest-side, rgba(0,0,0,.7), rgba(0,0,0,0));
  filter: blur(5px); pointer-events: none;
}

/* ---------- faces ---------- */
.bh-f { position: absolute; transform-style: preserve-3d; }
.bh-f > i {
  position: absolute; inset: 0; display: block; font-style: normal;
  backface-visibility: hidden; -webkit-backface-visibility: hidden;
  box-sizing: border-box;
}
.bh-i {
  transform: rotateY(180deg);
  background:
    repeating-linear-gradient(135deg, rgba(255,255,255,.05) 0 3px, transparent 3px 9px),
    var(--li, #0B2A1D);
  box-shadow: inset 0 0 22px rgba(0,0,0,.45);
}
.bh-lea {
  background:
    radial-gradient(120% 90% at 18% 0%, rgba(255,255,255,.14), transparent 60%),
    repeating-linear-gradient(45deg, rgba(0,0,0,.08) 0 2px, transparent 2px 4px),
    var(--lc, #152B23);
  box-shadow: inset 0 0 0 1px rgba(0,0,0,.35), inset 0 -12px 20px rgba(0,0,0,.25);
}
.bh-trimtop { border-top: 5px solid var(--gold); }
.bh-trimbot { border-bottom: 5px solid var(--gold); }
.bh-st::before {
  content: ""; position: absolute; inset: 9px; border-radius: 5px;
  border: 1.5px dashed rgba(237,210,162,.5); pointer-events: none;
}
.bh-lining {
  background:
    repeating-linear-gradient(135deg, rgba(255,255,255,.05) 0 3px, transparent 3px 9px),
    var(--li, #0B2A1D);
  box-shadow: inset 0 0 26px rgba(0,0,0,.5);
}
.bh-pocket::before {
  content: ""; position: absolute; left: 12%; right: 12%; top: 18%; bottom: 18%;
  border: 1.5px solid rgba(237,210,162,.35); border-radius: 6px;
  background: rgba(0,0,0,.14);
}

/* bottom half */
.bh-b-front, .bh-b-back { left: 0; top: 0; width: var(--w); height: var(--hb); }
.bh-b-front { transform: translateZ(calc(var(--d) / 2)); }
.bh-b-back { transform: rotateY(180deg) translateZ(calc(var(--d) / 2)); }
.bh-b-right, .bh-b-left { left: calc((var(--w) - var(--d)) / 2); top: 0; width: var(--d); height: var(--hb); }
.bh-b-right { transform: rotateY(90deg) translateZ(calc(var(--w) / 2)); }
.bh-b-left { transform: rotateY(-90deg) translateZ(calc(var(--w) / 2)); }
.bh-b-bottom { left: 0; top: calc((var(--hb) - var(--d)) / 2); width: var(--w); height: var(--d); transform: rotateX(-90deg) translateZ(calc(var(--hb) / 2)); }

/* lid */
.bh-hinge {
  position: absolute; left: 0; top: 0; width: var(--w); height: 0;
  transform-style: preserve-3d; transform-origin: 50% 0;
  transform: translateZ(calc(var(--d) / -2)) rotateX(112deg);
}
.bh-lidbox {
  position: absolute; left: 0; top: calc(var(--hl) * -1); width: var(--w); height: var(--hl);
  transform-style: preserve-3d; transform: translateZ(calc(var(--d) / 2));
}
.bh-l-front, .bh-l-back { left: 0; top: 0; width: var(--w); height: var(--hl); }
.bh-l-front { transform: translateZ(calc(var(--d) / 2)); }
.bh-l-back { transform: rotateY(180deg) translateZ(calc(var(--d) / 2)); }
.bh-l-right, .bh-l-left { left: calc((var(--w) - var(--d)) / 2); top: 0; width: var(--d); height: var(--hl); }
.bh-l-right { transform: rotateY(90deg) translateZ(calc(var(--w) / 2)); }
.bh-l-left { transform: rotateY(-90deg) translateZ(calc(var(--w) / 2)); }
.bh-l-top, .bh-l-bottom { left: 0; top: calc((var(--hl) - var(--d)) / 2); width: var(--w); height: var(--d); }
.bh-l-top { transform: rotateX(90deg) translateZ(calc(var(--hl) / 2)); }
.bh-l-bottom { transform: rotateX(-90deg) translateZ(calc(var(--hl) / 2)); }

/* hardware */
.bh-latch, .bh-catch {
  position: absolute; width: 36px; background: linear-gradient(145deg, #EDD2A2, #C8A065);
  box-shadow: 0 2px 3px rgba(0,0,0,.45), inset 0 0 0 1.5px rgba(255,255,255,.35);
}
.bh-latch { top: 6px; height: 32px; border-radius: 5px; }
.bh-latch::after { content: ""; position: absolute; left: 50%; top: 50%; width: 12px; height: 6px; transform: translate(-50%,-50%); border-radius: 3px; background: rgba(7,26,16,.75); }
.bh-catch { bottom: 8px; width: 26px; height: 14px; border-radius: 4px; }
.bh-plate {
  position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
  width: 70px; height: 44px; border-radius: 8px; display: grid; place-items: center;
  color: #071A10; background: linear-gradient(145deg, #EDD2A2, #C8A065);
  box-shadow: 0 2px 4px rgba(0,0,0,.4), inset 0 0 0 2px rgba(255,255,255,.35);
}
.bh-handle {
  position: absolute; left: calc(50% - 58px); top: -24px; width: 116px; height: 42px;
  border: 9px solid #071A10; border-bottom: 0; border-radius: 52px 52px 0 0;
  transform: translateZ(calc(var(--d) / 2 + 4px));
}
.bh-handle::before, .bh-handle::after {
  content: ""; position: absolute; bottom: -3px; width: 14px; height: 10px; border-radius: 3px;
  background: linear-gradient(145deg, #EDD2A2, #C8A065);
}
.bh-handle::before { left: -11px; } .bh-handle::after { right: -11px; }

/* ---------- papers ---------- */
.bh-sheetpos {
  position: absolute; left: calc(var(--w) / 2); top: calc(var(--hb) / 2); width: 0; height: 0;
  transform-style: preserve-3d;
  transform:
    translate3d(var(--x), var(--y), var(--z))
    rotateY(calc(-26deg + var(--ry))) rotateX(24deg) rotateZ(var(--rz));
}
.bh-sheetfloat { position: absolute; left: 0; top: 0; width: 0; height: 0; transform-style: preserve-3d; }
.bh-sheetface {
  position: absolute; left: -62px; top: -80px; width: 124px; height: 160px; box-sizing: border-box;
  display: flex; flex-direction: column; gap: 6px; padding: 16px 12px 12px; overflow: hidden;
  border-radius: 7px; background: #FFFDF7; color: #071A10;
  box-shadow: 0 12px 26px rgba(0,0,0,.5), inset 0 0 0 1px rgba(200,160,101,.55);
}
.bh-sheetface::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 7px; background: var(--ac); }
.bh-ico { width: 22px; height: 22px; border-radius: 6px; display: grid; place-items: center; background: var(--ac); color: #071A10; }
.bh-sheetface b { font-size: 12.5px; font-weight: 800; line-height: 1.1; letter-spacing: .01em; }
.bh-l { display: block; height: 4px; border-radius: 3px; background: rgba(7,26,16,.14); }
.bh-bars { margin-top: auto; display: flex; align-items: flex-end; gap: 5px; height: 40px; }
.bh-bars u { flex: 1; display: block; border-radius: 2px 2px 0 0; background: var(--ac); text-decoration: none; }

/* ---------- timeline ---------- */
.bh-root[data-ready="true"] .bh-fly    { animation: bh-fly 2.1s linear .25s both; }
.bh-root[data-ready="true"] .bh-spin   { animation: bh-spin 2.1s linear .25s both; }
.bh-root[data-ready="true"] .bh-shadow { animation: bh-shadow 2.1s linear .25s both; }
.bh-root[data-ready="true"] .bh-hinge  { animation: bh-lid 1.2s cubic-bezier(.25,.9,.35,1) 2.55s both; }
.bh-root[data-ready="true"] .bh-sheetpos   { animation: bh-rise 1.25s cubic-bezier(.2,1.15,.35,1) calc(3s + var(--i) * .14s) both; }
.bh-root[data-ready="true"] .bh-sheetfloat { animation: bh-float 5.5s ease-in-out calc(4.6s + var(--i) * .4s) infinite; }
.bh-root[data-ready="true"] .bh-emerge { animation: bh-emerge 1.2s cubic-bezier(.2,.95,.3,1.05) calc(3.3s + var(--i) * .13s) both; will-change: transform, opacity; }
.bh-root[data-ready="true"] .bh-beam   { animation: bh-beam 1.2s ease-out 2.65s both; }

@keyframes bh-beam {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes bh-fly {
  0%   { transform: translate3d(var(--fx), var(--fy), 420px); animation-timing-function: cubic-bezier(.25,.65,.3,1); }
  66%  { transform: translate3d(0,0,0);   animation-timing-function: cubic-bezier(.2,.6,.4,1); }
  77%  { transform: translate3d(0,-38px,0); animation-timing-function: cubic-bezier(.5,0,.8,.4); }
  88%  { transform: translate3d(0,0,0);   animation-timing-function: cubic-bezier(.2,.6,.4,1); }
  94%  { transform: translate3d(0,-9px,0); animation-timing-function: cubic-bezier(.5,0,.8,.4); }
  100% { transform: translate3d(0,0,0); }
}
@keyframes bh-spin {
  0%   { transform: rotateY(-540deg) rotateX(70deg) rotateZ(-50deg); animation-timing-function: cubic-bezier(.2,.7,.3,1); }
  66%  { transform: rotateY(0) rotateX(0) rotateZ(0); }
  100% { transform: rotateY(0) rotateX(0) rotateZ(0); }
}
@keyframes bh-shadow {
  0%   { opacity: 0;  transform: translate(-50%,-50%) scale(.2); }
  66%  { opacity: .65; transform: translate(-50%,-50%) scale(1); }
  77%  { opacity: .35; transform: translate(-50%,-50%) scale(.8); }
  88%  { opacity: .65; transform: translate(-50%,-50%) scale(1); }
  94%  { opacity: .5;  transform: translate(-50%,-50%) scale(.93); }
  100% { opacity: .65; transform: translate(-50%,-50%) scale(1); }
}
@keyframes bh-lid {
  0%   { transform: translateZ(calc(var(--d) / -2)) rotateX(0deg); }
  65%  { transform: translateZ(calc(var(--d) / -2)) rotateX(124deg); }
  100% { transform: translateZ(calc(var(--d) / -2)) rotateX(112deg); }
}
@keyframes bh-rise {
  from {
    opacity: 0;
    transform:
      translate3d(calc(var(--x) * .25), 16px, calc(var(--z) - 30px))
      rotateY(calc(-26deg + var(--ry))) rotateX(24deg) rotateZ(0deg) scale(.5);
  }
  35% { opacity: 1; }
}
@keyframes bh-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}
@keyframes bh-emerge {
  from { opacity: 0; filter: blur(8px); transform: translate(var(--ex), var(--ey)) scale(.12) rotate(-6deg); }
  50% { opacity: 1; }
  to { filter: blur(0); }
}

@media (prefers-reduced-motion: reduce) {
  .bh-root *, .bh-root *::before, .bh-root *::after { animation: none !important; }
}
`;