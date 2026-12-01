"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";

const schoolDropdownItems = [
  {
    label: "School of Tech & Engineering",
    meta: "Practical Lab & Hybrid",
    href: "/courses/full-stack-development",
  },
  {
    label: "School of Finance & Commerce",
    meta: "Manjeri Campus • Applied",
    href: "/courses/applied-finance-accounting",
  },
  {
    label: "School of Management & Analytics",
    meta: "Operations & Career Track",
    href: "/courses/data-analytics-ai",
  },
  {
    label: "All Schools & Courses",
    meta: "Compare all tracks",
    href: "/courses",
  },
];

const springGlide = {
  type: "spring" as const,
  stiffness: 280,
  damping: 28,
  mass: 0.85,
};

const railTrainSpring = {
  type: "spring" as const,
  stiffness: 400,
  damping: 32,
  mass: 0.8,
};

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [schoolsOpen, setSchoolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState("/images/logo.png");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const renderLogo = () => (
    <Link
      href="/"
      aria-label="Zeelead Home"
      className="inline-flex items-center px-3 py-1.5 rounded-full font-heading text-xs font-extrabold tracking-tight text-white hover:text-[#82f525] transition-colors whitespace-nowrap shrink-0"
    >
      {logoSrc ? (
        <img
          src={logoSrc}
          alt="Zeelead Logo"
          onError={() => setLogoSrc("")}
          className="h-4 w-auto object-contain"
        />
      ) : (
        <span className="lowercase">zeelead</span>
      )}
    </Link>
  );

  const renderEnquireNow = () => (
    <div className="lg:zeelead-nav-border rounded-full inline-flex shrink-0">
      <Link
        href="/contact"
        className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-full text-xs font-heading font-bold bg-[#82f525] hover:bg-[#96ff47] text-[#071A10] transition-colors whitespace-nowrap shrink-0"
      >
        Enquire Now
      </Link>
    </div>
  );

  return (
    <LayoutGroup>
      <header className="sticky top-3.5 z-50 w-full px-3 sm:px-6 lg:px-8 pointer-events-none">
        {/* Animated Gradient Border + Weight & Glow Shadow (Desktop) */}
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
              box-shadow: 0 0 10px rgba(130, 245, 37, 0.35),
                0 8px 20px rgba(7, 26, 16, 0.25);
            }
            50% {
              padding: 2.5px;
              box-shadow: 0 0 18px rgba(130, 245, 37, 0.72),
                0 12px 28px rgba(7, 26, 16, 0.38);
            }
          }
          .zeelead-nav-border {
            padding: 1.5px;
            background-image: linear-gradient(
              120deg,
              #16a34a 0%,
              #82f525 35%,
              #b8ff66 50%,
              #82f525 65%,
              #16a34a 100%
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
          <div className="justify-self-start">
            {isScrolled && (
              <motion.div
                layoutId="zeelead-nav-logo"
                transition={springGlide}
                className="pointer-events-auto rounded-full zeelead-nav-border"
              >
                <div className="bg-[#0B0F0C]/95 backdrop-blur-xl rounded-full px-1.5 py-3 flex items-center">
                  {renderLogo()}
                </div>
              </motion.div>
            )}
          </div>

          {/* Center Main Navigation Capsule */}
          <motion.div
            layout
            transition={springGlide}
            className="justify-self-center pointer-events-auto rounded-full zeelead-nav-border"
          >
            <nav
              aria-label="Primary Navigation"
              className="flex items-center gap-2 bg-[#0B0F0C]/95 backdrop-blur-xl text-white rounded-full px-3 py-1"
            >
              {!isScrolled && (
                <motion.div
                  layoutId="zeelead-nav-logo"
                  transition={springGlide}
                  className="flex items-center gap-1.5"
                >
                  {renderLogo()}
                  <span className="h-4 w-px bg-[#82f525]/30 mx-1" />
                </motion.div>
              )}

              <div className="relative flex items-center gap-2">
                <Link
                  href="/"
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-heading font-bold transition-colors whitespace-nowrap ${
                    pathname === "/"
                      ? "text-[#071A10]"
                      : "text-white hover:text-[#82f525]"
                  }`}
                >
                  {pathname === "/" && (
                    <motion.span
                      layoutId="nav-rail-indicator"
                      transition={railTrainSpring}
                      className="absolute inset-0 rounded-full bg-[#82f525] shadow-[0_0_12px_rgba(130,245,37,0.45)] -z-10"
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
                    className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-heading font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      isSchoolsActive || schoolsOpen
                        ? "text-[#071A10]"
                        : "text-white hover:text-[#82f525]"
                    }`}
                  >
                    {(isSchoolsActive || schoolsOpen) && (
                      <motion.span
                        layoutId="nav-rail-indicator"
                        transition={railTrainSpring}
                        className="absolute inset-0 rounded-full bg-[#82f525] shadow-[0_0_12px_rgba(130,245,37,0.45)] -z-10"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1">
                      <span>Schools</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-200 ${
                          schoolsOpen ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>

                  {schoolsOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-76 z-50">
                      <div className="bg-[#12241D]/98 backdrop-blur-xl text-white border border-[#82f525]/40 rounded-2xl p-1.5 shadow-lg space-y-0.5">
                        {schoolDropdownItems.map((school) => (
                          <Link
                            key={school.href + school.label}
                            href={school.href}
                            onClick={() => setSchoolsOpen(false)}
                            className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#193329] transition-colors group"
                          >
                            <div>
                              <p className="text-xs font-heading font-semibold text-white group-hover:text-[#82f525] transition-colors">
                                {school.label}
                              </p>
                              <p className="text-[11px] text-white/65 mt-0.5">
                                {school.meta}
                              </p>
                            </div>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#82f525]/60 group-hover:text-[#82f525] shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <Link
                  href="/about"
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-heading font-bold transition-colors whitespace-nowrap ${
                    pathname === "/about"
                      ? "text-[#071A10]"
                      : "text-white hover:text-[#82f525]"
                  }`}
                >
                  {pathname === "/about" && (
                    <motion.span
                      layoutId="nav-rail-indicator"
                      transition={railTrainSpring}
                      className="absolute inset-0 rounded-full bg-[#82f525] shadow-[0_0_12px_rgba(130,245,37,0.45)] -z-10"
                    />
                  )}
                  <span className="relative z-10">About</span>
                </Link>

                <Link
                  href="/blogs"
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-heading font-bold transition-colors whitespace-nowrap ${
                    pathname.startsWith("/blogs")
                      ? "text-[#071A10]"
                      : "text-white hover:text-[#82f525]"
                  }`}
                >
                  {pathname.startsWith("/blogs") && (
                    <motion.span
                      layoutId="nav-rail-indicator"
                      transition={railTrainSpring}
                      className="absolute inset-0 rounded-full bg-[#82f525] shadow-[0_0_12px_rgba(130,245,37,0.45)] -z-10"
                    />
                  )}
                  <span className="relative z-10">Blogs</span>
                </Link>

                <Link
                  href="/contact"
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-heading font-bold transition-colors whitespace-nowrap ${
                    pathname === "/contact"
                      ? "text-[#071A10]"
                      : "text-white hover:text-[#82f525]"
                  }`}
                >
                  {pathname === "/contact" && (
                    <motion.span
                      layoutId="nav-rail-indicator"
                      transition={railTrainSpring}
                      className="absolute inset-0 rounded-full bg-[#82f525] shadow-[0_0_12px_rgba(130,245,37,0.45)] -z-10"
                    />
                  )}
                  <span className="relative z-10">Contact</span>
                </Link>
              </div>

              {!isScrolled && (
                <motion.div
                  layoutId="zeelead-nav-enquire"
                  transition={springGlide}
                  className="flex items-center gap-1.5"
                >
                  <span className="h-4 w-px bg-[#82f525]/30 mx-1" />
                  {renderEnquireNow()}
                </motion.div>
              )}
            </nav>
          </motion.div>

          {/* Right Departed Enquire Now Pill */}
          <div className="justify-self-end">
            {isScrolled && (
              <motion.div
                layoutId="zeelead-nav-enquire"
                transition={springGlide}
                className="pointer-events-auto rounded-full flex items-center"
              >
                {renderEnquireNow()}
              </motion.div>
            )}
          </div>
        </div>

        {/* MOBILE & TABLET BAR (No border effect on small screens) */}
        <div className="lg:hidden pointer-events-auto max-w-xl mx-auto rounded-full shadow-lg">
          <div className="flex items-center justify-between gap-3 bg-[#0B0F0C]/95 backdrop-blur-xl text-white rounded-full px-3.5 py-1.5">
            {renderLogo()}

            <div className="flex items-center gap-2.5">
              {renderEnquireNow()}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle Menu"
                className="p-1.5 rounded-full text-white hover:text-[#82f525] hover:bg-white/10 transition-colors"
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

        {/* MOBILE EXPANDABLE MENU (No border effect on small screens) */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="lg:hidden pointer-events-auto mt-2.5 max-w-md mx-auto rounded-3xl bg-[#0B0F0C]/95 backdrop-blur-xl text-white shadow-xl"
            >
              <div className="rounded-3xl p-3.5 space-y-1.5">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-2 rounded-2xl text-xs font-heading font-bold transition-colors ${
                    pathname === "/"
                      ? "bg-[#82f525] text-[#071A10]"
                      : "text-white hover:bg-white/10 hover:text-[#82f525]"
                  }`}
                >
                  Home
                </Link>

                <div className="px-4 py-2 rounded-2xl bg-[#152B23]/70 space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#82f525]">
                    Schools
                  </p>
                  {schoolDropdownItems.map((school) => (
                    <Link
                      key={school.href + school.label}
                      href={school.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1 text-xs text-white hover:text-[#82f525]"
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
                      ? "bg-[#82f525] text-[#071A10]"
                      : "text-white hover:bg-white/10 hover:text-[#82f525]"
                  }`}
                >
                  About
                </Link>

                <Link
                  href="/blogs"
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-2 rounded-2xl text-xs font-heading font-bold transition-colors ${
                    pathname.startsWith("/blogs")
                      ? "bg-[#82f525] text-[#071A10]"
                      : "text-white hover:bg-white/10 hover:text-[#82f525]"
                  }`}
                >
                  Blogs
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-2 rounded-2xl text-xs font-heading font-bold transition-colors ${
                    pathname === "/contact"
                      ? "bg-[#82f525] text-[#071A10]"
                      : "text-white hover:bg-white/10 hover:text-[#82f525]"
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
  );
}