import { urlFor } from "@/lib/sanity/image";
import type { SanityTeamMember, TeamDepartment } from "@/lib/sanity/queries";

export interface ResolvedTeamMember {
  id: string;
  name: string;
  title: string;
  department: TeamDepartment | string;
  expertise: string[];
  experience: string;
  qualification: string;
  bio: string;
  imageUrl: string;
  priority: number;
  showOnHome: boolean;
  showOnAbout: boolean;
  mentorTracks: string[];
  order: number;
}

function getSafeImageUrl(source: unknown): string {
  if (!source) return "";
  try {
    // Handles both Sanity image objects and plain URL strings
    if (typeof source === "string") return source;
    return urlFor(source)?.width(800).height(1000).url() || "";
  } catch {
    return "";
  }
}

export function normalizeTeamMembers(
  docs: SanityTeamMember[] = []
): ResolvedTeamMember[] {
  return docs
    .map((doc) => {
      const expertise = Array.isArray(doc.expertise)
        ? doc.expertise.filter(Boolean).slice(0, 3)
        : [];

      return {
        id: doc._id,
        name: doc.name?.trim() || "Team Member",
        title: (doc.title || doc.role || "").trim(),
        department: (doc.department || "Others").trim(),
        expertise,
        experience: (doc.experience || "").trim(),
        qualification: (doc.qualification || "").trim(),
        bio: (doc.bio || "").trim(),
        imageUrl: getSafeImageUrl(doc.image || doc.photo),
        priority: typeof doc.priority === "number" ? doc.priority : 0,
        showOnHome: doc.showOnHome !== false,
        showOnAbout: doc.showOnAbout !== false,
        mentorTracks: Array.isArray(doc.mentorTracks) ? doc.mentorTracks : [],
        order: typeof doc.order === "number" ? doc.order : 999,
      };
    })
    .sort((a, b) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      return a.order - b.order;
    });
}

export function getHomeTeamMembers(
  docs: SanityTeamMember[] = []
): ResolvedTeamMember[] {
  return normalizeTeamMembers(docs).filter((m) => m.showOnHome);
}

export function getAboutTeamMembers(
  docs: SanityTeamMember[] = []
): ResolvedTeamMember[] {
  return normalizeTeamMembers(docs).filter((m) => m.showOnAbout);
}

/**
 * Prioritizes team members whose `department` matches the current course
 * (or whose optional `mentorTracks` override includes it).
 * Returns up to `limit` (default 4) items, backfilling from other departments
 * if fewer than `limit` match.
 */
export function getCourseMentors(
  docs: SanityTeamMember[] = [],
  courseDepartment: "Tech" | "Finance" | "Management",
  limit = 4
): ResolvedTeamMember[] {
  const all = normalizeTeamMembers(docs);
  if (all.length === 0) return [];

  const trackKey = courseDepartment.toLowerCase(); // "tech" | "finance" | "management"

  const matching = all.filter(
    (m) =>
      m.department.toLowerCase() === trackKey ||
      m.mentorTracks.some((t) => t.toLowerCase() === trackKey)
  );

  const others = all.filter((m) => !matching.includes(m));

  return [...matching, ...others].slice(0, limit);
}