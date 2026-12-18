import { defineField, defineType } from "sanity";

export const courseBatch = defineType({
  name: "courseBatch",
  title: "Course Batch",
  type: "document",
  fields: [
    defineField({
      name: "batchId",
      title: "Batch ID",
      type: "string",
      description: "Auto-generated format like ZLD-B-001",
      initialValue: async (_, context) => {
        const client = context.getClient({ apiVersion: "2025-01-01" });
        const count = await client.fetch(`count(*[_type == "courseBatch"])`);
        const nextNum = String((Number(count) || 0) + 1).padStart(3, "0");
        return `ZLD-B-${nextNum}`;
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "school",
      title: "School",
      type: "string",
      options: {
        list: [
          { title: "Technology", value: "Technology" },
          { title: "Finance", value: "Finance" },
          { title: "Management", value: "Management" },
        ],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "courseName",
      title: "Course Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "startDate",
      title: "Start Date",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "duration",
      title: "Duration (Text)",
      type: "string",
      description: 'Examples: "6 Months" or "8 Months + 4 Month OJT"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "weeklyDays",
      title: "Class Days",
      type: "string",
      description: 'Example: "Mon – Fri" or "Mon – Sat"',
      initialValue: "Mon – Fri",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "timing",
      title: "Timing",
      type: "string",
      description: 'Example: "9:30 AM – 2:00 PM"',
      initialValue: "9:30 AM – 2:00 PM",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      initialValue: "Main Campus",
    }),
    defineField({
      name: "deliveryType",
      title: "Mode",
      type: "string",
      options: {
        list: [
          { title: "Offline", value: "Offline" },
          { title: "Online", value: "Online" },
          { title: "Hybrid", value: "Hybrid" },
        ],
        layout: "dropdown",
      },
      initialValue: "Offline",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "totalCapacity",
      title: "Batch Strength (Total Capacity)",
      type: "number",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "highlights",
      title: "Course Highlights (2 Points)",
      type: "array",
      of: [{ type: "string" }],
      description: "Add exactly 2 short highlight points shown at the bottom of the batch card.",
      validation: (Rule) => Rule.max(2),
    }),
    defineField({
      name: "isActive",
      title: "Active (Show in Batch Calendar)",
      type: "boolean",
      initialValue: true,
      description: "Turn OFF to hide this batch. It also auto-hides on the website when Vacant reaches 0.",
    }),
  ],
  preview: {
    select: {
      title: "courseName",
      subtitle: "batchId",
      active: "isActive",
    },
    prepare({ title, subtitle, active }) {
      return {
        title: title || "Untitled Batch",
        subtitle: `${subtitle || "No ID"} • ${active === false ? "Inactive" : "Active"}`,
      };
    },
  },
});