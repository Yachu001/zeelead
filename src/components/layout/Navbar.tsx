"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
} from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";

const schoolDropdownItems = [
  {
    label: "Tech School",
    href: "/courses/mobile-and-laptop-service-technician",
  },
  {
    label: "Finance School",
    href: "/courses/applied-finance-accounting",
  },
  {
    label: "Management Management",
    href: "/courses/management-and-administration",
  },
];

const departJoinSpring = {
  type: "spring" as const,
  stiffness: 240,
  damping: 26,
  mass: 0.9,
};

const railTrainSpring = {
  type: "spring" as const,
  stiffness: 360,
  damping: 32,
  mass: 0.8,
};

function isRgbDark(rgb: string): boolean | null {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!match) return null;
  const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
  if (alpha < 0.2) return null;
  const r = parseInt(match[1], 10);
  const g = parseInt(match[2], 10);
  const b = parseInt(match[3], 10);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.42;
}

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [navTheme, setNavTheme] = useState<"dark" | "light">("dark");
  const [schoolsOpen, setSchoolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateNavbarState = () => {
      setIsScrolled(window.scrollY > 36);

      const probeX = Math.floor(window.innerWidth / 2);
      const probeY = 44;
      const elements = document.elementsFromPoint(probeX, probeY);

      let underlyingSectionTheme: "dark" | "light" | null = null;

      for (const el of elements) {
        if (el.closest("header")) continue;

        const themedEl = el.closest("[data-navbar-theme]") as HTMLElement | null;
        if (themedEl) {
          const attr = themedEl.getAttribute("data-navbar-theme");
          if (attr === "dark" || attr === "light") {
            underlyingSectionTheme = attr;
            break;
          }
        }

        if (el.closest("#courses")) {
          underlyingSectionTheme = "dark";
          break;
        }

        const containerEl = el.closest(
          "section, footer, [data-dark-section]"
        ) as HTMLElement | null;
        if (containerEl) {
          const bg = window.getComputedStyle(containerEl).backgroundColor;
          const darkCheck = isRgbDark(bg);
          if (darkCheck !== null) {
            underlyingSectionTheme = darkCheck ? "dark" : "light";
            break;
          }
        }
      }

      setNavTheme(underlyingSectionTheme === "dark" ? "light" : "dark");
    };

    const handleScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateNavbarState);
    };

    updateNavbarState();
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setSchoolsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isSchoolsActive = pathname.startsWith("/courses");
  const isLightTheme = navTheme === "light";

  const activeLogoSrc = isLightTheme
    ? "/images/logo-dark.png"
    : "/images/logo.png";

  const shellSurfaceClass = isLightTheme
    ? "bg-[#F8F7E6]/95 text-[#152B23] shadow-[0_10px_30px_rgba(21,43,35,0.18)]"
    : "bg-[#152B23]/95 text-[#F8F7E6] shadow-[0_10px_30px_rgba(21,43,35,0.34)]";

  const linkInactiveClass = isLightTheme
    ? "text-[#152B23] hover:text-[#A54C2E]"
    : "text-[#F8F7E6] hover:text-[#84CDA7]";

  const activeIndicatorClass =
    "bg-[#84CDA7] shadow-[0_0_12px_rgba(132,205,167,0.45)]";

  const dividerClass = isLightTheme ? "bg-[#C8A065]/40" : "bg-[#84CDA7]/30";

  const renderLogo = () => (
    <Link
      href="/"
      aria-label="Zeelead Home"
      className={`h-full inline-flex items-center justify-center px-1.5 py-1.5 rounded-full font-heading text-xs font-extrabold tracking-tight transition-transform duration-300 hover:scale-[1.03] whitespace-nowrap shrink-0 ${
        isLightTheme
          ? "text-[#152B23] hover:text-[#A54C2E]"
          : "text-[#F8F7E6] hover:text-[#84CDA7]"
      }`}
    >
      {!logoFailed ? (
        <div className="relative h-4 w-23 flex items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={activeLogoSrc}
              src={activeLogoSrc}
              alt="Zeelead Logo"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onError={() => setLogoFailed(true)}
              className="w-full h-full object-contain object-center"
            />
          </AnimatePresence>
        </div>
      ) : (
        <span className="lowercase">zeelead</span>
      )}
    </Link>
  );

  const renderEnquireNow = () => (
    <div className="lg:zeelead-nav-border h-full rounded-full inline-flex items-center shrink-0 transition-all duration-500">
      <Link
        href="/contact"
        className="group h-full inline-flex items-center justify-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-heading font-bold bg-[#84CDA7] hover:bg-[#EDD2A2] text-[#152B23] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0"
      >
        <span>Enquire Now</span>
        <motion.span
          aria-hidden="true"
          animate={{ x: [0, 2, 0], y: [0, -2, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <ArrowUpRight className="w-3.5 h-3.5" />
        </motion.span>
      </Link>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id="zeelead-navbar-group">
        <header className="sticky top-[21px] z-50 w-full px-3 sm:px-6 lg:px-8 pointer-events-none">
          <style jsx>{`
            @keyframes navGradientSlide {
              0% {
                background-position: 0% 50%;
              }
              50% {
                background-position: 100% 50%;
              }
              100% {
                background-position: 0% 50%;
              }
            }
            @keyframes navBorderWeightShadow {
              0%,
              100% {
                padding: 1.5px;
                box-shadow: 0 0 10px rgba(132, 205, 167, 0.35),
                  0 8px 20px rgba(21, 43, 35, 0.24);
              }
              50% {
                padding: 2.5px;
                box-shadow: 0 0 18px rgba(237, 210, 162, 0.55),
                  0 12px 28px rgba(21, 43, 35, 0.36);
              }
            }
            .zeelead-nav-border {
              padding: 1.5px;
              background-image: linear-gradient(
                120deg,
                #152b23 0%,
                #84cda7 25%,
                #edd2a2 50%,
                #c8a065 75%,
                #a54c2e 100%
              );
              background-size: 220% 220%;
              animation:
                navGradientSlide 3.2s ease-in-out infinite,
                navBorderWeightShadow 2.4s ease-in-out infinite;
            }
          `}</style>

          {/* DESKTOP 3-COLUMN STAGE */}
          <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] max-w-7xl mx-auto items-center gap-5">
            {/* Left Departed Logo Pill */}
            <div className="justify-self-start h-[40px] flex items-center">
              <AnimatePresence mode="popLayout">
                {isScrolled && (
                  <motion.div
                    key="departed-logo"
                    layoutId="zeelead-nav-logo"
                    layout="position"
                    initial={{ opacity: 0, x: 24, scale: 0.94 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 24, scale: 0.94 }}
                    transition={departJoinSpring}
                    className="pointer-events-auto h-full rounded-full zeelead-nav-border flex items-center"
                  >
                    <div
                      className={`h-full ${shellSurfaceClass} backdrop-blur-xl rounded-full px-1 py-0.5 flex items-center transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
                    >
                      {renderLogo()}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Center Main Navigation Capsule */}
            <motion.div
              layout
              transition={departJoinSpring}
              className="justify-self-center h-[40px] pointer-events-auto rounded-full zeelead-nav-border flex items-center"
            >
              <nav
                aria-label="Primary Navigation"
                className={`h-full flex items-center gap-1.5 ${shellSurfaceClass} backdrop-blur-xl rounded-full px-2.5 py-1 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
              >
                {!isScrolled && (
                  <motion.div
                    key="joined-logo"
                    layoutId="zeelead-nav-logo"
                    layout="position"
                    transition={departJoinSpring}
                    className="h-full flex items-center gap-1"
                  >
                    {renderLogo()}
                    <span
                      className={`h-3.5 w-px ${dividerClass} mx-0.5 transition-colors duration-500`}
                    />
                  </motion.div>
                )}

                <div className="relative flex items-center gap-1.5">
                  <Link
                    href="/"
                    className={`relative px-3 py-1.5 rounded-full text-xs font-heading font-bold transition-colors duration-300 whitespace-nowrap ${
                      pathname === "/" ? "text-[#152B23]" : linkInactiveClass
                    }`}
                  >
                    {pathname === "/" && (
                      <motion.span
                        layoutId="nav-rail-indicator"
                        transition={railTrainSpring}
                        className={`absolute inset-0 rounded-full ${activeIndicatorClass} -z-10`}
                      />
                    )}
                    <span className="relative z-10">Home</span>
                  </Link>

                  <div
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setSchoolsOpen(true)}
                    onMouseLeave={() => setSchoolsOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setSchoolsOpen((prev) => !prev)}
                      aria-expanded={schoolsOpen}
                      className={`relative inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-heading font-bold transition-colors duration-300 whitespace-nowrap cursor-pointer ${
                        isSchoolsActive || schoolsOpen
                          ? "text-[#152B23]"
                          : linkInactiveClass
                      }`}
                    >
                      {(isSchoolsActive || schoolsOpen) && (
                        <motion.span
                          layoutId="nav-rail-indicator"
                          transition={railTrainSpring}
                          className={`absolute inset-0 rounded-full ${activeIndicatorClass} -z-10`}
                        />
                      )}
                      <span className="relative z-10 inline-flex items-center gap-1">
                        <span>Schools</span>
                        <ChevronDown
                          className={`w-3 h-3 transition-transform duration-300 ${
                            schoolsOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence>
                      {schoolsOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-76 z-50"
                        >
                          <div
                            className={`${
                              isLightTheme
                                ? "bg-[#F8F7E6]/98 text-[#152B23] border-[#C8A065]/45"
                                : "bg-[#152B23]/98 text-[#F8F7E6] border-[#84CDA7]/40"
                            } backdrop-blur-xl border rounded-2xl p-1.5 shadow-xl space-y-1 transition-colors duration-500`}
                          >
                            {schoolDropdownItems.map((school) => (
                              <Link
                                key={school.href + school.label}
                                href={school.href}
                                onClick={() => setSchoolsOpen(false)}
                                className={`flex items-center justify-between px-3 py-2 rounded-xl transition-colors duration-200 group ${
                                  isLightTheme
                                    ? "hover:bg-[#EDD2A2]/35"
                                    : "hover:bg-[#84CDA7]/15"
                                }`}
                              >
                                <div>
                                  <p
                                    className={`text-xs font-heading font-semibold transition-colors ${
                                      isLightTheme
                                        ? "text-[#152B23] group-hover:text-[#A54C2E]"
                                        : "text-[#F8F7E6] group-hover:text-[#84CDA7]"
                                    }`}
                                  >
                                    {school.label}
                                  </p>
                                </div>
                                <ArrowUpRight
                                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                    isLightTheme
                                      ? "text-[#C8A065] group-hover:text-[#A54C2E]"
                                      : "text-[#84CDA7]/70 group-hover:text-[#EDD2A2]"
                                  }`}
                                />
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <Link
                    href="/about"
                    className={`relative px-3 py-1.5 rounded-full text-xs font-heading font-bold transition-colors duration-300 whitespace-nowrap ${
                      pathname === "/about"
                        ? "text-[#152B23]"
                        : linkInactiveClass
                    }`}
                  >
                    {pathname === "/about" && (
                      <motion.span
                        layoutId="nav-rail-indicator"
                        transition={railTrainSpring}
                        className={`absolute inset-0 rounded-full ${activeIndicatorClass} -z-10`}
                      />
                    )}
                    <span className="relative z-10">About</span>
                  </Link>

                  {/* <Link
                    href="/gallery"
                    className={`relative px-3 py-1.5 rounded-full text-xs font-heading font-bold transition-colors duration-300 whitespace-nowrap ${
                      pathname.startsWith("/gallery")
                        ? "text-[#152B23]"
                        : linkInactiveClass
                    }`}
                  >
                    {pathname.startsWith("/gallery") && (
                      <motion.span
                        layoutId="nav-rail-indicator"
                        transition={railTrainSpring}
                        className={`absolute inset-0 rounded-full ${activeIndicatorClass} -z-10`}
                      />
                    )}
                    <span className="relative z-10">Gallery</span>
                  </Link> */}

                  <Link
                    href="/blogs"
                    className={`relative px-3 py-1.5 rounded-full text-xs font-heading font-bold transition-colors duration-300 whitespace-nowrap ${
                      pathname.startsWith("/blogs")
                        ? "text-[#152B23]"
                        : linkInactiveClass
                    }`}
                  >
                    {pathname.startsWith("/blogs") && (
                      <motion.span
                        layoutId="nav-rail-indicator"
                        transition={railTrainSpring}
                        className={`absolute inset-0 rounded-full ${activeIndicatorClass} -z-10`}
                      />
                    )}
                    <span className="relative z-10">Insights</span>
                  </Link>

                  <Link
                    href="/careers"
                    className={`relative px-3 py-1.5 rounded-full text-xs font-heading font-bold transition-colors duration-300 whitespace-nowrap ${
                      pathname.startsWith("/careers")
                        ? "text-[#152B23]"
                        : linkInactiveClass
                    }`}
                  >
                    {pathname.startsWith("/careers") && (
                      <motion.span
                        layoutId="nav-rail-indicator"
                        transition={railTrainSpring}
                        className={`absolute inset-0 rounded-full ${activeIndicatorClass} -z-10`}
                      />
                    )}
                    <span className="relative z-10">Careers</span>
                  </Link>

                  <Link
                    href="/contact"
                    className={`relative px-3 py-1.5 rounded-full text-xs font-heading font-bold transition-colors duration-300 whitespace-nowrap ${
                      pathname === "/contact"
                        ? "text-[#152B23]"
                        : linkInactiveClass
                    }`}
                  >
                    {pathname === "/contact" && (
                      <motion.span
                        layoutId="nav-rail-indicator"
                        transition={railTrainSpring}
                        className={`absolute inset-0 rounded-full ${activeIndicatorClass} -z-10`}
                      />
                    )}
                    <span className="relative z-10">Contact</span>
                  </Link>
                </div>

                {!isScrolled && (
                  <motion.div
                    key="joined-enquire"
                    layoutId="zeelead-nav-enquire"
                    layout="position"
                    transition={departJoinSpring}
                    className="h-full flex items-center gap-1.5"
                  >
                    <span
                      className={`h-3.5 w-px ${dividerClass} mx-0.5 transition-colors duration-500`}
                    />
                    {renderEnquireNow()}
                  </motion.div>
                )}
              </nav>
            </motion.div>

            {/* Right Departed Enquire Now Pill */}
            <div className="justify-self-end h-[40px] flex items-center">
              <AnimatePresence mode="popLayout">
                {isScrolled && (
                  <motion.div
                    key="departed-enquire"
                    layoutId="zeelead-nav-enquire"
                    layout="position"
                    initial={{ opacity: 0, x: -24, scale: 0.94 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -24, scale: 0.94 }}
                    transition={departJoinSpring}
                    className="pointer-events-auto h-full rounded-full flex items-center"
                  >
                    {renderEnquireNow()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* MOBILE & TABLET BAR */}
          <div className="lg:hidden pointer-events-auto max-w-xl mx-auto rounded-full">
            <div
              className={`flex items-center justify-between gap-3 ${shellSurfaceClass} backdrop-blur-xl rounded-full px-3 py-1 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]`}
            >
              {renderLogo()}

              <div className="flex items-center gap-2.5">
                {renderEnquireNow()}
                <button
                  type="button"
                  onClick={() => setMobileOpen((prev) => !prev)}
                  aria-label="Toggle Menu"
                  className={`p-1.5 rounded-full transition-colors duration-300 ${
                    isLightTheme
                      ? "text-[#152B23] hover:bg-[#EDD2A2]/40"
                      : "text-[#F8F7E6] hover:text-[#84CDA7] hover:bg-[#F8F7E6]/10"
                  }`}
                >
                  {mobileOpen ? (
                    <X className="w-4 h-4" />
                  ) : (
                    <Menu className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* MOBILE EXPANDABLE MENU */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className={`lg:hidden pointer-events-auto mt-2.5 max-w-md mx-auto rounded-3xl ${shellSurfaceClass} backdrop-blur-xl transition-colors duration-500`}
              >
                <div className="rounded-3xl p-3.5 space-y-1.5">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-2 rounded-2xl text-xs font-heading font-bold transition-colors ${
                      pathname === "/"
                        ? "bg-[#84CDA7] text-[#152B23]"
                        : isLightTheme
                        ? "text-[#152B23] hover:bg-[#EDD2A2]/35"
                        : "text-[#F8F7E6] hover:bg-[#F8F7E6]/10 hover:text-[#84CDA7]"
                    }`}
                  >
                    Home
                  </Link>

                  <div
                    className={`px-4 py-2 rounded-2xl space-y-1 transition-colors ${
                      isLightTheme ? "bg-[#EDD2A2]/30" : "bg-[#F8F7E6]/[0.06]"
                    }`}
                  >
                    <p
                      className={`text-[11px] font-bold uppercase tracking-wider ${
                        isLightTheme ? "text-[#A54C2E]" : "text-[#EDD2A2]"
                      }`}
                    >
                      Schools
                    </p>
                    {schoolDropdownItems.map((school) => (
                      <Link
                        key={school.href + school.label}
                        href={school.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block py-1 text-xs transition-colors ${
                          isLightTheme
                            ? "text-[#152B23] hover:text-[#A54C2E]"
                            : "text-[#F8F7E6] hover:text-[#84CDA7]"
                        }`}
                      >
                        {school.label}
                      </Link>
                    ))}
                  </div>

                  <Link
                    href="/about"
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-2 rounded-2xl text-xs font-heading font-bold transition-colors ${
                      pathname === "/about"
                        ? "bg-[#84CDA7] text-[#152B23]"
                        : isLightTheme
                        ? "text-[#152B23] hover:bg-[#EDD2A2]/35"
                        : "text-[#F8F7E6] hover:bg-[#F8F7E6]/10 hover:text-[#84CDA7]"
                    }`}
                  >
                    About
                  </Link>

                  {/* <Link
                    href="/gallery"
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-2 rounded-2xl text-xs font-heading font-bold transition-colors ${
                      pathname.startsWith("/gallery")
                        ? "bg-[#84CDA7] text-[#152B23]"
                        : isLightTheme
                        ? "text-[#152B23] hover:bg-[#EDD2A2]/35"
                        : "text-[#F8F7E6] hover:bg-[#F8F7E6]/10 hover:text-[#84CDA7]"
                    }`}
                  >
                    Gallery
                  </Link> */}

                  <Link
                    href="/blogs"
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-2 rounded-2xl text-xs font-heading font-bold transition-colors ${
                      pathname.startsWith("/blogs")
                        ? "bg-[#84CDA7] text-[#152B23]"
                        : isLightTheme
                        ? "text-[#152B23] hover:bg-[#EDD2A2]/35"
                        : "text-[#F8F7E6] hover:bg-[#F8F7E6]/10 hover:text-[#84CDA7]"
                    }`}
                  >
                    Insights
                  </Link>

                  <Link
                    href="/careers"
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-2 rounded-2xl text-xs font-heading font-bold transition-colors ${
                      pathname.startsWith("/careers")
                        ? "bg-[#84CDA7] text-[#152B23]"
                        : isLightTheme
                        ? "text-[#152B23] hover:bg-[#EDD2A2]/35"
                        : "text-[#F8F7E6] hover:bg-[#F8F7E6]/10 hover:text-[#84CDA7]"
                    }`}
                  >
                    Careers
                  </Link>

                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-2 rounded-2xl text-xs font-heading font-bold transition-colors ${
                      pathname === "/contact"
                        ? "bg-[#84CDA7] text-[#152B23]"
                        : isLightTheme
                        ? "text-[#152B23] hover:bg-[#EDD2A2]/35"
                        : "text-[#F8F7E6] hover:bg-[#F8F7E6]/10 hover:text-[#84CDA7]"
                    }`}
                  >
                    Contact
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </LayoutGroup>
    </MotionConfig>
  );
}