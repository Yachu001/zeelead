"use client";

import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import type { SanityJobOpening } from "@/lib/sanity/queries";

const CATEGORIES = [
  "All",
  "Academics & Teaching",
  "Administration & Operations",
  "Marketing & Sales",
  "Others",
] as const;

// Zeelead Forest-Green, Cream & Lime-Green Theme Tokens
const btnPrimary =
  "inline-flex items-center justify-center rounded-full bg-[#B8F246] px-7 py-3 text-sm font-semibold text-[#081C15] shadow-[0_0_24px_rgba(184,242,70,0.3)] transition-all duration-200 hover:bg-[#c8fa64] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer sm:text-base";

const btnSecondary =
  "inline-flex items-center justify-center rounded-full border border-[#2A5E4B] bg-[#0F3125]/85 px-5 py-2.5 text-sm font-medium text-[#F6F4EC] backdrop-blur-md transition-all duration-200 hover:border-[#B8F246]/60 hover:bg-[#143D2F] cursor-pointer";

const inputField =
  "mt-1.5 w-full rounded-xl border border-[#1E4637] bg-[#071A13]/80 px-3.5 py-2.5 text-sm text-[#F6F4EC] placeholder-[#8CA39A] outline-none transition focus:border-[#B8F246] focus:ring-2 focus:ring-[#B8F246]/20";

export default function CareersSection({
  jobs = [],
}: {
  jobs?: SanityJobOpening[];
}) {
  const [selectedJob, setSelectedJob] = useState<SanityJobOpening | null>(null);
  const [view, setView] = useState<"details" | "apply">("details");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const activeJobs = jobs.filter((j) => j.isActive !== false);
  const filteredJobs =
    activeCategory === "All"
      ? activeJobs
      : activeJobs.filter((item) => item.category === activeCategory);

  const openModal = (targetJob: SanityJobOpening, targetView: "details" | "apply") => {
    setSelectedJob(targetJob);
    setView(targetView);
  };

  return (
    <main className="min-h-screen bg-[#081C15] text-[#F6F4EC] selection:bg-[#B8F246] selection:text-[#081C15]">
      {/* Split Hero Section */}
      <section className="relative overflow-hidden border-b border-[#183A2E] bg-gradient-to-br from-[#0B261C] via-[#081C15] to-[#06150F]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-7 py-24 sm:px-10 sm:pt-28 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pt-28">
          <div className="flex flex-col items-start pb-6 text-left lg:col-span-5 lg:pb-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B8F246]/30 bg-[#0D2A20] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#B8F246]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8F246]" />
              Careers
            </span>

            <h1 className="mt-5 text-[2.65rem] font-bold leading-[1.1] tracking-tight text-[#F6F4EC] sm:text-5xl lg:text-[3.35rem]">
              Join us,{" "}
              <span className="text-[#B8F246]">grow together.</span>
            </h1>

            <p className="mt-4 max-w-md text-base leading-relaxed text-[#B7C7C0] sm:text-lg">
              Build practical, career-ready learning experiences with our team at Zeelead.
            </p>

            <div className="mt-8">
              <a href="#openings" className={btnPrimary}>
                Explore Open Roles
              </a>
            </div>
          </div>

          <div className="flex items-end justify-center self-end lg:col-span-7 lg:justify-end">
            <img
              src="/images/careers.webp"
              alt="Zeelead team members in dark forest green polo shirts"
              className="max-h-[400px] w-auto select-none object-contain object-bottom sm:max-h-[460px] lg:max-h-[520px]"
            />
          </div>
        </div>
      </section>

      {/* Openings List Section */}
      <section
        id="openings"
        className="mx-auto max-w-6xl px-7 py-16 sm:px-10 sm:py-20 lg:px-12"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#F6F4EC]">
              Open Positions
            </h2>
            <p className="mt-2 text-sm text-[#9FB3AB]">
              Select a role to view full responsibilities or submit your application directly.
            </p>
          </div>

          {/* Category Filter Pills (only show when there are active jobs) */}
          {activeJobs.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                      active
                        ? "bg-[#B8F246] text-[#081C15] font-semibold"
                        : "border border-[#1E4637] bg-[#0D281E] text-[#B7C7C0] hover:border-[#B8F246]/40 hover:text-[#F6F4EC]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {activeJobs.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#1E4637] bg-[#0C261D]/60 p-12 text-center backdrop-blur-md">
            <h3 className="text-lg font-bold text-[#F6F4EC]">
              Currently no openings available
            </h3>
            <p className="mt-2 text-sm text-[#8CA39A]">
              We don&apos;t have any active positions right now. Please check back soon for upcoming opportunities at Zeelead.
            </p>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#1E4637] bg-[#0C261D]/60 p-10 text-center backdrop-blur-md">
            <p className="text-base font-medium text-[#F6F4EC]">
              No open roles in {activeCategory} right now.
            </p>
            <p className="mt-1 text-sm text-[#8CA39A]">
              Try selecting another category or check back soon.
            </p>
          </div>
        ) : (
          <ul className="mt-8 space-y-4">
            {filteredJobs.map((j) => (
              <li
                key={j._id}
                className="group relative rounded-2xl border border-white/10 bg-gradient-to-r from-[#0E2C21]/90 to-[#0B231A]/90 p-5 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[#B8F246]/45 hover:shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:p-6"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-6">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      {j.jobId && (
                        <span className="rounded-full bg-[#B8F246]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#B8F246]">
                          {j.jobId}
                        </span>
                      )}
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#B8F246]">
                        {j.category}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-bold text-[#F6F4EC] transition-colors group-hover:text-[#B8F246]">
                      {j.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B7C7C0]">
                      {j.summary}
                    </p>
                    <Tags job={j} />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 md:shrink-0">
                    <button
                      type="button"
                      className={btnSecondary}
                      onClick={() => openModal(j, "details")}
                    >
                      Job Description
                    </button>
                    <button
                      type="button"
                      className={btnPrimary}
                      onClick={() => openModal(j, "apply")}
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Job Description & Application Modal */}
      {selectedJob && (
        <Modal
          title={
            view === "apply"
              ? `Apply for ${selectedJob.title}`
              : selectedJob.title
          }
          subtitle={`${selectedJob.jobId ? `${selectedJob.jobId} • ` : ""}${selectedJob.category}`}
          onClose={() => setSelectedJob(null)}
        >
          {view === "details" ? (
            <div>
              <p className="text-sm leading-relaxed text-[#C6D4CE]">
                {selectedJob.summary}
              </p>
              <Tags job={selectedJob} />
              {selectedJob.responsibilities &&
                selectedJob.responsibilities.length > 0 && (
                  <List
                    heading="Key Responsibilities"
                    items={selectedJob.responsibilities}
                  />
                )}
              {selectedJob.qualifications &&
                selectedJob.qualifications.length > 0 && (
                  <List
                    heading="Qualifications"
                    items={selectedJob.qualifications}
                  />
                )}

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[#1E4637] pt-5">
                <button
                  type="button"
                  className={btnSecondary}
                  onClick={() => setSelectedJob(null)}
                >
                  Close
                </button>
                <button
                  type="button"
                  className={btnPrimary}
                  onClick={() => setView("apply")}
                >
                  Proceed to Application
                </button>
              </div>
            </div>
          ) : (
            <ApplyForm
              job={selectedJob}
              onBack={() => setView("details")}
              onDone={() => setSelectedJob(null)}
            />
          )}
        </Modal>
      )}
    </main>
  );
}

function Tags({ job }: { job: SanityJobOpening }) {
  const tags = [
    job.mode,
    job.employmentType,
    job.location,
    job.experience ? `${job.experience} exp` : null,
  ].filter(Boolean) as string[];

  return (
    <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-[#224E3E] bg-[#081C15]/80 px-3 py-1 text-[#D8E3DE]"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function List({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div className="mt-6">
      <h4 className="text-sm font-semibold uppercase tracking-wider text-[#B8F246]">
        {heading}
      </h4>
      <ul className="mt-3 space-y-2 text-sm text-[#D8E3DE]">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8F246]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Modal({
  title,
  subtitle,
  onClose,
  children,
}: {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-label={title}
      className="m-auto max-h-[90vh] w-[min(38rem,calc(100%-2rem))] overflow-y-auto rounded-2xl border border-white/15 bg-[#0B241B] p-6 text-[#F6F4EC] shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm md:p-7"
    >
      <div className="mb-4 flex items-start justify-between gap-4 border-b border-[#1E4637] pb-4">
        <div>
          {subtitle && (
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B8F246]">
              {subtitle}
            </p>
          )}
          <h3 className="mt-0.5 text-xl font-bold text-[#F6F4EC]">{title}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1E4637] bg-[#081C15] text-lg text-[#9FB3AB] transition hover:border-[#B8F246]/50 hover:text-[#F6F4EC] cursor-pointer"
        >
          ×
        </button>
      </div>
      {children}
    </dialog>
  );
}

function ApplyForm({
  job,
  onBack,
  onDone,
}: {
  job: SanityJobOpening;
  onBack: () => void;
  onDone: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState("");
  const [applicationId, setApplicationId] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    // Honeypot spam check
    if (String(formData.get("website") || "").trim() !== "") {
      return;
    }

    const applicantName = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const whatsapp = String(formData.get("whatsapp") || phone).trim();
    const email = String(formData.get("email") || "").trim();
    const qualification = String(formData.get("qualification") || "").trim();
    const experience = String(formData.get("experience") || "").trim();
    const location = String(formData.get("location") || "").trim();
    const resumeUrl = String(formData.get("resumeUrl") || "").trim();
    const coverNote = String(formData.get("note") || "").trim();

    if (!applicantName || !phone || !email) {
      setError("Please fill in your name, phone number, and email address.");
      return;
    }

    setError("");
    setStatus("sending");

    try {
      const res = await fetch("/api/careers-apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobId: job.jobId || job._id,
          jobTitle: job.title,
          department: job.category,
          applicantName,
          phone,
          whatsapp,
          email,
          qualification,
          experience,
          location,
          resumeUrl,
          coverNote,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.success === false) {
        throw new Error(data?.error || "Failed to submit application.");
      }

      setApplicationId(data.applicationId || null);
      setStatus("success");
    } catch (err) {
      setStatus("idle");
      setError(
        err instanceof Error
          ? err.message
          : "Your application wasn't sent. Please check your connection and try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="py-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#B8F246]/20 text-xl text-[#B8F246]">
          ✓
        </div>
        <h4 className="mt-4 text-lg font-bold text-[#F6F4EC]">
          Application Received
        </h4>
        <p className="mt-2 text-sm text-[#B7C7C0]">
          Thank you for applying for{" "}
          <span className="font-semibold text-[#F6F4EC]">{job.title}</span>
          {applicationId ? ` (Ref: ${applicationId})` : ""}. Our team will review
          your profile and reach out if there&apos;s a match.
        </p>
        <button type="button" className={`mt-6 ${btnPrimary}`} onClick={onDone}>
          Back to Careers
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-[#C6D4CE]">
          Full Name *
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="e.g. Rahul Menon"
            className={inputField}
          />
        </label>

        <label className="block text-xs font-medium text-[#C6D4CE]">
          Phone Number *
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className={inputField}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-[#C6D4CE]">
          WhatsApp Number
          <input
            name="whatsapp"
            type="tel"
            placeholder="Same as phone if blank"
            className={inputField}
          />
        </label>

        <label className="block text-xs font-medium text-[#C6D4CE]">
          Email Address *
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputField}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block text-xs font-medium text-[#C6D4CE]">
          Qualification
          <input
            name="qualification"
            type="text"
            placeholder="e.g. B.Com, B.Tech"
            className={inputField}
          />
        </label>

        <label className="block text-xs font-medium text-[#C6D4CE]">
          Experience
          <input
            name="experience"
            type="text"
            placeholder="e.g. 2 years"
            className={inputField}
          />
        </label>

        <label className="block text-xs font-medium text-[#C6D4CE]">
          Current Location
          <input
            name="location"
            type="text"
            placeholder="e.g. Manjeri"
            className={inputField}
          />
        </label>
      </div>

      <label className="block text-xs font-medium text-[#C6D4CE]">
        Resume / Portfolio Link (Google Drive, LinkedIn, etc.) *
        <input
          name="resumeUrl"
          type="url"
          required
          placeholder="https://drive.google.com/file/d/..."
          className={inputField}
        />
        <span className="mt-1 block text-[11px] text-[#8CA39A]">
          Tip: Upload your PDF resume to Google Drive, set access to &ldquo;Anyone with the link&rdquo;, and paste the URL here.
        </span>
      </label>

      <label className="block text-xs font-medium text-[#C6D4CE]">
        Cover Note (optional)
        <textarea
          name="note"
          rows={3}
          placeholder="Tell us briefly why you'd like to join Zeelead..."
          className={inputField}
        />
      </label>

      {/* Honeypot anti-spam field */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <label className="flex items-start gap-2.5 pt-1 text-xs text-[#9FB3AB]">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 rounded border-[#1E4637] bg-[#071A13] accent-[#B8F246]"
        />
        <span>
          I agree to my personal details and resume link being processed by Zeelead Institute of Advanced Learning for recruitment purposes.
        </span>
      </label>

      {error && (
        <p
          role="alert"
          className="rounded-lg border border-red-500/30 bg-red-950/50 px-3.5 py-2 text-xs text-red-300"
        >
          {error}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E4637] pt-4">
        <button type="button" className={btnSecondary} onClick={onBack}>
          ← View Job Details
        </button>
        <button
          type="submit"
          disabled={status === "sending"}
          className={btnPrimary}
        >
          {status === "sending" ? "Submitting..." : "Submit Application"}
        </button>
      </div>
    </form>
  );
}