"use client";

import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";

type Job = {
  id: string;
  title: string;
  department: "School of Tech" | "School of Finance" | "School of Management" | "Operations";
  summary: string;
  mode: "On-Campus (Manjeri)" | "Hybrid" | "Remote";
  type: "Full-time" | "Part-time" | "Visiting Faculty";
  experience: string;
  responsibilities: string[];
  requirements: string[];
};

const ZEELEAD_JOBS: Job[] = [
  {
    id: "full-stack-mentor",
    title: "Full-Stack Engineering Mentor",
    department: "School of Tech",
    summary:
      "Lead hands-on cohort sessions in Next.js, React, Python, and Django while mentoring students through live production builds.",
    mode: "On-Campus (Manjeri)",
    type: "Full-time",
    experience: "2–4 years",
    responsibilities: [
      "Deliver practical workshops on modern React, TypeScript, and REST API architectures",
      "Conduct code reviews and guide student capstone deployments",
      "Collaborate with the curriculum team to update real-world lab projects",
    ],
    requirements: [
      "Strong production experience with React/Next.js and Python/Django or Node.js",
      "Passion for teaching, mentoring, and breaking down complex concepts",
      "Strong Git workflow and cloud deployment fundamentals",
    ],
  },
  {
    id: "corporate-finance-faculty",
    title: "Applied Corporate Finance Faculty",
    department: "School of Finance",
    summary:
      "Bridge textbook finance with live financial modeling, valuation case studies, and corporate accounting workflows.",
    mode: "Hybrid",
    type: "Full-time",
    experience: "3+ years",
    responsibilities: [
      "Teach financial statement analysis, valuation, and Excel/BI financial modeling",
      "Design industry-aligned case studies for finance cohorts",
      "Mentor learners preparing for corporate finance and analyst roles",
    ],
    requirements: [
      "CA, CMA, CFA, or MBA in Finance with practical industry exposure",
      "Advanced proficiency in financial modeling and spreadsheet automation",
      "Clear, engaging classroom communication skills",
    ],
  },
  {
    id: "admissions-academic-counselor",
    title: "Academic & Career Counselor",
    department: "Operations",
    summary:
      "Guide prospective learners and parents at our Manjeri campus in selecting career-aligned programs across Tech, Finance, and Management.",
    mode: "On-Campus (Manjeri)",
    type: "Full-time",
    experience: "1–3 years",
    responsibilities: [
      "Counsel prospective students on program outcomes, curriculum, and career tracks",
      "Coordinate campus visits, demo sessions, and admissions onboarding",
      "Maintain accurate student pipeline records and follow-ups",
    ],
    requirements: [
      "Fluency in English and Malayalam with strong interpersonal skills",
      "Prior experience in EdTech, higher education admissions, or consultative roles",
      "Empathetic, structured, and student-first mindset",
    ],
  },
];

const MAX_RESUME = 4 * 1024 * 1024;

// Zeelead Forest-Green, Cream & Lime-Green Theme Tokens
const btnPrimary =
  "inline-flex items-center justify-center rounded-full bg-[#B8F246] px-7 py-3 text-sm font-semibold text-[#081C15] shadow-[0_0_24px_rgba(184,242,70,0.3)] transition-all duration-200 hover:bg-[#c8fa64] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer sm:text-base";

const btnSecondary =
  "inline-flex items-center justify-center rounded-full border border-[#2A5E4B] bg-[#0F3125]/85 px-5 py-2.5 text-sm font-medium text-[#F6F4EC] backdrop-blur-md transition-all duration-200 hover:border-[#B8F246]/60 hover:bg-[#143D2F] cursor-pointer";

const inputField =
  "mt-1.5 w-full rounded-xl border border-[#1E4637] bg-[#071A13]/80 px-3.5 py-2.5 text-sm text-[#F6F4EC] placeholder-[#8CA39A] outline-none transition focus:border-[#B8F246] focus:ring-2 focus:ring-[#B8F246]/20";

export default function Careers({ jobs = ZEELEAD_JOBS }: { jobs?: Job[] }) {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [view, setView] = useState<"details" | "apply">("details");
  const [activeDept, setActiveDept] = useState<string>("All");

  const departments = [
    "All",
    "School of Tech",
    "School of Finance",
    "School of Management",
    "Operations",
  ];

  const filteredJobs =
    activeDept === "All" ? jobs : jobs.filter((item) => item.department === activeDept);

  const openModal = (targetJob: Job, targetView: "details" | "apply") => {
    setSelectedJob(targetJob);
    setView(targetView);
  };

  return (
    <main className="min-h-screen bg-[#081C15] text-[#F6F4EC] selection:bg-[#B8F246] selection:text-[#081C15]">
      {/* Split Hero Section: Copy & CTA on Left, Team Cutout on Right */}
      <section className="relative overflow-hidden border-b border-[#183A2E] bg-gradient-to-br from-[#0B261C] via-[#081C15] to-[#06150F]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-7 py-24 sm:px-10 sm:pt-28 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pt-28">
          {/* Left Column: Simple Headline + Button */}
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

          {/* Right Column: Team Cutout Image */}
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
      <section id="openings" className="mx-auto max-w-6xl px-7 py-16 sm:px-10 sm:py-20 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#F6F4EC]">Open Positions</h2>
            <p className="mt-2 text-sm text-[#9FB3AB]">
              Select a role to view full responsibilities or submit your application directly.
            </p>
          </div>

          {/* Department Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {departments.map((dept) => {
              const active = activeDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setActiveDept(dept)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "bg-[#B8F246] text-[#081C15] font-semibold"
                      : "border border-[#1E4637] bg-[#0D281E] text-[#B7C7C0] hover:border-[#B8F246]/40 hover:text-[#F6F4EC]"
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#1E4637] bg-[#0C261D]/60 p-10 text-center backdrop-blur-md">
            <p className="text-base font-medium text-[#F6F4EC]">
              No open roles in {activeDept} right now.
            </p>
            <p className="mt-1 text-sm text-[#8CA39A]">
              Check another department or revisit soon as new cohorts launch.
            </p>
          </div>
        ) : (
          <ul className="mt-8 space-y-4">
            {filteredJobs.map((j) => (
              <li
                key={j.id}
                className="group relative rounded-2xl border border-white/10 bg-gradient-to-r from-[#0E2C21]/90 to-[#0B231A]/90 p-5 shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[#B8F246]/45 hover:shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:p-6"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-6">
                  <div className="max-w-2xl">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#B8F246]">
                      {j.department}
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-[#F6F4EC] transition-colors group-hover:text-[#B8F246]">
                      {j.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B7C7C0]">{j.summary}</p>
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
          title={view === "apply" ? `Apply for ${selectedJob.title}` : selectedJob.title}
          subtitle={selectedJob.department}
          onClose={() => setSelectedJob(null)}
        >
          {view === "details" ? (
            <div>
              <p className="text-sm leading-relaxed text-[#C6D4CE]">{selectedJob.summary}</p>
              <Tags job={selectedJob} />
              <List heading="What You’ll Do" items={selectedJob.responsibilities} />
              <List heading="What You’ll Need" items={selectedJob.requirements} />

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

function Tags({ job }: { job: Job }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
      {[job.mode, job.type, `${job.experience} exp`].map((tag) => (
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
      <h4 className="text-sm font-semibold uppercase tracking-wider text-[#B8F246]">{heading}</h4>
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
  job: Job;
  onBack: () => void;
  onDone: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const resume = data.get("resume") as File;

    if (!resume || resume.type !== "application/pdf" || resume.size > MAX_RESUME) {
      setError("Please upload your resume as a PDF file under 4 MB.");
      return;
    }

    data.append("jobId", job.id);
    data.append("jobTitle", job.title);
    setError("");
    setStatus("sending");

    try {
      const res = await fetch("/api/apply", { method: "POST", body: data });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("idle");
      setError("Your application wasn’t sent. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="py-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#B8F246]/20 text-xl text-[#B8F246]">
          ✓
        </div>
        <h4 className="mt-4 text-lg font-bold text-[#F6F4EC]">Application Received</h4>
        <p className="mt-2 text-sm text-[#B7C7C0]">
          Thank you for applying for <span className="font-semibold text-[#F6F4EC]">{job.title}</span>.
          Our team will review your profile and reach out via email if there’s a match.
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

      <label className="block text-xs font-medium text-[#C6D4CE]">
        Resume / CV (PDF only, max 4 MB) *
        <input
          name="resume"
          type="file"
          accept="application/pdf"
          required
          className={`${inputField} file:mr-3 file:rounded-full file:border-0 file:bg-[#B8F246] file:px-3.5 file:py-1 file:text-xs file:font-semibold file:text-[#081C15] hover:file:bg-[#c8fa64]`}
        />
      </label>

      <label className="block text-xs font-medium text-[#C6D4CE]">
        Portfolio / LinkedIn / GitHub URL (optional)
        <input
          name="portfolio"
          type="url"
          placeholder="https://..."
          className={inputField}
        />
      </label>

      <label className="block text-xs font-medium text-[#C6D4CE]">
        Short Note (optional)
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
          I agree to my personal details and resume being processed by Zeelead Institute of
          Advanced Learning for recruitment purposes.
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
        <button type="submit" disabled={status === "sending"} className={btnPrimary}>
          {status === "sending" ? "Submitting..." : "Submit Application"}
        </button>
      </div>
    </form>
  );
}