"use client";

interface BrandPillarsRibbonProps {
  items?: [string, string, string];
}

function GreenStar({
  className = "w-4 h-4 sm:w-5 sm:h-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={`green-star-pulse shrink-0 ${className}`}
    >
      <path
        fill="#82f525"
        d="M16 1 C17.6 10.4 21.6 14.4 31 16 C21.6 17.6 17.6 21.6 16 31 C14.4 21.6 10.4 17.6 1 16 C10.4 14.4 14.4 10.4 16 1 Z"
      />
    </svg>
  );
}



export function BrandPillarsRibbon({
  items = ["Innovate", "Inspire", "Create"],
}: BrandPillarsRibbonProps) {
  return (
    <div className="w-full py-4 sm:py-5 px-2 sm:px-4 lg:px-6 select-none">
      <style jsx>{`
        @keyframes starZoomBrightness {
          0%,
          100% {
            transform: scale(0.8);
            filter: brightness(0.75) drop-shadow(0 0 2px rgba(130, 245, 37, 0.25));
          }
          50% {
            transform: scale(1.3);
            filter: brightness(1.6) drop-shadow(0 0 12px rgba(130, 245, 37, 0.9));
          }
        }
        @keyframes whiteStarPulse {
          0%,
          100% {
            transform: scale(0.85);
            filter: brightness(0.8);
          }
          50% {
            transform: scale(1.22);
            filter: brightness(1.45) drop-shadow(0 0 8px rgba(255, 255, 255, 0.75));
          }
        }
        .green-star-pulse {
          transform-origin: center;
          animation: starZoomBrightness 2.6s ease-in-out infinite;
        }
        .white-star-pulse {
          transform-origin: center;
          animation: whiteStarPulse 2.6s ease-in-out infinite;
        }
      `}</style>

      <div className="w-full max-w-[96%] mx-auto flex flex-col items-center">
        {/* Three Text Items with Animated Green Stars Between Them */}
        

        
      </div>
    </div>
  );
}