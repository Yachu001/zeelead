import { defineField, defineType } from "sanity";

export const jobOpening = defineType({
  name: "jobOpening",
  title: "Job Opening",
  type: "document",
  fields: [
    defineField({ name: "jobId", title: "Job ID", type: "string" }),
    defineField({
      name: "title",
      title: "Job Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "department", title: "Department", type: "string" }),
    defineField({ name: "employmentType", title: "Employment Type", type: "string" }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({ name: "experience", title: "Experience", type: "string" }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3 }),
    defineField({
      name: "responsibilities",
      title: "Responsibilities",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "qualifications",
      title: "Qualifications",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "isOpen", title: "Open", type: "boolean", initialValue: true }),
  ],
});