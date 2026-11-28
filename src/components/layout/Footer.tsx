import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { coursesData, siteConfig } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="bg-forest text-cream border-t border-cream/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: Brand */}
        <div className="space-y-4">
          {/* Replace with <img src="/images/logo-cream.png" alt="zeelead" className="h-7 w-auto" /> once PNG is added */}
          <div>
            <p className="font-heading text-2xl font-extrabold tracking-tight text-cream lowercase">
              {siteConfig.name}
            </p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-straw mt-0.5">
              {siteConfig.tagline}
            </p>
          </div>
          <p className="text-sm text-cream/75 leading-relaxed">
            Practical, industry-relevant offline campus education in Manjeri — connecting learning with real-world career possibilities.
          </p>
        </div>

        {/* Column 2: Offline Courses */}
        <div>
          <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-vista mb-4">
            Offline Courses
          </h4>
          <ul className="space-y-2.5 text-sm">
            {coursesData.map((course) => (
              <li key={course.id}>
                <Link
                  href={`/courses/${course.slug}`}
                  className="text-cream/80 hover:text-straw transition-colors"
                >
                  {course.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/courses"
                className="text-vista hover:underline text-xs font-semibold inline-block mt-1"
              >
                Explore All Courses →
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Institute Links */}
        <div>
          <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-vista mb-4">
            Institute
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/about" className="text-cream/80 hover:text-straw transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/team" className="text-cream/80 hover:text-straw transition-colors">
                Our Team
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="text-cream/80 hover:text-straw transition-colors">
                Campus Gallery
              </Link>
            </li>
            <li>
              <Link href="/blogs" className="text-cream/80 hover:text-straw transition-colors">
                Blogs
              </Link>
            </li>
            <li>
              <Link href="/careers" className="text-cream/80 hover:text-straw transition-colors">
                Careers
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-cream/80 hover:text-straw transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Campus Contact */}
        <div>
          <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-vista mb-4">
            Manjeri Campus
          </h4>
          <ul className="space-y-3 text-sm text-cream/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-vista shrink-0 mt-0.5" />
              <span>{siteConfig.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-vista shrink-0" />
              <a href={`tel:${siteConfig.phone}`} className="hover:text-straw">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-vista shrink-0" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-straw">
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-vista shrink-0" />
              <span>{siteConfig.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/60">
          <p>© {new Date().getFullYear()} Zeelead Institute of Advanced Learning. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/terms" className="hover:text-cream transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-cream transition-colors">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-cream transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}