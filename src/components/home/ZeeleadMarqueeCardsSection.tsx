"use client";

import { useState, useEffect } from "react";

const SHARED_TWO_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85",
    alt: "Practical Lab Bench",
  },
  {
    src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85",
    alt: "Applied Finance & Analytics",
  },
];

const CENTER_STACKED_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
    alt: "Team Strategy & Operations",
  },
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85",
    alt: "Collaborative Learning Space",
  },
  {
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=85",
    alt: "Mentorship & Workshop Session",
  },
];

const MARQUEE_REPEATS = Array.from({ length: 12 });

export function ZeeleadMarqueeCardsSection() {
  const [logoSrc, setLogoSrc] = useState("/images/logo-dark.png");
  // false => Sec 1 top is big (2x) & Sec 3 bottom is big (2x)
  // true  => Sec 1 bottom is big (2x) & Sec 3 top is big (2x)
  const [swapHeights, setSwapHeights] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSwapHeights((prev) => !prev);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full bg-black text-white pt-10 pb-8 sm:py-12 lg:py-14 overflow-x-clip select-none">
      <style jsx>{`
        @keyframes marqueeLeft {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes marqueeRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .animate-marquee-left {
          display: flex;
          width: max-content;
          animation: marqueeLeft 28s linear infinite;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marqueeRight 28s linear infinite;
        }
        .marquee-wrapper:hover .animate-marquee-left,
        .marquee-wrapper:hover .animate-marquee-right {
          animation-play-state: paused;
        }
      `}</style>

      {/* 1. TOP MARQUEE BAR — CREAM BG (#f8f7e6), TEXT (#152b23), SLOPED, SLIDES RIGHT */}
      <div className="relative w-full py-5 sm:py-7 flex items-center justify-center overflow-hidden">
        <div
          style={{ transform: "rotate(-2deg)" }}
          className="marquee-wrapper w-[180%] py-1.5 bg-[#f8f7e6] text-[#152b23] border-y border-[#152b23]/15 shadow-lg overflow-hidden"
        >
          <div className="animate-marquee-right items-center">
            {[0, 1].map((trackIndex) => (
              <div
                key={`top-track-${trackIndex}`}
                aria-hidden={trackIndex === 1}
                className="flex items-center shrink-0"
              >
                {MARQUEE_REPEATS.map((_, idx) => (
                  <div
                    key={`top-item-${trackIndex}-${idx}`}
                    className="flex items-center gap-6 sm:gap-8 px-4 sm:px-6"
                  >
                    {logoSrc ? (
                      <img
                        src={logoSrc}
                        alt="Zeelead"
                        onError={() => setLogoSrc("")}
                        className="h-3.5 sm:h-4 w-auto object-contain"
                      />
                    ) : (
                      <span className="font-heading text-base sm:text-xl font-extrabold tracking-tight lowercase text-[#152b23]">
                        zeelead
                      </span>
                    )}
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#152b23]/50" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. MIDDLE SECTION — ALWAYS 3 SECTIONS SIDE BY SIDE ON ALL SCREENS (25% / 50% / 25%), RESPONSIVE HEIGHT */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-6 pb-8 sm:pt-10 sm:pb-12">
        <div className="grid grid-cols-4 gap-2 sm:gap-4 lg:gap-6 items-stretch h-[240px] sm:h-[360px] md:h-[440px] lg:h-[540px]">
          {/* SECTION 1 (Left 1 col): Same two images — Top starts 2x size, Bottom gets big when swapped */}
          <div className="flex flex-col gap-2 sm:gap-4 h-full min-h-0">
            <div
              className={`relative w-full min-h-0 rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 transition-all duration-1000 ease-in-out ${
                !swapHeights ? "flex-[2]" : "flex-[1]"
              }`}
            >
              <img
                src={SHARED_TWO_IMAGES[0].src}
                alt={SHARED_TWO_IMAGES[0].alt}
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className={`relative w-full min-h-0 rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 transition-all duration-1000 ease-in-out ${
                swapHeights ? "flex-[2]" : "flex-[1]"
              }`}
            >
              <img
                src={SHARED_TWO_IMAGES[1].src}
                alt={SHARED_TWO_IMAGES[1].alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* SECTION 2 (Center 2 cols): Three horizontal images vertically stacked */}
          <div className="col-span-2 flex flex-col gap-2 sm:gap-4 h-full min-h-0">
            {CENTER_STACKED_IMAGES.map((img, i) => (
              <div
                key={`center-stack-${i}`}
                className="relative flex-1 min-h-0 w-full rounded-xl sm:rounded-2xl overflow-hidden border border-white/15"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* SECTION 3 (Right 1 col): Same two images — Bottom starts 2x size, gets small when Sec 1 bottom gets big */}
          <div className="flex flex-col gap-2 sm:gap-4 h-full min-h-0">
            <div
              className={`relative w-full min-h-0 rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 transition-all duration-1000 ease-in-out ${
                swapHeights ? "flex-[2]" : "flex-[1]"
              }`}
            >
              <img
                src={SHARED_TWO_IMAGES[0].src}
                alt={SHARED_TWO_IMAGES[0].alt}
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className={`relative w-full min-h-0 rounded-xl sm:rounded-2xl overflow-hidden border border-white/15 transition-all duration-1000 ease-in-out ${
                !swapHeights ? "flex-[2]" : "flex-[1]"
              }`}
            >
              <img
                src={SHARED_TWO_IMAGES[1].src}
                alt={SHARED_TWO_IMAGES[1].alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM MARQUEE BAR — DIRECTLY AFTER IMAGES SECTION, NO BG, PURE WHITE TEXT ("Lead Beyond Limits") */}
      <div className="marquee-wrapper relative w-full py-3 sm:py-4 bg-transparent overflow-hidden">
        <div className="animate-marquee-left items-center">
          {[0, 1].map((trackIndex) => (
            <div
              key={`bottom-track-${trackIndex}`}
              aria-hidden={trackIndex === 1}
              className="flex items-center shrink-0"
            >
              {MARQUEE_REPEATS.map((_, idx) => (
                <div
                  key={`bottom-item-${trackIndex}-${idx}`}
                  className="flex items-center gap-6 sm:gap-8 px-4 sm:px-6"
                >
                  <span className="font-heading text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.2em] text-white whitespace-nowrap">
                    Lead Beyond Limits
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}