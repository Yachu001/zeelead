import CareersSection from "@/components/careers/CareersSection";
import { fetchOpenJobs } from "@/lib/sanity/queries";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function CareersPage() {
  const jobs = await fetchOpenJobs();

  return (
    <div>
      <CareersSection jobs={jobs} />
    </div>
  );
}