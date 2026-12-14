import type { Metadata } from "next";
import { CampusGallery } from "@/components/gallery/CampusGallery";

export const metadata: Metadata = {
  title: "Campus Gallery | zeelead — Institute of Advanced Learning",
  description:
    "Explore classrooms, practical labs, events, festivals, and student campus life at Zeelead Institute of Advanced Learning, Manjeri.",
};

export default function GalleryPage() {
  return <CampusGallery />;
}