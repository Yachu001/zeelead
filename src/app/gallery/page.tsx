import type { Metadata } from "next";
import { CampusGallery } from "@/components/gallery/CampusGallery";
import { fetchGalleryItems } from "@/lib/sanity/queries";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Campus Gallery | zeelead — Institute of Advanced Learning",
  description:
    "Explore classrooms, practical labs, events, festivals, and student campus life at Zeelead Institute of Advanced Learning, Manjeri.",
};

export default async function GalleryPage() {
  const items = await fetchGalleryItems();

  return <CampusGallery items={items} />;
}