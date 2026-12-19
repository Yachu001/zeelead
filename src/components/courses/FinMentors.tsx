"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import type { ResolvedTeamMember } from "@/lib/teamMembers";

export interface FinMentorsProps {
  title?: string;
  subtitle?: string;
  logoSrc?: string;
  address?: string;
  pincode?: string;
  cmsMentors?: ResolvedTeamMember[];
}

const SHADOW_BACKDROPS = [
  {
    bg: "linear-gradient(165deg, #152b23 0%, #0d5c2f 55%, #071a10 100%)",
    fg: "#84cda7",
    ghost: "rgba(248, 247, 230, 0.14)",
  },
  {
    bg: "linear-gradient(165deg, #0d5c2f 0%, #152b23 60%, #071a10 100%)",
    fg: "#edd2a2",
    ghost: "rgba(132, 205, 167, 0.16)",
  },
  {
    bg: "linear-gradient(165deg, #1b3b2f 0%, #152b23 55%, #071a10 100%)",
    fg: "#f8f7e6",
    ghost: "rgba(237, 210, 162, 0.14)",
  },
  {
    bg: "linear-gradient(165deg, #071a10 0%, #152b23 55%, #0d5c2f 100%)",
    fg: "#84cda7",
    ghost: "rgba(200, 160, 101, 0.16)",
  },
];

function ShadowProfilePortrait({ name, index }: { name: string; index: number }) {
  const tone = SHADOW_BACKDROPS[index % SHADOW_BACKDROPS.length];
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      aria-hidden="true"
      className="fm-photo fm-shadow-profile"
      style={{
        background: tone.bg,
        width: "92%",
        height: "92%",
        borderRadius: "20px",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          position: "absolute",
          top: "26%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "4.5rem",
          fontWeight: 900,
          lineHeight: 1,
          color: tone.ghost,
          userSelect: "none",
        }}
      >
        {initials || "ZM"}
      </span>
      <svg
        viewBox="0 0 100 100"
        style={{
          width: "82%",
          height: "82%",
          color: tone.fg,
          filter: "drop-shadow(0 -6px 16px rgba(0, 0, 0, 0.45))",
        }}
      >
        <circle cx="50" cy="34" r="16" fill="currentColor" opacity="0.88" />
        <path
          d="M10 100 C10 70 30 60 50 60 C70 60 90 70 90 100 Z"
          fill="currentColor"
          opacity="0.88"
        />
      </svg>
    </div>
  );
}

const CSS = `
.fm {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background-color: #f8f7e6;
  background-image: linear-gradient(180deg, #f8f7e6 0%, #f5f3e8 50%, #f8f7e6 100%);
  color: #152b23;
  padding: 88px 20px;
  font-family: "Montserrat", "Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}

.fm *,
.fm *::before,
.fm *::after {
  box-sizing: border-box;
}

.fm-grid {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: radial-gradient(rgba(21, 43, 35, 0.11) 1px, transparent 1.25px);
  background-size: 26px 26px;
  mask-image: radial-gradient(ellipse 82% 76% at 50% 50%, #000 38%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 82% 76% at 50% 50%, #000 38%, transparent 100%);
}

.fm-glow {
  position: absolute;
  left: 50%;
  top: 58%;
  width: min(1040px, 95vw);
  height: 460px;
  transform: translate(-50%, -50%);
  z-index: 0;
  pointer-events: none;
  background: radial-gradient(
    ellipse at center,
    rgba(132, 205, 167, 0.24) 0%,
    rgba(237, 210, 162, 0.22) 48%,
    transparent 74%
  );
  filter: blur(44px);
}

.fm-inner {
  position: relative;
  z-index: 1;
  max-width: 1360px;
  margin: 0 auto;
}

.fm-header {
  max-width: 680px;
  margin: 0 auto 56px;
  text-align: center;
}

.fm-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 14px;
  padding: 6px 14px;
  border-radius: 999px;
  background: #fffdf7;
  border: 1px solid rgba(200, 160, 101, 0.5);
  color: #a54c2e;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  box-shadow: 0 4px 12px rgba(21, 43, 35, 0.06);
}

.fm-eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #0d5c2f;
  box-shadow: 0 0 8px rgba(13, 92, 47, 0.45);
}

.fm-title {
  margin: 0;
  font-size: clamp(2.1rem, 4.2vw, 3.35rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: #152b23;
}

.fm-subtitle {
  margin: 14px auto 0;
  max-width: 520px;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.6;
  color: rgba(21, 43, 35, 0.78);
}

.fm-cards {
  display: grid;
  grid-template-columns: minmax(0, 320px);
  justify-content: center;
  gap: 28px;
}

@media (min-width: 680px) {
  .fm-cards {
    grid-template-columns: repeat(2, minmax(0, 320px));
    gap: 28px;
  }
}

@media (min-width: 1100px) {
  .fm-cards {
    grid-template-columns: repeat(4, minmax(0, 300px));
    gap: 24px;
  }
}

@media (min-width: 1280px) {
  .fm-cards {
    grid-template-columns: repeat(4, minmax(0, 320px));
    gap: 26px;
  }
}

.fm-reveal {
  width: 100%;
  max-width: 320px;
  margin: 0 auto;
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--fm-delay, 0ms);
}

.fm-reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.fm-card {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4.2;
  perspective: 1200px;
  outline: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.fm-card:focus-visible {
  outline: 2px solid #0d5c2f;
  outline-offset: 5px;
  border-radius: 30px;
}

.fm-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.7s ease;
}

.fm-face {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: 28px;
  overflow: hidden;
  border: 1.5px solid rgba(200, 160, 101, 0.42);
  background-color: #152b23;
  background-image:
    radial-gradient(rgba(132, 205, 167, 0.08) 0.75px, transparent 0.75px),
    linear-gradient(165deg, rgba(13, 92, 47, 0.38) 0%, rgba(7, 26, 16, 0.94) 100%);
  background-size: 8px 8px, 100% 100%;
  box-shadow:
    0 24px 48px rgba(21, 43, 35, 0.24),
    0 10px 20px rgba(21, 43, 35, 0.14),
    0 0 0 1px rgba(200, 160, 101, 0.28),
    inset 0 1px 0 rgba(248, 247, 230, 0.18);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transition: box-shadow 0.35s ease, border-color 0.35s ease, opacity 0.45s ease;
}

@media (max-width: 767.98px) {
  .fm-card.is-flipped {
    transform: translateY(-6px);
  }

  .fm-card.is-flipped .fm-card-inner {
    transform: rotateY(180deg);
  }

  .fm-card.is-flipped .fm-face {
    border-color: rgba(13, 92, 47, 0.75);
    box-shadow:
      0 30px 58px rgba(21, 43, 35, 0.32),
      0 14px 26px rgba(13, 92, 47, 0.22),
      0 0 0 2px rgba(132, 205, 167, 0.48),
      inset 0 1px 0 rgba(248, 247, 230, 0.25);
  }
}

@media (min-width: 768px) and (hover: hover) {
  .fm-card:hover {
    transform: translateY(-6px);
  }

  .fm-card:hover .fm-card-inner {
    transform: rotateY(180deg);
  }

  .fm-card:hover .fm-face {
    border-color: rgba(13, 92, 47, 0.75);
    box-shadow:
      0 30px 58px rgba(21, 43, 35, 0.32),
      0 14px 26px rgba(13, 92, 47, 0.22),
      0 0 0 2px rgba(132, 205, 167, 0.48),
      inset 0 1px 0 rgba(248, 247, 230, 0.25);
  }

  .fm-card:hover .fm-photo {
    transform: scale(1.025);
  }
}

.fm-face-front {
  transform: rotateY(0deg);
  z-index: 2;
}

.fm-face-back {
  transform: rotateY(180deg);
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 16px 22px 20px;
  color: #f8f7e6;
}

.fm-top-bar {
  position: relative;
  z-index: 4;
  padding: 12px 16px 0;
}

.fm-slot-wrap {
  display: flex;
  justify-content: center;
  margin-bottom: 6px;
}

.fm-slot {
  width: 66px;
  height: 12px;
  border-radius: 999px;
  background-color: #f8f7e6;
  border: 1.5px solid rgba(200, 160, 101, 0.65);
  box-shadow:
    inset 0 2px 4px rgba(21, 43, 35, 0.22),
    0 1px 0 rgba(248, 247, 230, 0.14);
}

.fm-logo-row {
  display: flex;
  justify-content: flex-end;
}

.fm-brand-front {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  max-width: 140px;
}

.fm-logo-img-front {
  height: 20px;
  width: auto;
  max-width: 124px;
  object-fit: contain;
  filter: brightness(0) invert(1) sepia(12%) saturate(260%) hue-rotate(15deg) brightness(98%);
}

.fm-wordmark {
  font-size: 15px;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1;
  color: #f8f7e6;
  text-transform: lowercase;
}

.fm-photo-wrap {
  position: absolute;
  left: 1%;
  right: 1%;
  top: 2%;
  bottom: 15%;
  z-index: 2;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  pointer-events: none;
}

.fm-photo {
  width: 94%;
  height: 96%;
  max-width: 95%;
  max-height: 96%;
  object-fit: contain;
  object-position: top center;
  filter: drop-shadow(0 -4px 14px rgba(0, 0, 0, 0.45));
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.fm-bottom-panel {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 21%;
  z-index: 3;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 6px 18px 10px;
}

.fm-panel-shape {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.fm-identity {
  position: relative;
  z-index: 2;
  max-width: 94%;
}

.fm-name {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #f8f7e6;
}

.fm-role {
  margin: 3px 0 0;
  font-size: 9.5px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #84cda7;
}

.fm-back-top {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
}

.fm-back-slot {
  align-self: center;
  margin-bottom: 12px;
}

.fm-logo-img-back {
  height: 28px;
  width: auto;
  max-width: 176px;
  object-fit: contain;
  margin: 0 auto;
  filter: brightness(0) invert(1) sepia(12%) saturate(260%) hue-rotate(15deg) brightness(98%);
}

.fm-wordmark-back {
  font-size: 20px;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1;
  color: #f8f7e6;
  text-transform: lowercase;
}

.fm-address {
  margin: 10px 0 0;
  max-width: 240px;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.45;
  color: rgba(248, 247, 230, 0.74);
  text-align: center;
}

.fm-back-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: auto 0;
  padding: 8px 0;
}

.fm-label {
  display: block;
  margin-bottom: 4px;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #edd2a2;
}

.fm-exp-value {
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: #84cda7;
}

.fm-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.fm-tag {
  display: inline-block;
  padding: 4px 9px;
  border-radius: 999px;
  border: 1px solid rgba(132, 205, 167, 0.45);
  background: rgba(13, 92, 47, 0.48);
  color: #f8f7e6;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.2;
}

.fm-back-footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fm-back-name {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #f8f7e6;
}

.fm-accent-bar {
  width: 100%;
  height: 3px;
  border-radius: 999px;
  background: linear-gradient(90deg, #84cda7 0%, #edd2a2 100%);
}
`;

export function FinMentors({
  title = "Meet Our Mentors",
  subtitle = "Practical finance and accounting mentors guiding your offline training.",
  logoSrc = "/images/logo.png",
  address = "JSS Building, CH Baypass, Junction, Manjeri, Malappuram",
  pincode = "",
  cmsMentors = [],
}: FinMentorsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeMobileIndex, setActiveMobileIndex] = useState<number | null>(null);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setLogoFailed(false);
  }, [logoSrc]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767.98px)");
    const updateScreen = () => {
      const small = mediaQuery.matches;
      setIsSmallScreen(small);
      if (!small) {
        setActiveMobileIndex(null);
      }
    };

    updateScreen();
    mediaQuery.addEventListener("change", updateScreen);
    return () => mediaQuery.removeEventListener("change", updateScreen);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const items = cmsMentors.slice(0, 4);
  if (items.length === 0) return null;

  const handleCardClick = (index: number) => {
    if (!isSmallScreen) return;
    setActiveMobileIndex((prev) => (prev === index ? null : index));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>, index: number) => {
    if (!isSmallScreen) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleCardClick(index);
    }
  };

  const fullAddress = pincode.trim()
    ? `${address.trim()}, ${pincode.trim()}`
    : address.trim();

  const renderBrandMark = (variant: "front" | "back") => {
    const useImage = Boolean(logoSrc && logoSrc.trim() && !logoFailed);
    if (variant === "front") {
      return (
        <div className="fm-brand-front">
          {useImage ? (
            <img
              src={logoSrc}
              alt="Zeelead logo"
              loading="lazy"
              onError={() => setLogoFailed(true)}
              className="fm-logo-img-front"
            />
          ) : (
            <span className="fm-wordmark">zeelead</span>
          )}
        </div>
      );
    }

    return (
      <div className="fm-back-top">
        {useImage ? (
          <img
            src={logoSrc}
            alt="Zeelead logo"
            loading="lazy"
            onError={() => setLogoFailed(true)}
            className="fm-logo-img-back"
          />
        ) : (
          <span className="fm-wordmark-back">zeelead</span>
        )}
        <p className="fm-address">{fullAddress}</p>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="fin-mentors"
      data-navbar-theme="light"
      aria-labelledby="fm-heading"
      className="fm"
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div className="fm-grid" aria-hidden="true" />
      <div className="fm-glow" aria-hidden="true" />

      <div className="fm-inner">
        <header className="fm-header">
          <p className="fm-eyebrow">
            <span className="fm-eyebrow-dot" aria-hidden="true" />
            <span>Finance School Mentors</span>
          </p>
          <h2 id="fm-heading" className="fm-title">
            {title}
          </h2>
          <p className="fm-subtitle">{subtitle}</p>
        </header>

        <div className="fm-cards">
          {items.map((mentor, index) => {
            const isFlipped = isSmallScreen && activeMobileIndex === index;
            const delayMs = index * 110;
            const roleLabel = mentor.title || mentor.department || "Finance Mentor";
            const experienceLabel = mentor.experience || "Campus Faculty";
            const expertiseTags =
              mentor.expertise.length > 0
                ? mentor.expertise.slice(0, 3)
                : [mentor.department || "Finance"];
            const showImage =
              Boolean(mentor.imageUrl) && !failedImages[mentor.id];

            return (
              <div
                key={mentor.id}
                style={{ "--fm-delay": `${delayMs}ms` } as CSSProperties}
                className={`fm-reveal ${visible ? "is-visible" : ""}`}
              >
                <div
                  role={isSmallScreen ? "button" : undefined}
                  tabIndex={isSmallScreen ? 0 : undefined}
                  aria-pressed={isSmallScreen ? isFlipped : undefined}
                  aria-label={`Mentor ${mentor.name}, ${roleLabel}. Press to see experience and expertise`}
                  onClick={() => handleCardClick(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`fm-card ${isFlipped ? "is-flipped" : ""}`}
                >
                  <div className="fm-card-inner">
                    <div className="fm-face fm-face-front">
                      <div className="fm-top-bar">
                        <div className="fm-slot-wrap">
                          <div className="fm-slot" aria-hidden="true" />
                        </div>
                        <div className="fm-logo-row">{renderBrandMark("front")}</div>
                      </div>

                      <div className="fm-photo-wrap pt-1">
                        {showImage ? (
                          <img
                            src={mentor.imageUrl}
                            alt={`${mentor.name} — ${roleLabel}`}
                            loading="lazy"
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [mentor.id]: true,
                              }))
                            }
                            className="fm-photo"
                          />
                        ) : (
                          <ShadowProfilePortrait name={mentor.name} index={index} />
                        )}
                      </div>

                      <div className="fm-bottom-panel">
                        <svg
                          viewBox="0 0 300 96"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="fm-panel-shape"
                        >
                          <path
                            d="M0,14 Q0,2 14,2 L182,2 Q202,2 214,15 Q226,28 248,28 L286,28 Q300,28 300,40 L300,74 Q300,96 272,96 L28,96 Q0,96 0,74 Z"
                            fill="#071a10"
                          />
                        </svg>

                        <div className="fm-identity">
                          <h3 className="fm-name">{mentor.name}</h3>
                          <p className="fm-role">{roleLabel}</p>
                        </div>
                      </div>
                    </div>

                    <div className="fm-face fm-face-back">
                      <div>
                        <div className="fm-slot-wrap fm-back-slot">
                          <div className="fm-slot" aria-hidden="true" />
                        </div>
                        {renderBrandMark("back")}
                      </div>

                      <div className="fm-back-body">
                        <div>
                          <span className="fm-label">EXPERIENCE</span>
                          <p className="fm-exp-value">{experienceLabel}</p>
                        </div>

                        <div>
                          <span className="fm-label">EXPERTISE</span>
                          <div className="fm-tags">
                            {expertiseTags.map((item) => (
                              <span key={item} className="fm-tag">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="fm-back-footer">
                        <p className="fm-back-name">{mentor.name}</p>
                        <div className="fm-accent-bar" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FinMentors;