import type { SanitySiteSettings } from "@/lib/sanity/queries";

export interface ResolvedSiteSettings {
  intakeOpen: boolean;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
  whatsappHref: string;
  email: string;
  emailHref: string;
  address: string;
  mapUrl: string;
  mapEmbedUrl: string;
  workingDays: string;
  workingHours: string;
  workingScheduleLabel: string;
  saturdayHours: string;
  sundayNote: string;
  socials: {
    facebook: string;
    instagram: string;
    linkedin: string;
    youtube: string;
    x: string;
  };
}

const DEFAULT_MAP_EMBED =
  "https://www.openstreetmap.org/export/embed.html?bbox=76.105%2C11.105%2C76.135%2C11.132&layer=mapnik&marker=11.1185%2C76.1199";

export function resolveSiteSettings(
  raw?: SanitySiteSettings | null
): ResolvedSiteSettings {
  const phoneDisplay = (raw?.phone || "").trim();
  const phoneDigits = phoneDisplay.replace(/[^\d+]/g, "");
  const phoneHref = `tel:${phoneDigits || ""}`;

  const whatsappRaw = (raw?.whatsapp || phoneDisplay).replace(/\D/g, "");
  const whatsappDigits = whatsappRaw || "";
  const whatsappHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    "Hi Zeelead! I would like to connect with the admissions team."
  )}`;

  const email = (raw?.email || "admissions@zeelead.in").trim();
  const workingDays = (raw?.workingDays || "Mon – Fri").trim();
  const workingHours = (raw?.workingHours || "9:30 AM – 5:00 PM").trim();

  return {
    intakeOpen: typeof raw?.intakeOpen === "boolean" ? raw.intakeOpen : false,
    phoneDisplay,
    phoneHref,
    whatsappDigits,
    whatsappHref,
    email,
    emailHref: `mailto:${email}`,
    address: (
      raw?.address ||
      "CH Bypass Junction, Manjeri, Malappuram, Kerala"
    ).trim(),
    mapUrl: (
      raw?.mapUrl ||
      "https://maps.google.com/?q=11.1185,76.1199"
    ).trim(),
    mapEmbedUrl: (raw?.mapEmbedUrl || DEFAULT_MAP_EMBED).trim(),
    workingDays,
    workingHours,
    workingScheduleLabel: `${workingDays} ${workingHours}`,
    saturdayHours: (raw?.saturdayHours || "9:30 AM – 2:00 PM").trim(),
    sundayNote: (raw?.sundayNote || "By Appointment").trim(),
    socials: {
      facebook: (raw?.facebook || "").trim(),
      instagram: (raw?.instagram || "").trim(),
      linkedin: (raw?.linkedin || "").trim(),
      youtube: (raw?.youtube || "").trim(),
      x: (raw?.xUrl || "").trim(),
    },
  };
}