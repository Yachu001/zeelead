import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import { LayoutShell } from "@/components/layout/LayoutShell";
import { getLiveCourseCalendarConfig } from "@/lib/sanity/getCalendarConfig";
import { fetchSiteSettings } from "@/lib/sanity/queries";
import { resolveSiteSettings } from "@/lib/siteSettings";

export const dynamic = "force-dynamic";
export const revalidate = 0;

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [calendarConfig, rawSiteSettings] = await Promise.all([
    getLiveCourseCalendarConfig(),
    fetchSiteSettings(),
  ]);
  const siteSettings = resolveSiteSettings(rawSiteSettings);

  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${dmSans.variable}`}>
      <body className="font-sans bg-cream text-forest antialiased flex flex-col min-h-screen">
        <LayoutShell calendarConfig={calendarConfig} siteSettings={siteSettings}>
          {children}
        </LayoutShell>
      </body>
    </html>
  );
}