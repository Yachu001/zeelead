import { fetchSiteSettings } from "@/lib/sanity/queries";
import { resolveSiteSettings } from "@/lib/siteSettings";
import ContactPageClient from "@/components/contact/ContactPageClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function ContactPage() {
  const rawSettings = await fetchSiteSettings();
  const siteSettings = resolveSiteSettings(rawSettings);

  return <ContactPageClient siteSettings={siteSettings} />;
}