"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import FloatingCourseCalendar from "@/components/layout/FloatingCourseCalendar";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith("/studio");

  if (isStudio) {
    return (
      <div className="min-h-screen w-full overflow-x-clip">
        {/* Adjust -mt-3 / -mt-4 / -mt-6 to control how much of Studio's top bar is tucked */}
        <div className="-mt-3">{children}</div>
      </div>
    );
  }

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 -mt-16">{children}</main>
      <FloatingWhatsApp />
      <FloatingCourseCalendar />
      <Footer />
    </>
  );
}