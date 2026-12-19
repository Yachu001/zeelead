import { defineField, defineType } from "sanity";

export const jobOpening = defineType({
  name: "jobOpening",
  title: "Job Opening",
  type: "document",
  fields: [
    defineField({
      name: "jobId",
      title: "Job ID",
      type: "string",
      description: "Unique code logged in Google Sheets (e.g., ZLD-TECH-01)",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Job Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Academics & Teaching", value: "Academics & Teaching" },
          {
            title: "Administration & Operations",
            value: "Administration & Operations",
          },
          { title: "Marketing & Sales", value: "Marketing & Sales" },
          { title: "Others", value: "Others" },
        ],
      },
      initialValue: "Academics & Teaching",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "employmentType",
      title: "Employment Type",
      type: "string",
      options: {
        list: [
          { title: "Full-time", value: "Full-time" },
          { title: "Part-time", value: "Part-time" },
          { title: "Contract", value: "Contract" },
        ],
        layout: "radio",
      },
      initialValue: "Full-time",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "mode",
      title: "Work Mode",
      type: "string",
      options: {
        list: [
          { title: "Offline", value: "Offline" },
          { title: "Online", value: "Online" },
          { title: "Hybrid", value: "Hybrid" },
        ],
        layout: "radio",
      },
      initialValue: "Offline",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      initialValue: "Manjeri Campus",
    }),
    defineField({
      name: "experience",
      title: "Experience Required",
      type: "string",
      description: 'e.g., "1–3 years" or "Freshers can apply"',
    }),
    defineField({
      name: "summary",
      title: "Role Summary",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "responsibilities",
      title: "Key Responsibilities",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "qualifications",
      title: "Qualifications & Requirements",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "isActive",
      title: "Active (Show on Careers Page)",
      type: "boolean",
      initialValue: true,
      description: "Toggle off to hide this job without deleting it.",
    }),
  ],
  preview: {
    select: {
      title: "title",
      jobId: "jobId",
      category: "category",
      isActive: "isActive",
    },
    prepare({ title, jobId, category, isActive }) {
      const status = isActive === false ? "Inactive" : "Active";
      return {
        title: `${jobId ? `[${jobId}] ` : ""}${title}`,
        subtitle: `${category || "Uncategorized"} • ${status}`,
      };
    },
  },
});