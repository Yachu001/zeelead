import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import FloatingCourseCalendar from "@/components/layout/FloatingCourseCalendar";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "zeelead | Institute of Advanced Learning — Manjeri",
  description:
    "Practical offline career courses in Mobile & Laptop Service Technician, Finance, and Management & Administration at Zeelead, Manjeri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${dmSans.variable}`}>
      <body className="font-sans bg-cream text-forest antialiased flex flex-col min-h-screen">
        <ScrollToTop />
        <Navbar />
        <main className="flex-1 -mt-16">{children}</main>
        <FloatingWhatsApp />
        <FloatingCourseCalendar />
        <Footer />
      </body>
    </html>
  );
}