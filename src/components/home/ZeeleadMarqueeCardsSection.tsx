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
  const [swapHeights, setSwapHeights] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSwapHeights((prev) => !prev);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      data-navbar-theme="dark"
      className="relative w-full bg-[#152B23] text-[#F8F7E6] py-14 sm:py-20 lg:py-24 overflow-x-clip select-none"
    >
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
          animation: marqueeLeft 63s linear infinite;
        }
        .animate-marquee-right {
          display: flex;
          width: max-content;
          animation: marqueeRight 43s linear infinite;
        }
        .marquee-wrapper:hover .animate-marquee-left,
        .marquee-wrapper:hover .animate-marquee-right {
          animation-play-state: paused;
        }
      `}</style>

      {/* 1. MIDDLE IMAGE SECTION */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pb-10 sm:pb-14 lg:pb-16">
        <div className="grid grid-cols-4 gap-3 sm:gap-3 lg:gap-3 items-stretch h-[230px] sm:h-[340px] md:h-[420px] lg:h-[500px]">
          {/* SECTION 1 (Left 1 col) */}
          <div className="flex flex-col gap-3 sm:gap-3 lg:gap-3 h-full min-h-0">
            <div
              className={`relative w-full min-h-0 rounded-xl sm:rounded-2xl overflow-hidden border border-[#C8A065]/35 transition-all duration-1000 ease-in-out ${
                !swapHeights ? "flex-[2]" : "flex-[1]"
              }`}
            >
              <img
                src={CENTER_STACKED_IMAGES[1].src}
                alt={SHARED_TWO_IMAGES[1].alt}
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className={`relative w-full min-h-0 rounded-xl sm:rounded-2xl overflow-hidden border border-[#C8A065]/35 transition-all duration-1000 ease-in-out ${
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

          {/* SECTION 2 (Center 2 cols) */}
          <div className="col-span-2 flex flex-col gap-3 sm:gap-5 lg:gap-3 h-full min-h-0">
            {CENTER_STACKED_IMAGES.map((img, i) => (
              <div
                key={`center-stack-${i}`}
                className="relative flex-1 min-h-0 w-full rounded-xl sm:rounded-2xl overflow-hidden border border-[#C8A065]/35"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* SECTION 3 (Right 1 col) */}
          <div className="flex flex-col gap-3 sm:gap-3 lg:gap-3 h-full min-h-0">
            <div
              className={`relative w-full min-h-0 rounded-xl sm:rounded-2xl overflow-hidden border border-[#C8A065]/35 transition-all duration-1000 ease-in-out ${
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
              className={`relative w-full min-h-0 rounded-xl sm:rounded-2xl overflow-hidden border border-[#C8A065]/35 transition-all duration-1000 ease-in-out ${
                !swapHeights ? "flex-[2]" : "flex-[1]"
              }`}
            >
              <img
                src={CENTER_STACKED_IMAGES[0].src}
                alt={SHARED_TWO_IMAGES[1].alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. BOTTOM SLOPED MARQUEE BAR — RUM SWIZZLE BG (#F8F7E6), TIMBER GREEN (#152B23) */}
      <div className="relative w-full py-4 sm:py-6 flex items-center justify-center overflow-hidden">
        <div
          style={{ transform: "rotate(-2deg)" }}
          className="marquee-wrapper w-[180%] py-1.5 bg-[#F8F7E6] text-[#152B23] border-y border-[#C8A065]/40 shadow-lg overflow-hidden"
        >
          <div className="animate-marquee-right items-center">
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
                    {logoSrc ? (
                      <img
                        src={logoSrc}
                        alt="Zeelead"
                        onError={() => setLogoSrc("")}
                        className="h-3.5 sm:h-4 w-auto object-contain"
                      />
                    ) : (
                      <span className="font-heading text-base sm:text-xl font-extrabold tracking-tight lowercase text-[#152B23]">
                        zeelead
                      </span>
                    )}
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#A54C2E]/70" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}