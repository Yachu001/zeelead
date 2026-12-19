import { defineField, defineType } from "sanity";

export const galleryItem = defineType({
  name: "galleryItem",
  title: "Gallery Item",
  type: "document",
  fields: [
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
      description: "Short supporting line shown under the caption.",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      description:
        "Recommended: landscape 4:3 or 16:9 image (min 1200×900 px). Use Hotspot to keep the main subject centered.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "categoryId",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Infrastructure", value: "infrastructure" },
          { title: "Events", value: "events" },
          { title: "Festivals", value: "festivals" },
          { title: "Campus Life", value: "campus-life" },
        ],
        layout: "dropdown",
      },
      initialValue: "infrastructure",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "categoryOrder",
      title: "Order Within Category",
      type: "number",
      description:
        "Controls the display order inside the selected category (lower numbers appear first, e.g., 1, 2, 3).",
      initialValue: 1,
      validation: (Rule) => Rule.min(1).integer(),
    }),
    defineField({
      name: "isVisible",
      title: "Show on Gallery Page",
      type: "boolean",
      description: "Turn OFF to hide this photo without deleting it.",
      initialValue: true,
    }),
    defineField({
      name: "featured",
      title: "Featured (Wide Card)",
      type: "boolean",
      description: "Makes this card span 2 columns in the grid when a category has 4+ photos.",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Legacy Order (Optional)",
      type: "number",
      hidden: true,
    }),
  ],
  preview: {
    select: {
      title: "caption",
      categoryId: "categoryId",
      categoryOrder: "categoryOrder",
      isVisible: "isVisible",
      media: "image",
    },
    prepare({ title, categoryId, categoryOrder, isVisible, media }) {
      const categoryLabel =
        categoryId === "infrastructure"
          ? "Infrastructure"
          : categoryId === "events"
            ? "Events"
            : categoryId === "festivals"
              ? "Festivals"
              : categoryId === "campus-life"
                ? "Campus Life"
                : categoryId || "Uncategorized";
      const status = isVisible === false ? "Hidden" : "Visible";
      return {
        title,
        subtitle: `${categoryLabel} • #${categoryOrder ?? 999} • ${status}`,
        media,
      };
    },
  },
});