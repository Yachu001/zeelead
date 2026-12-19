"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import FloatingCourseCalendar from "@/components/layout/FloatingCourseCalendar";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import type { CourseCalendarConfig } from "@/data/courseCalendarData";
import type { ResolvedSiteSettings } from "@/lib/siteSettings";

export function LayoutShell({
  children,
  calendarConfig,
  siteSettings,
}: {
  children: React.ReactNode;
  calendarConfig?: CourseCalendarConfig;
  siteSettings?: ResolvedSiteSettings;
}) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith("/studio");

  if (isStudio) {
    return (
      <div className="min-h-screen w-full overflow-x-clip">
        <div className="-mt-3">{children}</div>
      </div>
    );
  }

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 -mt-16">{children}</main>
      <FloatingWhatsApp whatsappHref={siteSettings?.whatsappHref} />
      <FloatingCourseCalendar config={calendarConfig} />
      <Footer siteSettings={siteSettings} />
    </>
  );
}