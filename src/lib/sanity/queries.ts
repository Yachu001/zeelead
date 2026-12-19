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
  mapUrl?: string;
  mapEmbedUrl?: string;
  workingDays?: string;
  workingHours?: string;
  saturdayHours?: string;
  sundayNote?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
  facebook?: string;
  xUrl?: string;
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
  category?: string;
  department?: string;
  employmentType?: string;
  mode?: string;
  location?: string;
  experience?: string;
  summary?: string;
  responsibilities?: string[];
  qualifications?: string[];
  isActive?: boolean;
  isOpen?: boolean;
}

export type TeamDepartment = "Tech" | "Finance" | "Management" | "Others";

export interface SanityTeamMember {
  _id: string;
  name: string;
  title?: string;
  role?: string;
  department?: TeamDepartment | string;
  expertise?: string[];
  experience?: string;
  qualification?: string;
  bio?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  image?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  photo?: any;
  priority?: number;
  showOnHome?: boolean;
  showOnAbout?: boolean;
  mentorTracks?: string[];
  order?: number;
}

export interface SanityBlogPost {
  _id: string;
  title: string;
  slug?: { current?: string };
  category?: "career" | "insights" | "news" | string;
  categoryLabel?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  coverImage?: any;
  excerpt?: string;
  readMinutes?: number;
  readTime?: string;
  publishedAt?: string;
  authorName?: string;
  authorRole?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  body?: any[];
}

export interface SanityGalleryItem {
  _id: string;
  caption: string;
  subtitle?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  image?: any;
  categoryId?: "infrastructure" | "events" | "festivals" | "campus-life" | string;
  categoryOrder?: number;
  isVisible?: boolean;
  featured?: boolean;
  order?: number;
  _createdAt?: string;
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
      `*[_type == "jobOpening" && isActive != false && isOpen != false] | order(_createdAt desc)`,
      {},
      { cache: "no-store" }
    );
  } catch {
    return [];
  }
}

export async function fetchTeamMembers(): Promise<SanityTeamMember[]> {
  if (!isSanityConfigured || !sanityClient) return [];
  try {
    return await sanityClient.fetch(
      `*[_type == "teamMember"] | order(coalesce(priority, 0) desc, coalesce(order, 999) asc, _createdAt asc)`,
      {},
      { cache: "no-store" }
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
      { cache: "no-store" }
    );
  } catch {
    return [];
  }
}

export async function fetchBlogPostBySlug(
  slug: string
): Promise<SanityBlogPost | null> {
  if (!isSanityConfigured || !sanityClient || !slug) return null;
  try {
    return await sanityClient.fetch(
      `*[_type == "blogPost" && slug.current == $slug][0]`,
      { slug },
      { cache: "no-store" }
    );
  } catch {
    return null;
  }
}

export async function fetchGalleryItems(): Promise<SanityGalleryItem[]> {
  if (!isSanityConfigured || !sanityClient) return [];
  try {
    return await sanityClient.fetch(
      `*[_type == "galleryItem" && isVisible != false] | order(coalesce(categoryOrder, order, 999) asc, _createdAt desc)`,
      {},
      { cache: "no-store" }
    );
  } catch {
    return [];
  }
}