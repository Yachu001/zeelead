import { sanityClient, isSanityConfigured } from "./client";

export interface SanitySiteSettings {
  intakeOpen?: boolean;
  announcementActive?: boolean;
  announcementText?: string;
  announcementHref?: string;
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  mapEmbedUrl?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
  facebook?: string;
}

export interface SanityCourseBatchDoc {
  _id: string;
  batchId: string;
  school: "Technology" | "Finance" | "Management";
  courseName: string;
  startDate?: string;
  duration?: string;
  weeklyDays?: string;
  timing?: string;
  deliveryType?: "Offline" | "Online" | "Hybrid";
  location?: string;
  totalCapacity: number;
  highlights?: string[];
  isActive?: boolean;
}

export interface SanityJobOpening {
  _id: string;
  jobId?: string;
  title: string;
  department?: string;
  employmentType?: string;
  location?: string;
  experience?: string;
  summary?: string;
  responsibilities?: string[];
  qualifications?: string[];
  isOpen?: boolean;
}

export interface SanityTeamMember {
  _id: string;
  name: string;
  role?: string;
  department?: string;
  experience?: string;
  bio?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  photo?: any;
  showOnHome?: boolean;
  showOnAbout?: boolean;
  mentorTracks?: string[];
  order?: number;
}

export interface SanityBlogPost {
  _id: string;
  title: string;
  slug?: { current?: string };
  category?: string;
  categoryLabel?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  coverImage?: any;
  excerpt?: string;
  readTime?: string;
  publishedAt?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body?: any[];
}

export interface SanityGalleryItem {
  _id: string;
  caption: string;
  subtitle?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  image?: any;
  categoryId?: string;
  featured?: boolean;
  order?: number;
}

export async function fetchSiteSettings(): Promise<SanitySiteSettings | null> {
  if (!isSanityConfigured || !sanityClient) return null;
  try {
    return await sanityClient.fetch(
      `*[_type == "siteSettings"][0]`,
      {},
      { cache: "no-store" }
    );
  } catch {
    return null;
  }
}

export async function fetchActiveBatches(): Promise<SanityCourseBatchDoc[]> {
  if (!isSanityConfigured || !sanityClient) return [];
  try {
    return await sanityClient.fetch(
      `*[_type == "courseBatch" && isActive != false] | order(startDate asc)`,
      {},
      { cache: "no-store" }
    );
  } catch {
    return [];
  }
}

export async function fetchOpenJobs(): Promise<SanityJobOpening[]> {
  if (!isSanityConfigured || !sanityClient) return [];
  try {
    return await sanityClient.fetch(
      `*[_type == "jobOpening" && isOpen != false] | order(_createdAt desc)`,
      {},
      { next: { revalidate: 30 } }
    );
  } catch {
    return [];
  }
}

export async function fetchTeamMembers(): Promise<SanityTeamMember[]> {
  if (!isSanityConfigured || !sanityClient) return [];
  try {
    return await sanityClient.fetch(
      `*[_type == "teamMember"] | order(order asc, _createdAt asc)`,
      {},
      { next: { revalidate: 30 } }
    );
  } catch {
    return [];
  }
}

export async function fetchBlogPosts(): Promise<SanityBlogPost[]> {
  if (!isSanityConfigured || !sanityClient) return [];
  try {
    return await sanityClient.fetch(
      `*[_type == "blogPost"] | order(publishedAt desc, _createdAt desc)`,
      {},
      { next: { revalidate: 30 } }
    );
  } catch {
    return [];
  }
}

export async function fetchGalleryItems(): Promise<SanityGalleryItem[]> {
  if (!isSanityConfigured || !sanityClient) return [];
  try {
    return await sanityClient.fetch(
      `*[_type == "galleryItem"] | order(order asc, _createdAt desc)`,
      {},
      { next: { revalidate: 30 } }
    );
  } catch {
    return [];
  }
}