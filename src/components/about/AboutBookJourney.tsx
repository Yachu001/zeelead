"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Sparkles,
  CalendarCheck,
  ArrowRight,
  BookOpen,
  Compass,
  Target,
  HeartHandshake,
  ShieldCheck,
  Award,
  Lightbulb,
  Rocket,
} from "lucide-react";

const CORE_VALUES = [
  {
    number: "01",
    title: "1. HUMANITY",
    description:
      "We put people at the heart of everything we do, respecting individual potential and creating an inclusive environment where everyone has the opportunity to grow.",
    icon: HeartHandshake,
    cardBg: "bg-[#152B23]",
    borderColor: "border-[#84CDA7]/45",
    iconBox: "bg-[#071A10] text-[#84CDA7] border-[#84CDA7]/30",
    titleColor: "text-[#84CDA7]",
    textColor: "text-[#F8F7E6]/90",
  },
  {
    number: "02",
    title: "2. INTEGRITY",
    description:
      "We believe in honesty, transparency, and accountability, building lasting trust through our actions, decisions, and commitments.",
    icon: ShieldCheck,
    cardBg: "bg-[#A54C2E]",
    borderColor: "border-[#EDD2A2]/45",
    iconBox: "bg-[#152B23] text-[#EDD2A2] border-[#EDD2A2]/30",
    titleColor: "text-[#EDD2A2]",
    textColor: "text-[#F8F7E6]/95",
  },
  {
    number: "03",
    title: "3. EXCELLENCE",
    description:
      "We strive for the highest standards in education, training, and learner experience, continuously improving to deliver meaningful results.",
    icon: Award,
    cardBg: "bg-[#0D5C2F]",
    borderColor: "border-[#84CDA7]/55",
    iconBox: "bg-[#071A10] text-[#84CDA7] border-[#84CDA7]/35",
    titleColor: "text-[#84CDA7]",
    textColor: "text-[#F8F7E6]/95",
    isBookLandingCard: true,
  },
  {
    number: "04",
    title: "4. INNOVATION",
    description:
      "We embrace new ideas, evolving technologies, and modern learning approaches to create relevant and forward-thinking educational experiences.",
    icon: Lightbulb,
    cardBg: "bg-[#84CDA7]",
    borderColor: "border-[#152B23]/30",
    iconBox: "bg-[#152B23] text-[#84CDA7] border-[#152B23]/20",
    titleColor: "text-[#152B23]",
    textColor: "text-[#152B23]/90",
  },
  {
    number: "05",
    title: "5. EMPOWERMENT",
    description:
      "We empower individuals with practical skills, knowledge, and confidence to unlock their potential and achieve meaningful career growth.",
    icon: Rocket,
    cardBg: "bg-[#EDD2A2]",
    borderColor: "border-[#152B23]/25",
    iconBox: "bg-[#152B23] text-[#EDD2A2] border-[#152B23]/20",
    titleColor: "text-[#152B23]",
    textColor: "text-[#152B23]/90",
  },
];

export function AboutBookJourney() {
  const journeyRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 28,
    mass: 0.35,
  });

  /**
   * SCROLL TIMELINE (0.0 -> 1.0):
   * 0.00 - 0.12 : Hero -> Closed book on right side
   * 0.12 - 0.30 : Travels to Who We Are Book 1 slot (20% side padding, +5% book size)
   * 0.30 - 0.42 : Holds side-by-side with Book 2
   * 0.42 - 0.60 : Travels down to Vision & Mission, opens into cream spread
   * 0.60 - 0.72 : Holds open Vision & Mission spread
   * 0.72 - 0.85 : Closes back into green cover and travels to Card 3 (Row 1 Col 3 green card)
   * 0.85 - 0.94 : Book fades out cleanly as Card 3's content fades in
   * 0.94 - 1.00 : Full 5-card Core Values grid visible
   */

  // Horizontal position:
  // Hero right (26vw) -> Who We Are Book 1 slot (-12vw) -> Vision & Mission center (0vw) -> Core Values Card 3 slot (26.5vw)
  const bookX = useTransform(
    smoothProgress,
    [0, 0.12, 0.3, 0.42, 0.6, 0.72, 0.86, 1],
    ["26vw", "26vw", "-12vw", "-12vw", "0vw", "0vw", "26.5vw", "26.5vw"]
  );

  // Vertical position: aligns to Row 1 Col 3 (Card 3) at -5.5vh
  const bookY = useTransform(
    smoothProgress,
    [0, 0.12, 0.3, 0.42, 0.6, 0.72, 0.86, 1],
    ["-2vh", "-2vh", "4vh", "4vh", "2vh", "2vh", "-5.5vh", "-5.5vh"]
  );

  // Scale:
  // Hero (0.78) -> Who We Are +5% size (0.82) -> Vision & Mission spread (1.18) -> Card 3 green box footprint (0.76)
  const bookScale = useTransform(
    smoothProgress,
    [0, 0.12, 0.3, 0.42, 0.6, 0.72, 0.86, 1],
    [0.78, 0.78, 0.82, 0.82, 1.18, 1.18, 0.76, 0.76]
  );

  // Rotation during travel & closing transition
  const bookRotateZ = useTransform(
    smoothProgress,
    [0, 0.12, 0.22, 0.3, 0.42, 0.52, 0.6, 0.72, 0.8, 0.86, 1],
    [3, 3, -5, 0, 0, -3, 0, 0, 7, 0, 0]
  );

  const bookRotateX = useTransform(
    smoothProgress,
    [0, 0.12, 0.3, 0.42, 0.6, 0.72, 0.86, 1],
    [10, 10, 2, 2, 0, 0, 0, 0]
  );

  // Cover hinge: Closed (0deg) -> Open (-175deg) in Vision & Mission -> Closes (0deg) before entering Core Values
  const coverRotateY = useTransform(
    smoothProgress,
    [0, 0.12, 0.3, 0.44, 0.6, 0.72, 0.82, 1],
    [0, 0, 0, 0, -175, -175, 0, 0]
  );

  // Spine shift: -50% when closed, 0% when open
  const spineShiftX = useTransform(
    smoothProgress,
    [0, 0.44, 0.6, 0.72, 0.82, 1],
    ["-50%", "-50%", "0%", "0%", "-50%", "-50%"]
  );

  // Inner light cream pages opacity
  const innerPagesOpacity = useTransform(
    smoothProgress,
    [0, 0.48, 0.6, 0.72, 0.79, 1],
    [0, 0, 1, 1, 0, 0]
  );

  // Traveling book fades out once it lands on Card 3 (0.86 -> 0.94)
  const floatingBookOpacity = useTransform(
    smoothProgress,
    [0, 0.86, 0.94, 1],
    [1, 1, 0, 0]
  );

  // Card 3 content fades in smoothly as the book fades out (0.87 -> 0.95)
  const thirdCardContentOpacity = useTransform(
    smoothProgress,
    [0, 0.87, 0.95, 1],
    [0, 0, 1, 1]
  );

  return (
    <div
      ref={journeyRef}
      className="relative w-full bg-[#152B23] text-[#F8F7E6]"
    >
      {/* =====================================================================
          DESKTOP 3D TRAVELING BOOK (Fades out on Card 3 in Core Values)
      ===================================================================== */}
      <motion.div
        style={{ opacity: floatingBookOpacity }}
        aria-hidden="true"
        className="hidden lg:block pointer-events-none fixed inset-0 z-20 overflow-hidden"
      >
        <div className="w-full h-full flex items-center justify-center">
          <motion.div
            style={{
              x: bookX,
              y: bookY,
              scale: bookScale,
              rotateZ: bookRotateZ,
              rotateX: bookRotateX,
              perspective: 2200,
              transformStyle: "preserve-3d",
            }}
            className="relative flex items-center justify-center will-change-transform"
          >
            {/* Book Assembly (Closed = 310x410; Open 2-Page Spread = 620x410) */}
            <motion.div
              style={{
                x: spineShiftX,
                transformStyle: "preserve-3d",
              }}
              className="relative w-[620px] h-[410px]"
            >
              {/* RIGHT INNER PAGE (LIGHT CREAM #F8F7E6 — BRAND MISSION) */}
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="absolute top-0 right-0 w-[310px] h-[410px] rounded-r-2xl bg-[#F8F7E6] text-[#152B23] border-y-2 border-r-2 border-[#C8A065] shadow-2xl p-6 flex flex-col justify-between overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#152B23]/20 to-transparent"
                />

                <motion.div
                  style={{ opacity: innerPagesOpacity }}
                  className="relative z-10 space-y-2.5 my-auto"
                >
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#152B23] text-[#EDD2A2] text-[9px] font-bold uppercase tracking-wider">
                    <Target className="w-3 h-3 text-[#84CDA7]" />
                    <span>Brand Mission</span>
                  </div>

                  <h3 className="font-heading text-base font-extrabold text-[#152B23] leading-tight">
                    Transforming Education Into Meaningful Achievement
                  </h3>

                  <p className="text-[10px] leading-relaxed text-[#152B23]/85 font-medium">
                    To transform education into meaningful achievement by
                    delivering practical, future-focused learning, nurturing
                    individual potential, and connecting skills with real-world
                    opportunities.
                  </p>

                  <p className="text-[9.5px] leading-relaxed text-[#152B23]/75">
                    Through industry-relevant education, hands-on experience,
                    and continuous development, we build confident, capable
                    individuals prepared to adapt, excel, and succeed.
                  </p>
                </motion.div>

                <motion.div
                  style={{ opacity: innerPagesOpacity }}
                  className="relative z-10 pt-2 border-t border-[#152B23]/15 flex items-center justify-between text-[9px] font-bold text-[#A54C2E] uppercase tracking-wider"
                >
                  <span>Zeelead Mission</span>
                  <span>02</span>
                </motion.div>
              </div>

              {/* HINGED GREEN COVER + LEFT INNER PAGE (LIGHT CREAM #F8F7E6 — BRAND VISION) */}
              <motion.div
                style={{
                  rotateY: coverRotateY,
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                }}
                className="absolute top-0 right-0 w-[310px] h-[410px]"
              >
                {/* GREEN OUTER COVER */}
                <div
                  style={{ backfaceVisibility: "hidden" }}
                  className="absolute inset-0 rounded-r-2xl bg-gradient-to-br from-[#071A10] via-[#152B23] to-[#0D281E] text-[#F8F7E6] border-2 border-[#C8A065] shadow-[0_24px_55px_rgba(21,43,35,0.4)] p-7 flex flex-col justify-between overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#84CDA7]/40 via-[#C8A065]/25 to-transparent border-r border-[#C8A065]/35"
                  />

                  <div className="pl-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#84CDA7]">
                      Green Edition
                    </span>
                    <BookOpen className="w-4 h-4 text-[#EDD2A2]" />
                  </div>

                  <div className="pl-3 space-y-3 my-auto">
                    <div className="w-11 h-1 rounded-full bg-[#84CDA7]" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#EDD2A2]">
                      Zeelead Folio
                    </p>
                    <h3 className="font-heading text-2xl font-extrabold leading-tight text-[#F8F7E6]">
                      ZEELEAD
                      <span className="block text-sm font-semibold text-[#84CDA7] mt-1">
                        Institute of Advanced Learning
                      </span>
                    </h3>
                    <p className="text-[11px] text-[#F8F7E6]/85 leading-relaxed">
                      Practical Skills • Guided Mentorship • Real-World Growth
                    </p>
                  </div>

                  <div className="pl-3 pt-3 border-t border-[#84CDA7]/25 flex items-center justify-between text-[10px] text-[#EDD2A2] font-semibold">
                    <span>Manjeri Campus</span>
                    <span>Volume I</span>
                  </div>
                </div>

                {/* LEFT INNER PAGE (LIGHT CREAM #F8F7E6 — BRAND VISION) */}
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className="absolute inset-0 rounded-l-2xl bg-[#F8F7E6] text-[#152B23] border-y-2 border-l-2 border-[#C8A065] shadow-2xl p-6 flex flex-col justify-between overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#152B23]/20 to-transparent"
                  />

                  <motion.div
                    style={{ opacity: innerPagesOpacity }}
                    className="relative z-10 space-y-2.5 my-auto"
                  >
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#152B23] text-[#84CDA7] text-[9px] font-bold uppercase tracking-wider">
                      <Compass className="w-3 h-3 text-[#EDD2A2]" />
                      <span>Brand Vision</span>
                    </div>

                    <h3 className="font-heading text-base font-extrabold text-[#152B23] leading-tight">
                      Globally Recognised Leader in Practical Education
                    </h3>

                    <p className="text-[10px] leading-relaxed text-[#152B23]/85 font-medium">
                      To become a globally recognised leader in education by
                      transforming the way people learn, empowering individuals
                      with future-ready skills, making quality education
                      accessible to all, and creating opportunities that shape
                      successful careers and stronger communities.
                    </p>
                  </motion.div>

                  <motion.div
                    style={{ opacity: innerPagesOpacity }}
                    className="relative z-10 pt-2 border-t border-[#152B23]/15 flex items-center justify-between text-[9px] font-bold text-[#A54C2E] uppercase tracking-wider"
                  >
                    <span>01</span>
                    <span>Zeelead Vision</span>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* =====================================================================
          1. HERO SECTION
      ===================================================================== */}
      <section
        id="about-hero"
        data-navbar-theme="dark"
        className="relative min-h-screen flex items-center bg-[#152B23] text-[#F8F7E6] pt-28 pb-20 px-5 sm:px-10 lg:px-20 overflow-hidden border-b border-[#84CDA7]/20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none -top-24 -right-24 w-96 h-96 rounded-full bg-[#84CDA7]/12 blur-3xl absolute"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F8F7E6]/10 border border-[#84CDA7]/30 text-[#84CDA7] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#EDD2A2]" />
              <span>About Zeelead Institute of Advanced Learning</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.08] text-[#F8F7E6]">
              Where Learning Finds Direction &amp;{" "}
              <span className="text-[#84CDA7]">Potential Finds Purpose</span>
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-[#F8F7E6]/85 leading-relaxed max-w-xl">
              At{" "}
              <strong className="text-[#EDD2A2] font-semibold">
                Zeelead Institute of Advanced Learning
              </strong>
              , we connect practical learning with real-world opportunities—helping
              learners build confidence, hands-on skills, and career direction.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#152B23] font-heading font-bold text-xs sm:text-sm transition-colors shadow-lg"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book Counselling</span>
              </Link>

              <Link
                href="/courses"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#071A10] hover:bg-[#A54C2E] border border-[#C8A065]/45 text-[#F8F7E6] font-heading font-semibold text-xs sm:text-sm transition-colors"
              >
                <span>View Courses</span>
                <ArrowRight className="w-4 h-4 text-[#84CDA7]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex items-center justify-end min-h-[360px] lg:min-h-[460px]">
            <div className="lg:hidden mx-auto w-[250px] h-[330px] rounded-r-2xl bg-gradient-to-br from-[#071A10] via-[#152B23] to-[#0D281E] text-[#F8F7E6] border-2 border-[#C8A065] shadow-2xl p-5 flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#84CDA7]">
                Green Edition
              </span>
              <div>
                <h3 className="font-heading text-xl font-extrabold">ZEELEAD</h3>
                <p className="text-xs text-[#EDD2A2] mt-1">
                  Institute of Advanced Learning
                </p>
              </div>
              <span className="text-[10px] font-semibold text-[#F8F7E6]/75">
                Manjeri Campus
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHO WE ARE SECTION (20% Padding Both Sides + 5% Larger Books)
      ===================================================================== */}
      <section
        id="who-we-are"
        data-navbar-theme="light"
        className="relative min-h-[120vh] flex items-center bg-[#F8F7E6] text-[#152B23] pt-32 pb-24 px-5 sm:px-10 lg:px-[20%] border-b border-[#C8A065]/35"
      >
        <div className="relative z-10 w-full flex flex-col items-center space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#152B23] text-[#84CDA7] text-xs font-bold uppercase tracking-wider">
              Who We Are
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#152B23]">
              Two Companion Volumes{" "}
              <span className="text-[#A54C2E]">Side by Side</span>
            </h2>
          </div>

          <div
            style={{ gridTemplateColumns: "repeat(50, minmax(0, 1fr))" }}
            className="w-full flex flex-col lg:grid items-center lg:items-start gap-6 lg:gap-0"
          >
            {/* BOOK ONE SLOT (Cols 1..20 -> +5% size: 254x336) */}
            <div className="lg:col-span-20 w-[254px] h-[336px] mx-auto flex items-center justify-center">
              <div className="lg:hidden w-full h-full rounded-r-2xl bg-gradient-to-br from-[#071A10] via-[#152B23] to-[#0D281E] text-[#F8F7E6] border-2 border-[#C8A065] shadow-xl p-5 flex flex-col justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#84CDA7]">
                  Green Edition
                </span>
                <div>
                  <h3 className="font-heading text-xl font-extrabold">
                    ZEELEAD
                  </h3>
                  <p className="text-xs text-[#EDD2A2] mt-1">
                    Institute of Advanced Learning
                  </p>
                </div>
                <span className="text-[10px] font-semibold text-[#F8F7E6]/75">
                  Volume I
                </span>
              </div>
            </div>

            {/* GAP (Cols 21..30) */}
            <div
              aria-hidden="true"
              className="hidden lg:block lg:col-span-10"
            />

            {/* BOOK TWO (Cols 31..50 -> +5% size: 254x336) */}
            <div className="lg:col-span-20 relative w-[254px] h-[336px] mx-auto rounded-r-2xl bg-gradient-to-br from-[#071A10] via-[#152B23] to-[#0D281E] text-[#F8F7E6] border-2 border-[#C8A065] shadow-[0_24px_55px_rgba(21,43,35,0.3)] p-6 flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-3.5 bg-gradient-to-r from-[#84CDA7]/40 via-[#C8A065]/25 to-transparent border-r border-[#C8A065]/35"
              />

              <div className="pl-2.5 flex items-center justify-between">
                <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#84CDA7]">
                  Green Edition
                </span>
                <span className="text-[9.5px] font-bold text-[#EDD2A2]">
                  Volume II
                </span>
              </div>

              <div className="pl-2.5 space-y-2.5 my-auto">
                <div className="w-10 h-1 rounded-full bg-[#84CDA7]" />
                <h3 className="font-heading text-xl font-extrabold leading-tight text-[#F8F7E6]">
                  Who We Are
                </h3>
                <p className="text-[11px] text-[#F8F7E6]/85 leading-relaxed">
                  A practical learning institute in Manjeri focused on real-world
                  skills, hands-on practice, and guided career growth beyond
                  textbooks alone.
                </p>
              </div>

              <div className="pl-2.5 pt-2.5 border-t border-[#84CDA7]/25 flex items-center justify-between text-[9.5px] text-[#EDD2A2] font-semibold">
                <span>Zeelead Identity</span>
                <span>Scroll Down ↓</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. VISION & MISSION SECTION (10% Title + Book Closes on Scroll Out)
      ===================================================================== */}
      <section
        id="vision-mission"
        data-navbar-theme="dark"
        className="relative min-h-[125vh] flex flex-col justify-between bg-[#152B23] text-[#F8F7E6] py-10 px-5 sm:px-10 lg:px-20 overflow-hidden border-b border-[#84CDA7]/20"
      >
        <div className="relative z-10 h-[10vh] flex flex-col items-center justify-center text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F8F7E6]/10 border border-[#84CDA7]/30 text-[#84CDA7] text-xs font-bold uppercase tracking-wider">
            Brand Vision &amp; Brand Mission
          </span>
        </div>

        <div
          className="hidden lg:flex w-[80%] h-[60vh] mx-auto items-center justify-center"
          aria-hidden="true"
        />

        {/* Mobile / Tablet Light Cream Spread Fallback (< lg) */}
        <div className="lg:hidden w-[92%] sm:w-[85%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 my-8">
          <div className="rounded-2xl bg-[#F8F7E6] text-[#152B23] p-6 border-2 border-[#C8A065] space-y-2.5 shadow-xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#152B23] text-[#84CDA7] text-[10px] font-bold uppercase">
              <Compass className="w-3.5 h-3.5 text-[#EDD2A2]" />
              <span>Brand Vision</span>
            </span>
            <h3 className="font-heading text-lg font-extrabold">
              Globally Recognised Leader in Practical Education
            </h3>
            <p className="text-xs text-[#152B23]/85 leading-relaxed">
              To become a globally recognised leader in education by
              transforming the way people learn, empowering individuals with
              future-ready skills, making quality education accessible to all,
              and creating opportunities that shape successful careers and
              stronger communities.
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFFDF7] text-[#152B23] p-6 border-2 border-[#C8A065] space-y-2.5 shadow-xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#152B23] text-[#EDD2A2] text-[10px] font-bold uppercase">
              <Target className="w-3.5 h-3.5 text-[#84CDA7]" />
              <span>Brand Mission</span>
            </span>
            <h3 className="font-heading text-lg font-extrabold">
              Transforming Education Into Meaningful Achievement
            </h3>
            <p className="text-xs text-[#152B23]/85 leading-relaxed">
              To transform education into meaningful achievement by delivering
              practical, future-focused learning, nurturing individual
              potential, and connecting skills with real-world opportunities.
            </p>
          </div>
        </div>

        <div className="relative z-10 text-center text-xs text-[#F8F7E6]/65">
          Scroll down to reveal our 5 Brand Core Values
        </div>
      </section>

      {/* =====================================================================
          4. BRAND CORE VALUES SECTION
          Row 1: 3 Equal-Width Cards (1, 2, 3-Green Book Landing Slot)
          Row 2: 2 Equal-Width Cards (4, 5) Matching Row 1 Card Width
      ===================================================================== */}
      <section
        id="brand-core-values"
        data-navbar-theme="light"
        className="relative min-h-[120vh] flex items-center bg-[#F8F7E6] text-[#152B23] pt-28 lg:pt-32 pb-20 px-5 sm:px-10 lg:px-[10%] overflow-hidden"
      >
        <div className="relative z-10 w-full space-y-8">
          {/* Section Header */}
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#152B23] text-[#84CDA7] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#EDD2A2]" />
              <span>Brand Core Values</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#152B23]">
              The Principles That{" "}
              <span className="text-[#A54C2E]">Guide Every Learner</span>
            </h2>
          </div>

          {/* 3-Column Equal-Width Grid:
              Row 1 -> [Card 1] [Card 2] [Card 3 (Green Book Landing + Fade Reveal)]
              Row 2 -> [Card 4] [Card 5] (Same width as Row 1 cards!) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
            {CORE_VALUES.map((item) => {
              const Icon = item.icon;
              const isThirdGreenSlot = Boolean(item.isBookLandingCard);

              return (
                <article
                  key={item.number}
                  className={`relative rounded-2xl ${item.cardBg} border-2 ${item.borderColor} p-6 min-h-[230px] flex flex-col justify-between shadow-[0_18px_40px_-15px_rgba(21,43,35,0.24)] overflow-hidden`}
                >
                  {/* For Card 3 (Row 1, Col 3): content fades in as the book fades out on desktop */}
                  <motion.div
                    style={
                      isThirdGreenSlot
                        ? { opacity: thirdCardContentOpacity }
                        : undefined
                    }
                    className={`h-full flex flex-col justify-between ${
                      isThirdGreenSlot ? "max-lg:!opacity-100" : ""
                    }`}
                  >
                    <div className="mb-4">
                      <span
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.iconBox}`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3
                        className={`font-heading text-lg font-extrabold tracking-wide ${item.titleColor}`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-[13px] leading-relaxed ${item.textColor}`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}