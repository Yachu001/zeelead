"use client";

/*
 * HOW TO USE TechMentors.tsx:
 *
 * import TechMentors, { type MentorIdItem } from "@/components/courses/TechMentors";
 *
 * const mentors: MentorIdItem[] = [
 *   {
 *     name: "Arjun Nair",
 *     role: "Lead Hardware Mentor",
 *     photo: "/images/mentors/mentor-1-cutout.png", // Transparent PNG cut-out (waist up, no bg)
 *     experience: "12+ years",
 *     expertise: ["Chip-Level Repair", "Schematics", "Power Rails"],
 *   },
 * ];
 *
 * <TechMentors
 *   title="Meet Our Mentors"
 *   subtitle="Practical hardware instructors guiding your offline bench training."
 *   logoSrc="/images/logo.png"
 *   address="JSS Building, CH Baypass, Junction, Manjeri, Malappuram"
 *   pincode=""
 *   mentors={mentors}
 * />
 *
 * TO SWAP IN REAL MENTOR CUT-OUT IMAGES:
 * Replace `photo` in `DEFAULT_MENTORS` (or pass your own `mentors` array) with full-size
 * transparent PNG cut-outs (background removed, framed from the waist up).
 */

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";

export interface MentorIdItem {
  name: string;
  role: string;
  photo: string;
  experience: string;
  expertise: string[];
}

export interface TechMentorsProps {
  title?: string;
  subtitle?: string;
  logoSrc?: string;
  address?: string;
  pincode?: string;
  mentors?: MentorIdItem[];
}

const DEFAULT_MENTORS: MentorIdItem[] = [
  {
    name: "Arjun Nair",
    role: "Lead Hardware Mentor",
    photo: "/images/mentors/mentor-1.webp",
    experience: "12+ years",
    expertise: ["Chip-Level Repair", "Schematics", "Power Rails"],
  },
  {
    name: "Meera Menon",
    role: "Mobile Systems Mentor",
    photo: "/images/mentors/mentor-2-cutout.webp",
    experience: "8+ years",
    expertise: ["Android & iOS", "Display & Battery", "OS Recovery"],
  },
  {
    name: "Rohan Das",
    role: "Laptop & Rework Mentor",
    photo: "/images/mentors/mentor-4.webp",
    experience: "9+ years",
    expertise: ["Hot-Air Rework", "BIOS & UEFI", "Thermal Care"],
  },
  {
    name: "Ananya Krishnan",
    role: "Bench & Lab Mentor",
    photo: "/images/mentors/mentor-3.webp",
    experience: "6+ years",
    expertise: ["Fault Diagnosis", "Lab SOPs", "Service Care"],
  },
];

const CSS = `
.tm {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background-color: #f8f7e6;
  background-image: linear-gradient(180deg, #f8f7e6 0%, #f5f3e8 50%, #f8f7e6 100%);
  color: #152b23;
  padding: 88px 20px;
  font-family: "Montserrat", "Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}

.tm *,
.tm *::before,
.tm *::after {
  box-sizing: border-box;
}

.tm-grid {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-image: radial-gradient(rgba(21, 43, 35, 0.11) 1px, transparent 1.25px);
  background-size: 26px 26px;
  mask-image: radial-gradient(ellipse 82% 76% at 50% 50%, #000 38%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 82% 76% at 50% 50%, #000 38%, transparent 100%);
}

.tm-glow {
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

.tm-inner {
  position: relative;
  z-index: 1;
  max-width: 1360px;
  margin: 0 auto;
}

.tm-header {
  max-width: 680px;
  margin: 0 auto 56px;
  text-align: center;
}

.tm-eyebrow {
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

.tm-eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: #0d5c2f;
  box-shadow: 0 0 8px rgba(13, 92, 47, 0.45);
}

.tm-title {
  margin: 0;
  font-size: clamp(2.1rem, 4.2vw, 3.35rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: #152b23;
}

.tm-subtitle {
  margin: 14px auto 0;
  max-width: 520px;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.6;
  color: rgba(21, 43, 35, 0.78);
}

.tm-cards {
  display: grid;
  grid-template-columns: minmax(0, 320px);
  justify-content: center;
  gap: 28px;
}

@media (min-width: 680px) {
  .tm-cards {
    grid-template-columns: repeat(2, minmax(0, 320px));
    gap: 28px;
  }
}

@media (min-width: 1100px) {
  .tm-cards {
    grid-template-columns: repeat(4, minmax(0, 300px));
    gap: 24px;
  }
}

@media (min-width: 1280px) {
  .tm-cards {
    grid-template-columns: repeat(4, minmax(0, 320px));
    gap: 26px;
  }
}

.tm-reveal {
  width: 100%;
  max-width: 320px;
  margin: 0 auto;
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--tm-delay, 0ms);
}

.tm-reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.tm-card {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4.2;
  perspective: 1200px;
  outline: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.tm-card:focus-visible {
  outline: 2px solid #0d5c2f;
  outline-offset: 5px;
  border-radius: 30px;
}

@media (hover: hover) {
  .tm-card:hover {
    transform: translateY(-6px);
  }
}

.tm-card.is-flipped {
  transform: translateY(-6px);
}

.tm-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.7s ease;
}

@media (hover: hover) {
  .tm-card:hover .tm-card-inner {
    transform: rotateY(180deg);
  }
}

.tm-card:focus-within .tm-card-inner,
.tm-card.is-flipped .tm-card-inner {
  transform: rotateY(180deg);
}

.tm-face {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: 28px;
  overflow: hidden;
  border: 1.5px solid rgba(21, 43, 35, 0.22);
  background-color: #d9d6cc;
  background-image:
    radial-gradient(rgba(21, 43, 35, 0.05) 0.75px, transparent 0.75px),
    linear-gradient(165deg, rgba(255, 255, 255, 0.36) 0%, rgba(21, 43, 35, 0.07) 100%);
  background-size: 6px 6px, 100% 100%;
  box-shadow:
    0 24px 52px rgba(21, 43, 35, 0.26),
    0 10px 22px rgba(21, 43, 35, 0.16),
    0 0 0 1px rgba(200, 160, 101, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.75);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transition: box-shadow 0.35s ease, border-color 0.35s ease, opacity 0.45s ease;
}

@media (hover: hover) {
  .tm-card:hover .tm-face {
    border-color: rgba(13, 92, 47, 0.48);
    box-shadow:
      0 32px 64px rgba(21, 43, 35, 0.34),
      0 14px 28px rgba(13, 92, 47, 0.2),
      0 0 0 2px rgba(132, 205, 167, 0.5),
      inset 0 1px 0 rgba(255, 255, 255, 0.85);
  }
}

.tm-card.is-flipped .tm-face {
  border-color: rgba(13, 92, 47, 0.48);
  box-shadow:
    0 32px 64px rgba(21, 43, 35, 0.34),
    0 14px 28px rgba(13, 92, 47, 0.2),
    0 0 0 2px rgba(132, 205, 167, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.85);
}

.tm-face-front {
  transform: rotateY(0deg);
  z-index: 2;
}

.tm-face-back {
  transform: rotateY(180deg);
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px 22px 20px;
  color: #16241f;
}

.tm-top-bar {
  position: relative;
  z-index: 4;
  padding: 10px 16px 0;
}

.tm-slot-wrap {
  display: flex;
  justify-content: center;
  margin-bottom: 6px;
}

.tm-slot {
  width: 66px;
  height: 12px;
  border-radius: 999px;
  background: #152b23;
  border: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow:
    inset 0 2px 5px rgba(0, 0, 0, 0.72),
    0 4px 10px rgba(21, 43, 35, 0.28),
    0 1px 0 rgba(255, 255, 255, 0.7);
}

.tm-logo-row {
  display: flex;
  justify-content: flex-end;
}

.tm-brand-front {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  max-width: 140px;
}

.tm-logo-img-front {
  height: 20px;
  width: auto;
  max-width: 124px;
  object-fit: contain;
  filter: brightness(0) saturate(100%) invert(14%) sepia(24%) saturate(990%) hue-rotate(106deg) brightness(93%) contrast(94%);
}

.tm-wordmark {
  font-size: 15px;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1;
  color: #152b23;
  text-transform: lowercase;
}

/* Enlarged mentor portrait (~90-95% width & height) reaching top logo height */
.tm-photo-wrap {
  position: absolute;
  left: 1%;
  right: 1%;
  top: 1%;
  bottom: 5%;
  z-index: 2;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  pointer-events: none;
}

.tm-photo {
  width: 94%;
  height: 96%;
  max-width: 95%;
  max-height: 96%;
  object-fit: contain;
  object-position: top center;
  filter: drop-shadow(0 -4px 12px rgba(21, 43, 35, 0.16));
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) {
  .tm-card:hover .tm-photo {
    transform: scale(1.025);
  }
}

.tm-bottom-panel {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 31%;
  z-index: 3;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 0 20px 22px;
}

.tm-panel-shape {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.tm-identity {
  position: relative;
  z-index: 2;
  max-width: 92%;
}

.tm-name {
  margin: 0;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #f8f7e6;
}

.tm-role {
  margin: 5px 0 0;
  font-size: 10.5px;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(248, 247, 230, 0.76);
}

.tm-back-top {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
}

.tm-back-slot {
  align-self: center;
  margin-bottom: 12px;
}

.tm-logo-img-back {
  height: 28px;
  width: auto;
  max-width: 176px;
  object-fit: contain;
  margin: 0 auto;
  filter: brightness(0) saturate(100%) invert(14%) sepia(24%) saturate(990%) hue-rotate(106deg) brightness(93%) contrast(94%);
}

.tm-wordmark-back {
  font-size: 20px;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1;
  color: #152b23;
  text-transform: lowercase;
}

.tm-address {
  margin: 10px 0 0;
  max-width: 240px;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.45;
  color: #3a4540;
  text-align: center;
}

.tm-back-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: auto 0;
  padding: 8px 0;
}

.tm-label {
  display: block;
  margin-bottom: 4px;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #2f423b;
}

.tm-exp-value {
  margin: 0;
  font-size: 24px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: #152b23;
}

.tm-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.tm-tag {
  display: inline-block;
  padding: 4px 9px;
  border-radius: 999px;
  border: 1px solid #152b23;
  background: rgba(21, 43, 35, 0.06);
  color: #152b23;
  font-size: 10px;
  font-weight: 700;
  line-height: 1.2;
}

.tm-back-footer {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tm-back-name {
  margin: 0;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #152b23;
}

.tm-accent-bar {
  width: 100%;
  height: 3px;
  border-radius: 999px;
  background: #152b23;
}

@media (prefers-reduced-motion: reduce) {
  .tm-reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .tm-card,
  .tm-card:hover,
  .tm-card.is-flipped {
    transform: none;
    transition: none;
  }

  .tm-card-inner,
  .tm-card:hover .tm-card-inner,
  .tm-card:focus-within .tm-card-inner,
  .tm-card.is-flipped .tm-card-inner {
    transform: none;
    transition: none;
  }

  .tm-face,
  .tm-card:hover .tm-face,
  .tm-card.is-flipped .tm-face {
    transition: opacity 0.35s ease;
  }

  .tm-face-front {
    opacity: 1;
  }

  .tm-face-back {
    opacity: 0;
    transform: rotateY(0deg);
    z-index: 3;
    pointer-events: none;
  }

  @media (hover: hover) {
    .tm-card:hover .tm-face-front {
      opacity: 0;
    }

    .tm-card:hover .tm-face-back {
      opacity: 1;
      pointer-events: auto;
    }
  }

  .tm-card:focus-within .tm-face-front,
  .tm-card.is-flipped .tm-face-front {
    opacity: 0;
  }

  .tm-card:focus-within .tm-face-back,
  .tm-card.is-flipped .tm-face-back {
    opacity: 1;
    pointer-events: auto;
  }

  .tm-photo,
  .tm-card:hover .tm-photo {
    transform: none;
    transition: none;
  }
}
`;

export function TechMentors({
  title = "Meet Our Mentors",
  subtitle = "Practical hardware instructors guiding your offline bench training.",
  logoSrc = "/images/logo.png",
  address = "JSS Building, CH Baypass, Junction, Manjeri, Malappuram",
  pincode = "",
  mentors = DEFAULT_MENTORS,
}: TechMentorsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [flippedIndices, setFlippedIndices] = useState<Record<number, boolean>>({});
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    setLogoFailed(false);
  }, [logoSrc]);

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

  const toggleFlip = (index: number) => {
    setFlippedIndices((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>, index: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip(index);
    }
  };

  const fullAddress = pincode.trim()
    ? `${address.trim()}, ${pincode.trim()}`
    : address.trim();

  const renderBrandMark = (variant: "front" | "back") => {
    const useImage = Boolean(logoSrc && logoSrc.trim() && !logoFailed);
    if (variant === "front") {
      return (
        <div className="tm-brand-front">
          {useImage ? (
            <img
              src={logoSrc}
              alt="Zeelead logo"
              loading="lazy"
              onError={() => setLogoFailed(true)}
              className="tm-logo-img-front"
            />
          ) : (
            <span className="tm-wordmark">zeelead</span>
          )}
        </div>
      );
    }

    return (
      <div className="tm-back-top">
        {useImage ? (
          <img
            src={logoSrc}
            alt="Zeelead logo"
            loading="lazy"
            onError={() => setLogoFailed(true)}
            className="tm-logo-img-back"
          />
        ) : (
          <span className="tm-wordmark-back">zeelead</span>
        )}
        <p className="tm-address">{fullAddress}</p>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="meet-our-mentors"
      data-navbar-theme="light"
      aria-labelledby="tm-heading"
      className="tm"
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div className="tm-grid" aria-hidden="true" />
      <div className="tm-glow" aria-hidden="true" />

      <div className="tm-inner">
        <header className="tm-header">
          <p className="tm-eyebrow">
            <span className="tm-eyebrow-dot" aria-hidden="true" />
            <span>Faculty &amp; Lab Mentors</span>
          </p>
          <h2 id="tm-heading" className="tm-title">
            {title}
          </h2>
          <p className="tm-subtitle">{subtitle}</p>
        </header>

        <div className="tm-cards">
          {mentors.slice(0, 4).map((mentor, index) => {
            const isFlipped = Boolean(flippedIndices[index]);
            const delayMs = index * 110;

            return (
              <div
                key={`${mentor.name}-${index}`}
                style={{ "--tm-delay": `${delayMs}ms` } as CSSProperties}
                className={`tm-reveal ${visible ? "is-visible" : ""}`}
              >
                <div
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFlipped}
                  aria-label={`Mentor ${mentor.name}, ${mentor.role}. Press to see experience and expertise`}
                  onClick={() => toggleFlip(index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className={`tm-card ${isFlipped ? "is-flipped" : ""}`}
                >
                  <div className="tm-card-inner">
                    <div className="tm-face tm-face-front">
                      <div className="tm-top-bar">
                        <div className="tm-slot-wrap">
                          <div className="tm-slot" aria-hidden="true" />
                        </div>
                        <div className="tm-logo-row">{renderBrandMark("front")}</div>
                      </div>

                      <div className="tm-photo-wrap pt-1">
                        <img
                          src={mentor.photo}
                          alt={`${mentor.name} — ${mentor.role}`}
                          loading="lazy"
                          className="tm-photo"
                        />
                      </div>

                      <div className="tm-bottom-panel">
                        <svg
                          viewBox="0 0 300 130"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="tm-panel-shape"
                        >
                          <path
                            d="M0,18 Q0,4 14,4 L182,4 Q202,4 214,22 Q226,40 248,40 L286,40 Q300,40 300,54 L300,102 Q300,130 272,130 L28,130 Q0,130 0,102 Z"
                            fill="#152b23"
                          />
                        </svg>

                        <div className="tm-identity">
                          <h3 className="tm-name">{mentor.name}</h3>
                          <p className="tm-role">{mentor.role}</p>
                        </div>
                      </div>
                    </div>

                    <div className="tm-face tm-face-back">
                      <div>
                        <div className="tm-slot-wrap tm-back-slot">
                          <div className="tm-slot" aria-hidden="true" />
                        </div>
                        {renderBrandMark("back")}
                      </div>

                      <div className="tm-back-body">
                        <div>
                          <span className="tm-label">EXPERIENCE</span>
                          <p className="tm-exp-value">{mentor.experience}</p>
                        </div>

                        <div>
                          <span className="tm-label">EXPERTISE</span>
                          <div className="tm-tags">
                            {mentor.expertise.map((item) => (
                              <span key={item} className="tm-tag">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="tm-back-footer">
                        <p className="tm-back-name">{mentor.name}</p>
                        <div className="tm-accent-bar" aria-hidden="true" />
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

export default TechMentors;