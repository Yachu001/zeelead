import Link from "next/link";
import {
  ArrowRight,
  Clock,
  MapPin,
  CheckCircle2,
  PhoneCall,
  Calendar,
  Home,
} from "lucide-react";
import {
  coursesData,
  brandValues,
  teamPreviewData,
  blogPreviewData,
  siteConfig,
} from "@/data/siteData";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutInfrastructureSection } from "@/components/home/AboutInfrastructureSection";
import { AboutHoverClipSection } from "@/components/home/AboutHoverSection";
import { HomeInfrastructureSection } from "@/components/home/HomeInfrastructureSection";
import { HomeInfrastructureCarousel } from "@/components/home/HomeInfrastructureCarousel";

const applySteps = [
  {
    step: "01",
    title: "Enquire & Visit Campus",
    description:
      "Submit an enquiry or visit our Manjeri campus to explore our labs and meet our counselors.",
  },
  {
    step: "02",
    title: "Choose Your Program",
    description:
      "Compare syllabus modules, duration, and career paths across our three offline programs.",
  },
  {
    step: "03",
    title: "Confirm Seat & Start Learning",
    description:
      "Complete admission formalities at the campus desk and join the upcoming offline batch.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col bg-black">
      {/* 1. HERO SECTION (White) */}
      <HeroSection />

      {/* 1B. ABOUT & INFRASTRUCTURE SHOWCASE (Pure Black Theme) */}
      <div className="bg-black text-white">
        <AboutInfrastructureSection />
      </div>
      {/* <AboutHoverClipSection /> */}
      {/* <HomeInfrastructureSection /> */}
      <HomeInfrastructureCarousel />

      {/* 2. THREE OFFLINE COURSES SECTION (Light Rum Swizzle) */}
      <section className="bg-cream text-forest py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-cumin">
                Our Flagship Programs
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold mt-2">
                Practical Offline Courses at Manjeri Campus
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-heading font-bold text-forest hover:text-cumin"
            >
              View All Details <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {coursesData.map((course) => (
              <div
                key={course.id}
                className="bg-white border border-forest/12 rounded-3xl p-7 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-forest/8 text-forest">
                      {course.category}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-vista/25 text-forest">
                      {course.mode}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-forest">
                    {course.title}
                  </h3>

                  <div className="flex items-center gap-4 text-xs text-forest/70 mt-3 pb-4 border-b border-forest/10">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cumin" />
                      {course.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-cumin" />
                      Manjeri Campus
                    </span>
                  </div>

                  <p className="text-sm text-forest/80 mt-4 leading-relaxed">
                    {course.shortDescription}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {course.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-forest/85"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-forest shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-forest/10">
                  <Link
                    href={`/courses/${course.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-card text-cream font-heading font-semibold text-sm py-3 rounded-xl transition-colors"
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US / BRAND CORE VALUES (Dark Timber Green) */}
      <section className="bg-forest text-cream py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-vista">
              Why Choose Zeelead
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold mt-2">
              Guided by Real-World Purpose & Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {brandValues.map((value, idx) => (
              <div
                key={value.title}
                className="bg-forest-card border border-cream/12 rounded-2xl p-6 flex flex-col justify-between"
              >
                <span className="font-heading text-xs font-bold text-straw">
                  0{idx + 1}
                </span>
                <div className="mt-4">
                  <h3 className="font-heading text-lg font-bold text-cream">
                    {value.title}
                  </h3>
                  <p className="text-xs text-cream/75 mt-2 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW TO APPLY IN 3 STEPS + INFRASTRUCTURE STRIP (Light Rum Swizzle) */}
      <section className="bg-cream text-forest py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* 3 Steps */}
          <div>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-cumin">
                Admissions Process
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold mt-2">
                How to Apply in 3 Simple Steps
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {applySteps.map((item) => (
                <div
                  key={item.step}
                  className="bg-white border border-forest/12 rounded-2xl p-7"
                >
                  <span className="font-heading text-3xl font-extrabold text-twine">
                    {item.step}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-forest mt-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-forest/75 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Campus Infrastructure & Gallery Preview Strip */}
          <div className="bg-white border border-forest/12 rounded-3xl p-8 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-cumin">
                  Campus & Labs
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-forest mt-1">
                  Built for Hands-On Practical Training
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-heading font-bold text-forest hover:text-cumin"
              >
                Explore Gallery <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { label: "Hardware & Micro-Soldering Lab", tag: "Infrastructure" },
                { label: "Finance & ERP Workstation Room", tag: "Infrastructure" },
                { label: "Interactive Training Hall", tag: "Campus Life" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="aspect-[16/10] rounded-2xl bg-forest/10 border border-forest/10 p-5 flex flex-col justify-between"
                >
                  <span className="self-start text-[11px] font-bold uppercase tracking-wider bg-cream text-forest px-2.5 py-1 rounded-full">
                    {item.tag}
                  </span>
                  <p className="font-heading font-bold text-sm text-forest">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. TEAM PREVIEW (Dark Timber Green) */}
      <section className="bg-forest text-cream py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-vista">
                Our Team
              </p>
              <h2 className="font-heading text-3xl font-extrabold mt-1">
                Mentors Behind Every Learner
              </h2>
            </div>
            <Link
              href="/team"
              className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-straw hover:underline"
            >
              Meet Full Team <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {teamPreviewData.map((member) => (
              <div
                key={member.id}
                className="bg-forest-card border border-cream/12 rounded-2xl p-6"
              >
                <div className="w-11 h-11 rounded-full bg-straw text-forest font-heading font-extrabold flex items-center justify-center mb-4">
                  {member.name.charAt(0)}
                </div>
                <h3 className="font-heading font-bold text-base text-cream">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-vista mt-0.5">
                  {member.role}
                </p>
                <p className="text-xs text-cream/70 mt-3 leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LATEST BLOG POSTS + CLOSING ENQUIRY BANNER (Light Rum Swizzle) */}
      <section className="bg-cream text-forest py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Blogs */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-cumin">
                  Insights & Updates
                </p>
                <h2 className="font-heading text-3xl font-extrabold mt-1">
                  Latest from Our Blog
                </h2>
              </div>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-1.5 text-sm font-heading font-bold text-forest hover:text-cumin"
              >
                All Articles <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPreviewData.map((post) => (
                <article
                  key={post.id}
                  className="bg-white border border-forest/12 rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-forest/60 mb-3">
                      <span className="font-bold text-cumin">{post.category}</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-forest leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-forest/75 mt-2.5 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-heading font-bold text-forest hover:text-cumin mt-5"
                  >
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </div>

          {/* Closing Enquiry Banner */}
          <div className="bg-forest text-cream rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3 text-center lg:text-left">
              <p className="text-xs font-bold uppercase tracking-widest text-straw">
                Start Your Journey
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">
                Ready to Visit Zeelead Campus in Manjeri?
              </h2>
              <p className="text-sm sm:text-base text-cream/80">
                Speak directly with our admissions team to get complete batch schedules, syllabus details, and career guidance.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-cream text-forest hover:bg-straw font-heading font-bold text-sm px-6 py-3.5 rounded-full transition-colors"
              >
                Enquire Now <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                  "Hi Zeelead! I would like to know more about your offline courses at Manjeri campus."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-forest-card hover:bg-cream/10 border border-cream/20 text-cream font-heading font-semibold text-sm px-6 py-3.5 rounded-full transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}