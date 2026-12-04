"use client";

import {
  HeartHandshake,
  ShieldCheck,
  Award,
  Lightbulb,
  Rocket,
  Sparkles,
} from "lucide-react";

const CORE_VALUES = [
  {
    number: "01",
    title: "1. HUMANITY",
    description:
      "WE PUT PEOPLE AT THE HEART OF EVERYTHING WE DO, RESPECTING INDIVIDUAL POTENTIAL AND CREATING AN INCLUSIVE ENVIRONMENT WHERE EVERYONE HAS THE OPPORTUNITY TO GROW.",
    icon: HeartHandshake,
  },
  {
    number: "02",
    title: "2. INTEGRITY",
    description:
      "WE BELIEVE IN HONESTY, TRANSPARENCY, AND ACCOUNTABILITY, BUILDING LASTING TRUST THROUGH OUR ACTIONS, DECISIONS, AND COMMITMENTS.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "3. EXCELLENCE",
    description:
      "WE STRIVE FOR THE HIGHEST STANDARDS IN EDUCATION, TRAINING, AND LEARNER EXPERIENCE, CONTINUOUSLY IMPROVING TO DELIVER MEANINGFUL RESULTS.",
    icon: Award,
  },
  {
    number: "04",
    title: "4. INNOVATION",
    description:
      "WE EMBRACE NEW IDEAS, EVOLVING TECHNOLOGIES, AND MODERN LEARNING APPROACHES TO CREATE RELEVANT AND FORWARD-THINKING EDUCATIONAL EXPERIENCES.",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "5. EMPOWERMENT",
    description:
      "WE EMPOWER INDIVIDUALS WITH PRACTICAL SKILLS, KNOWLEDGE, AND CONFIDENCE TO UNLOCK THEIR POTENTIAL AND ACHIEVE MEANINGFUL CAREER GROWTH.",
    icon: Rocket,
  },
];

export function BrandCoreValuesMarquee() {
  return (
    <section
      id="brand-core-values"
      data-navbar-theme="light"
      className="relative w-full bg-[#F8F7E6] text-[#152B23] py-20 sm:py-24 lg:py-28 border-t border-[#C8A065]/35 overflow-x-clip select-none"
    >
      <style jsx>{`
        @keyframes coreValuesSlide {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .core-values-marquee-track {
          display: flex;
          width: max-content;
          animation: coreValuesSlide 34s linear infinite;
        }
        .core-values-marquee-wrapper:hover .core-values-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-20 mb-12 text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#152B23] text-[#84CDA7] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-[#EDD2A2]" />
          <span>Brand Core Values</span>
        </div>

        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#152B23]">
          The Principles That{" "}
          <span className="text-[#A54C2E]">Guide Every Learner</span>
        </h2>
      </div>

      {/* 5 Core Values Cards Sliding in a Continuous Marquee */}
      <div className="core-values-marquee-wrapper relative w-full overflow-hidden py-3">
        <div className="core-values-marquee-track items-stretch">
          {[0, 1].map((loopIndex) => (
            <div
              key={`core-values-loop-${loopIndex}`}
              aria-hidden={loopIndex === 1}
              className="flex items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6 shrink-0"
            >
              {CORE_VALUES.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={`value-${loopIndex}-${item.number}`}
                    className="w-[290px] sm:w-[340px] lg:w-[360px] shrink-0 rounded-3xl bg-[#152B23] text-[#F8F7E6] border-2 border-[#C8A065]/55 hover:border-[#84CDA7] p-6 sm:p-7 flex flex-col justify-between shadow-[0_20px_45px_-15px_rgba(21,43,35,0.28)] transition-colors duration-300"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-10 h-10 rounded-2xl bg-[#071A10] border border-[#84CDA7]/30 flex items-center justify-center text-[#84CDA7]">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-heading text-xs font-extrabold uppercase tracking-widest text-[#EDD2A2]">
                        Value {item.number} / 05
                      </span>
                    </div>

                    <div className="space-y-3 my-6">
                      <h3 className="font-heading text-xl font-extrabold text-[#84CDA7] tracking-wide">
                        {item.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#F8F7E6]/85 uppercase tracking-wide">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#84CDA7]/20 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-[#EDD2A2]/85">
                      <span>Zeelead Standard</span>
                      <span>Core Pillar</span>
                    </div>
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}