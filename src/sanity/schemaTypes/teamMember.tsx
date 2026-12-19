import type React from "react";
import { defineField, defineType } from "sanity";

interface FieldGuideProps {
  title: string;
  description: string;
  renderDefault: (props: unknown) => React.ReactNode;
}

function FieldGuideInput(props: FieldGuideProps) {
  const { title, description, renderDefault } = props;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <div
        style={{
          padding: "10px 12px",
          borderRadius: "8px",
          border: "1px solid rgba(200, 160, 101, 0.45)",
          background: "rgba(21, 43, 35, 0.05)",
          fontSize: "12px",
          lineHeight: 1.5,
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: "2px" }}>{title}</div>
        <div>{description}</div>
      </div>
      {renderDefault(props)}
    </div>
  );
}

export const teamMember = defineType({
  name: "teamMember",
  title: "Team Member",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Title / Role",
      type: "string",
      description: 'e.g., "Lead Hardware Mentor" or "Senior Finance Faculty".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "department",
      title: "Department (Course Matching)",
      type: "string",
      options: {
        list: [
          { title: "Tech", value: "Tech" },
          { title: "Finance", value: "Finance" },
          { title: "Management", value: "Management" },
          { title: "Others", value: "Others" },
        ],
        layout: "dropdown",
      },
      initialValue: "Others",
      components: {
        input: (props) =>
          FieldGuideInput({
            ...(props as unknown as FieldGuideProps),
            title: "For Course Pages — Select Matching Course Department",
            description:
              "Each course page prioritizes members whose Department matches that course first (up to 4 items), and only fills remaining slots from other departments if fewer than 4 match.",
          }),
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "expertise",
      title: "Expertise (Up to 3 items)",
      type: "array",
      of: [{ type: "string" }],
      description:
        "Add up to 3 short focus tags (e.g., Tally Prime, GST Filing, Excel MIS).",
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: "experience",
      title: "Experience",
      type: "string",
      description: 'e.g., "8+ years"',
    }),
    defineField({
      name: "qualification",
      title: "Qualification",
      type: "string",
      description: 'e.g., "M.Com, CMA" or "B.Tech, MCA"',
    }),
    defineField({
      name: "bio",
      title: "Short Bio",
      type: "text",
      rows: 3,
      description: "Shown on expanded cards in Home and About team sections.",
    }),
    defineField({
      name: "image",
      title: "Portrait / Cutout Image",
      type: "image",
      options: { hotspot: true },
      components: {
        input: (props) =>
          FieldGuideInput({
            ...(props as unknown as FieldGuideProps),
            title: "Image Upload Documentation",
            description:
              "Recommended: vertical 3:4 or 4:5 portrait (min 800×1000 px), framed waist-up with headroom. Transparent PNG cutouts (no background) work best for course mentor cards; use Hotspot to keep faces centered.",
          }),
      },
    }),
    defineField({
      name: "priority",
      title: "Priority (0–10)",
      type: "number",
      initialValue: 5,
      components: {
        input: (props) =>
          FieldGuideInput({
            ...(props as unknown as FieldGuideProps),
            title: "How Priority (0–10) Works",
            description:
              "Higher numbers display first (10 = top priority, 0 = lowest). Within a course page, matching-department members are sorted by Priority first, then ties use Display Order.",
          }),
      },
      validation: (Rule) => Rule.min(0).max(10).integer(),
    }),
    defineField({
      name: "showOnHome",
      title: "Show on Home Page",
      type: "boolean",
      initialValue: false,
      components: {
        input: (props) =>
          FieldGuideInput({
            ...(props as unknown as FieldGuideProps),
            title: "Home Page Visibility",
            description:
              "Turn ON to include this person in the Home page Meet Our Team section.",
          }),
      },
    }),
    defineField({
      name: "showOnAbout",
      title: "Show on About Page",
      type: "boolean",
      initialValue: true,
      components: {
        input: (props) =>
          FieldGuideInput({
            ...(props as unknown as FieldGuideProps),
            title: "About Page Visibility",
            description:
              "Turn ON to include this person in the About page team grid.",
          }),
      },
    }),
    defineField({
      name: "mentorTracks",
      title: "Course Mentor Overrides (Optional)",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Technology", value: "tech" },
          { title: "Finance", value: "finance" },
          { title: "Management", value: "management" },
        ],
      },
      components: {
        input: (props) =>
          FieldGuideInput({
            ...(props as unknown as FieldGuideProps),
            title: "Mentors / Course Pages Override",
            description:
              "Leave blank to rely on Department matching above. Select specific tracks only if a mentor should also be eligible for another course.",
          }),
      },
    }),
    defineField({
      name: "order",
      title: "Display Order (Tie-Breaker)",
      type: "number",
      description: "Lower numbers appear first when two members share the same priority.",
    }),
  ],
  preview: {
    select: {
      title: "name",
      role: "title",
      department: "department",
      priority: "priority",
      media: "image",
    },
    prepare({ title, role, department, priority, media }) {
      return {
        title,
        subtitle: `${department || "Others"} • ${role || "No title"} • P:${priority ?? 0}`,
        media,
      };
    },
  },
});