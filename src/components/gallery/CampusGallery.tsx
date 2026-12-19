"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  CalendarHeart,
  ChevronLeft,
  ChevronRight,
  Expand,
  ImageOff,
  MapPin,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { urlFor } from "@/lib/sanity/image";
import type { SanityGalleryItem } from "@/lib/sanity/queries";

export interface GalleryPhotoItem {
  id: string;
  caption: string;
  subtitle?: string;
  src: string;
  categoryId: string;
  categoryName: string;
  featured?: boolean;
}

export interface GalleryCategorySection {
  id: string;
  name: string;
  intro: string;
  tag: string;
  photos: {
    caption: string;
    subtitle?: string;
    src: string;
    featured?: boolean;
  }[];
}

const CATEGORY_META: {
  id: "infrastructure" | "events" | "festivals" | "campus-life";
  name: string;
  tag: string;
  intro: string;
}[] = [
  {
    id: "infrastructure",
    name: "Infrastructure",
    tag: "01 • Learning Spaces",
    intro: "Classrooms and labs where you practise every day",
  },
  {
    id: "events",
    name: "Events",
    tag: "02 • Campus Programmes",
    intro: "Workshops, seminars and student programmes",
  },
  {
    id: "festivals",
    name: "Festivals",
    tag: "03 • Cultural Harmony",
    intro: "Celebrating together through the year",
  },
  {
    id: "campus-life",
    name: "Campus life",
    tag: "04 • Everyday Moments",
    intro: "Sports, clubs and everyday moments",
  },
];

// Replace `src` values with your local paths inside `public/images/gallery/...`
const GALLERY_SECTIONS: GalleryCategorySection[] = [
  {
    id: "infrastructure",
    name: "Infrastructure",
    tag: "01 • Learning Spaces",
    intro: "Classrooms and labs where you practise every day",
    photos: [
      {
        caption: "Smart classroom",
        subtitle: "Interactive digital boards & focused seating",
        src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
        featured: true,
      },
      {
        caption: "Computer lab",
        subtitle: "High-speed systems for accounting & software drills",
        src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
      },
      {
        caption: "Library",
        subtitle: "Quiet reference & self-study reading zone",
        src: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
      },
      {
        caption: "Training workshop",
        subtitle: "Hands-on hardware & diagnostics service benches",
        src: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80",
      },
      {
        caption: "Seminar hall",
        subtitle: "Presentations, reviews & guest sessions",
        src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
      },
      {
        caption: "Cafeteria",
        subtitle: "Relaxed break space between practical sessions",
        src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "events",
    name: "Events",
    tag: "02 • Campus Programmes",
    intro: "Workshops, seminars and student programmes",
    photos: [
      {
        caption: "Annual day",
        subtitle: "Celebrating student milestones & achievements",
        src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
        featured: true,
      },
      {
        caption: "Tech workshop",
        subtitle: "Live hardware teardowns & diagnostic bootcamps",
        src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
      },
      {
        caption: "Guest lecture",
        subtitle: "Industry practitioners sharing real career insights",
        src: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "festivals",
    name: "Festivals",
    tag: "03 • Cultural Harmony",
    intro: "Celebrating together through the year",
    photos: [
      {
        caption: "Onam",
        subtitle: "Pookkalam, traditional attire & campus feast",
        src: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
        featured: true,
      },
      {
        caption: "Holi",
        subtitle: "Harvest celebration & cultural activities",
        src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
      },
      {
        caption: "Christmas",
        subtitle: "Carols, décor & year-end student gathering",
        src: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1200&q=80",
      },
      {
        caption: "Eid",
        subtitle: "Festive warmth, sweets & togetherness on campus",
        src: "https://images.unsplash.com/photo-1564121211835-e88c852648ab?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    id: "campus-life",
    name: "Campus life",
    tag: "04 • Everyday Moments",
    intro: "Sports, clubs and everyday moments",
    photos: [
      {
        caption: "Sports day",
        subtitle: "Team spirit, athletics & friendly tournaments",
        src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80",
        featured: true,
      },
      {
        caption: "Study groups",
        subtitle: "Peer collaboration & mentor-assisted revision",
        src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
      },
      {
        caption: "Industrial visit",
        subtitle: "On-site exposure to real workplaces & service centers",
        src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
];

// Hero mosaic images (3 photos matching your HTML mosaic layout)
const HERO_MOSAIC = [
  {
    src: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85",
    label: "Hands-On Practical Labs",
  },
  {
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=85",
    label: "Collaborative Cohorts",
  },
  {
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85",
    label: "Events & Celebrations",
  },
];

const CATEGORY_ICONS: Record<string, typeof Building2> = {
  infrastructure: Building2,
  events: Sparkles,
  festivals: CalendarHeart,
  "campus-life": Users,
};

function resolveGalleryImageUrl(source: unknown): string {
  if (!source) return "";
  if (typeof source === "string") return source;
  try {
    return urlFor(source)?.width(1400).height(1050).url() || "";
  } catch {
    return "";
  }
}

function normalizeCategoryId(raw?: string): string {
  const normalized = (raw || "").trim().toLowerCase().replace(/\s+/g, "-");
  if (normalized === "campuslife" || normalized === "campus_life") {
    return "campus-life";
  }
  return normalized || "infrastructure";
}

function buildSectionsFromCmsItems(
  items: SanityGalleryItem[]
): GalleryCategorySection[] {
  const visibleItems = items.filter((item) => item.isVisible !== false);

  return CATEGORY_META.map((meta) => {
    const matching = visibleItems
      .filter((item) => normalizeCategoryId(item.categoryId) === meta.id)
      .sort((a, b) => {
        const orderA =
          typeof a.categoryOrder === "number"
            ? a.categoryOrder
            : typeof a.order === "number"
              ? a.order
              : 999;
        const orderB =
          typeof b.categoryOrder === "number"
            ? b.categoryOrder
            : typeof b.order === "number"
              ? b.order
              : 999;
        if (orderA !== orderB) return orderA - orderB;
        return (b._createdAt || "").localeCompare(a._createdAt || "");
      });

    return {
      id: meta.id,
      name: meta.name,
      tag: meta.tag,
      intro: meta.intro,
      photos: matching
        .map((doc) => ({
          caption: doc.caption?.trim() || "Campus Moment",
          subtitle: doc.subtitle?.trim() || undefined,
          src: resolveGalleryImageUrl(doc.image),
          featured: Boolean(doc.featured),
        }))
        .filter((p) => Boolean(p.src)),
    };
  });
}

export interface CampusGalleryProps {
  items?: SanityGalleryItem[];
  sections?: GalleryCategorySection[];
}

export function CampusGallery({ items, sections }: CampusGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const gallerySections: GalleryCategorySection[] = useMemo(() => {
    if (sections) return sections;
    if (items !== undefined) return buildSectionsFromCmsItems(items);
    return GALLERY_SECTIONS;
  }, [items, sections]);

  // Flatten all items for unified lightbox next/prev navigation
  const allPhotos: GalleryPhotoItem[] = useMemo(
    () =>
      gallerySections.flatMap((section) =>
        section.photos.map((photo, idx) => ({
          id: `${section.id}-${idx}`,
          caption: photo.caption,
          subtitle: photo.subtitle,
          src: photo.src,
          categoryId: section.id,
          categoryName: section.name,
          featured: photo.featured,
        }))
      ),
    [gallerySections]
  );

  const visibleSections =
    activeFilter === "all"
      ? gallerySections
      : gallerySections.filter((sec) => sec.id === activeFilter);

  const openLightbox = (categoryId: string, caption: string) => {
    const foundIdx = allPhotos.findIndex(
      (item) => item.categoryId === categoryId && item.caption === caption
    );
    if (foundIdx !== -1) setLightboxIndex(foundIdx);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || allPhotos.length === 0
        ? null
        : (prev - 1 + allPhotos.length) % allPhotos.length
    );
  }, [allPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null || allPhotos.length === 0
        ? null
        : (prev + 1) % allPhotos.length
    );
  }, [allPhotos.length]);

  // Keyboard support (Escape, ArrowLeft, ArrowRight) + body scroll lock
  useEffect(() => {
    if (lightboxIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightboxIndex !== null ? allPhotos[lightboxIndex] : null;

  return (
    <div className="min-h-screen bg-[#F8F7E6] text-[#152B23]">
      {/* 1. HERO SECTION (Timber Green Dark Theme for Navbar Contrast) */}
      <header
        data-navbar-theme="dark"
        className="relative overflow-hidden bg-[#152B23] text-[#F8F7E6] pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-[#84CDA7]/15"
      >
        {/* Subtle Architectural Radial Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#84CDA7]/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-0 w-[28rem] h-[28rem] rounded-full bg-[#EDD2A2]/10 blur-[130px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1D3A2F] border border-[#84CDA7]/30 text-xs font-bold uppercase tracking-wider text-[#84CDA7]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Zeelead Campus • Manjeri</span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#F8F7E6]">
                Life on our{" "}
                <span className="inline-block text-[#EDD2A2]">campus</span>
              </h1>

              <p className="text-base sm:text-lg text-[#F8F7E6]/80 max-w-xl leading-relaxed">
                See where you’ll learn, what we celebrate and the people you’ll
                share it with.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#gallery-sections"
                  onClick={() => setActiveFilter("all")}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EDD2A2] hover:bg-[#84CDA7] text-[#152B23] font-heading font-bold text-sm transition-colors shadow-lg"
                >
                  <span>Explore the gallery</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-[#F8F7E6]/20 text-[#F8F7E6] font-heading font-semibold text-sm transition-colors"
                >
                  <span>Book a campus visit</span>
                </Link>
              </div>

              {/* Compact Quick Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#F8F7E6]/10 max-w-md">
                <div>
                  <p className="font-heading text-2xl font-extrabold text-[#84CDA7]">
                    04
                  </p>
                  <p className="text-xs text-[#F8F7E6]/70">Campus Spaces</p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-extrabold text-[#EDD2A2]">
                    {allPhotos.length}+
                  </p>
                  <p className="text-xs text-[#F8F7E6]/70">Captured Moments</p>
                </div>
                <div>
                  <p className="font-heading text-2xl font-extrabold text-[#F8F7E6]">
                    100%
                  </p>
                  <p className="text-xs text-[#F8F7E6]/70">Practical Labs</p>
                </div>
              </div>
            </motion.div>

            {/* Right 3-Photo Asymmetric Mosaic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="grid grid-cols-12 grid-rows-2 gap-3 sm:gap-4 h-[320px] sm:h-[420px]">
                {/* Primary Tall Tile */}
                <div className="group relative col-span-7 row-span-2 rounded-3xl overflow-hidden border border-[#F8F7E6]/15 bg-[#1D3A2F] shadow-2xl">
                  <img
                    src={HERO_MOSAIC[0].src}
                    alt={HERO_MOSAIC[0].label}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#152B23]/90 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 right-4 inline-flex items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-[#152B23]/80 backdrop-blur-md border border-[#F8F7E6]/15 text-xs font-semibold text-[#F8F7E6]">
                    <span>{HERO_MOSAIC[0].label}</span>
                    <span className="w-2 h-2 rounded-full bg-[#84CDA7]" />
                  </span>
                </div>

                {/* Top Right Tile */}
                <div className="group relative col-span-5 row-span-1 rounded-3xl overflow-hidden border border-[#F8F7E6]/15 bg-[#1D3A2F] shadow-xl">
                  <img
                    src={HERO_MOSAIC[1].src}
                    alt={HERO_MOSAIC[1].label}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#152B23]/85 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 right-3 text-[11px] font-semibold text-[#F8F7E6] truncate">
                    {HERO_MOSAIC[1].label}
                  </span>
                </div>

                {/* Bottom Right Tile */}
                <div className="group relative col-span-5 row-span-1 rounded-3xl overflow-hidden border border-[#F8F7E6]/15 bg-[#1D3A2F] shadow-xl">
                  <img
                    src={HERO_MOSAIC[2].src}
                    alt={HERO_MOSAIC[2].label}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#152B23]/85 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 right-3 text-[11px] font-semibold text-[#EDD2A2] truncate">
                    {HERO_MOSAIC[2].label}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* 2. STICKY CATEGORY FILTER & SECTION NAVIGATION BAR */}
      <nav
        aria-label="Gallery sections"
        data-navbar-theme="light"
        className="sticky top-16 z-30 bg-[#F8F7E6]/90 backdrop-blur-xl border-b border-[#C8A065]/35"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-heading font-bold transition-all cursor-pointer ${
                activeFilter === "all"
                  ? "bg-[#152B23] text-[#F8F7E6] shadow-sm"
                  : "bg-[#FFFDF7] text-[#152B23] border border-[#C8A065]/40 hover:border-[#152B23]"
              }`}
            >
              All Moments ({allPhotos.length})
            </button>

            {gallerySections.map((section) => {
              const Icon = CATEGORY_ICONS[section.id] || Building2;
              const isSelected = activeFilter === section.id;

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(section.id);
                    const target = document.getElementById("gallery-sections");
                    target?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-heading font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#152B23] text-[#F8F7E6] shadow-sm"
                      : "bg-[#FFFDF7] text-[#152B23] border border-[#C8A065]/40 hover:border-[#152B23]"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      isSelected ? "text-[#84CDA7]" : "text-[#A54C2E]"
                    }`}
                  />
                  <span>{section.name}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                      isSelected
                        ? "bg-[#84CDA7]/20 text-[#84CDA7]"
                        : "bg-[#F8F7E6] text-[#152B23]/70"
                    }`}
                  >
                    {section.photos.length}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="hidden md:inline-block text-xs font-medium text-[#152B23]/65 shrink-0">
            Click any photo to view full screen
          </span>
        </div>
      </nav>

      {/* 3. GALLERY SECTIONS */}
      <main
        id="gallery-sections"
        data-navbar-theme="light"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-20"
      >
        {visibleSections.map((section) => {
          const SectionIcon = CATEGORY_ICONS[section.id] || Building2;

          return (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-36 space-y-7"
            >
              {/* Section Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#C8A065]/35 pb-5">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A54C2E]">
                    <SectionIcon className="w-3.5 h-3.5" />
                    <span>{section.tag}</span>
                  </div>
                  <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#152B23]">
                    {section.name}
                  </h2>
                  <p className="text-sm sm:text-base text-[#152B23]/75">
                    {section.intro}
                  </p>
                </div>

                <span className="inline-flex items-center self-start sm:self-auto px-3 py-1 rounded-full bg-[#FFFDF7] border border-[#C8A065]/40 text-xs font-bold text-[#152B23]">
                  {section.photos.length}{" "}
                  {section.photos.length === 1 ? "Photo" : "Photos"}
                </span>
              </div>

              {section.photos.length === 0 ? (
                <div className="rounded-3xl bg-[#FFFDF7] border border-[#C8A065]/40 px-6 py-12 text-center space-y-2">
                  <div className="mx-auto w-11 h-11 rounded-2xl bg-[#152B23]/5 border border-[#C8A065]/35 flex items-center justify-center text-[#A54C2E]">
                    <ImageOff className="w-5 h-5" />
                  </div>
                  <p className="font-heading text-base sm:text-lg font-extrabold text-[#152B23]">
                    Currently no images available in this category
                  </p>
                  <p className="text-xs sm:text-sm text-[#152B23]/70">
                    Check back soon or switch to another campus category above.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {section.photos.map((photo, idx) => {
                    const isFeatured =
                      Boolean(photo.featured) && section.photos.length >= 4;

                    return (
                      <motion.button
                        key={`${section.id}-${photo.caption}-${idx}`}
                        type="button"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.45,
                          delay: Math.min(idx * 0.06, 0.24),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        onClick={() => openLightbox(section.id, photo.caption)}
                        className={`group relative text-left rounded-3xl overflow-hidden bg-[#FFFDF7] border border-[#C8A065]/35 hover:border-[#152B23] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer ${
                          isFeatured ? "sm:col-span-2 lg:col-span-2" : ""
                        }`}
                      >
                        {/* Photo Container */}
                        <div
                          className={`relative w-full overflow-hidden bg-[#152B23] ${
                            isFeatured ? "aspect-[16/9]" : "aspect-[4/3]"
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt={photo.caption}
                            loading="lazy"
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          />

                          {/* Hover Dark Gradient + Expand Pill */}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#152B23]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                          <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#152B23]/80 backdrop-blur-md border border-[#F8F7E6]/20 text-[#F8F7E6] flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                            <Expand className="w-4 h-4" />
                          </span>
                        </div>

                        {/* Caption Bar */}
                        <div className="p-4 sm:p-5 flex items-center justify-between gap-3 bg-[#FFFDF7]">
                          <div className="min-w-0">
                            <h3 className="font-heading text-base sm:text-lg font-extrabold text-[#152B23] group-hover:text-[#A54C2E] transition-colors truncate">
                              {photo.caption}
                            </h3>
                            {photo.subtitle && (
                              <p className="text-xs text-[#152B23]/70 mt-0.5 truncate">
                                {photo.subtitle}
                              </p>
                            )}
                          </div>

                          <span className="w-8 h-8 rounded-full bg-[#F8F7E6] group-hover:bg-[#152B23] text-[#152B23] group-hover:text-[#84CDA7] flex items-center justify-center shrink-0 transition-colors">
                            <ArrowUpRight className="w-4 h-4" />
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </main>

      {/* 4. CLOSING FOOTER CTA SECTION (Matches Your HTML Footer CTA) */}
      <section
        data-navbar-theme="dark"
        className="bg-[#152B23] text-[#F8F7E6] py-16 lg:py-20 border-t border-[#84CDA7]/20"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1D3A2F] border border-[#84CDA7]/30 text-xs font-bold uppercase tracking-wider text-[#84CDA7]">
            <MapPin className="w-3.5 h-3.5" />
            <span>JSS Building, CH Bypass Junction, Manjeri</span>
          </span>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F8F7E6]">
            Come see it in person
          </h2>

          <p className="text-sm sm:text-base text-[#F8F7E6]/80 max-w-xl mx-auto leading-relaxed">
            Walk through our labs, meet our instructors, and experience the
            Zeelead campus environment before choosing your track.
          </p>

          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#EDD2A2] hover:bg-[#84CDA7] text-[#152B23] font-heading font-bold text-sm transition-colors shadow-lg"
            >
              <span>Book a campus visit</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. FULL-SCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#071A10]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-[#152B23] border border-[#84CDA7]/25 shadow-2xl"
            >
              {/* Top Lightbox Header */}
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#F8F7E6]/10">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#84CDA7]/15 text-[#84CDA7] text-[11px] font-bold uppercase tracking-wider">
                    {activePhoto.categoryName}
                  </span>
                  <span className="text-xs text-[#F8F7E6]/60">
                    {lightboxIndex + 1} / {allPhotos.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery preview"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#EDD2A2] text-[#F8F7E6] hover:text-[#152B23] text-xs font-heading font-bold transition-colors cursor-pointer"
                >
                  <span>Close</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Image Stage */}
              <div className="relative bg-[#0B1914] aspect-[16/10] max-h-[68vh] w-full flex items-center justify-center overflow-hidden">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.caption}
                  className="w-full h-full object-contain"
                />

                {/* Previous Button */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#152B23]/85 hover:bg-[#EDD2A2] text-[#F8F7E6] hover:text-[#152B23] border border-[#F8F7E6]/15 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Next Button */}
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#152B23]/85 hover:bg-[#EDD2A2] text-[#F8F7E6] hover:text-[#152B23] border border-[#F8F7E6]/15 flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Caption Footer */}
              <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#152B23]">
                <div>
                  <strong className="font-heading text-base sm:text-lg font-extrabold text-[#F8F7E6] block">
                    {activePhoto.caption}
                  </strong>
                  {activePhoto.subtitle && (
                    <p className="text-xs sm:text-sm text-[#F8F7E6]/75">
                      {activePhoto.subtitle}
                    </p>
                  )}
                </div>

                <span className="text-[11px] text-[#F8F7E6]/50">
                  Use ← → arrow keys to browse
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CampusGallery;