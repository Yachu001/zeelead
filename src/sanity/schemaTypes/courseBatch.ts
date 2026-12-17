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
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "school",
      title: "School",
      type: "string",
      options: { list: ["Technology", "Finance", "Management"] },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "courseName",
      title: "Course Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "startDate", title: "Start Date", type: "date" }),
    defineField({ name: "durationMonths", title: "Duration (Months)", type: "number" }),
    defineField({ name: "weeklyDays", title: "Weekly Days", type: "string" }),
    defineField({ name: "timing", title: "Timing", type: "string" }),
    defineField({
      name: "deliveryType",
      title: "Delivery Type",
      type: "string",
      options: { list: ["Offline", "Online", "Hybrid"] },
      initialValue: "Offline",
    }),
    defineField({ name: "location", title: "Location", type: "string" }),
    defineField({
      name: "totalCapacity",
      title: "Total Capacity",
      type: "number",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({ name: "isActive", title: "Active", type: "boolean", initialValue: true }),
  ],
});