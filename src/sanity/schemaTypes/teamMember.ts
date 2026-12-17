import { defineField, defineType } from "sanity";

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
    defineField({ name: "role", title: "Role", type: "string" }),
    defineField({ name: "department", title: "Department", type: "string" }),
    defineField({ name: "experience", title: "Experience", type: "string" }),
    defineField({ name: "bio", title: "Bio", type: "text", rows: 3 }),
    defineField({ name: "photo", title: "Photo", type: "image", options: { hotspot: true } }),
    defineField({ name: "showOnHome", title: "Show on Home", type: "boolean", initialValue: false }),
    defineField({ name: "showOnAbout", title: "Show on About", type: "boolean", initialValue: true }),
    defineField({
      name: "mentorTracks",
      title: "Course Mentor Sections",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Technology", value: "tech" },
          { title: "Finance", value: "finance" },
          { title: "Management", value: "management" },
        ],
      },
    }),
    defineField({ name: "order", title: "Order", type: "number" }),
  ],
});