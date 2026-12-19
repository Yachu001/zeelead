import React from "react";
import {
  defineArrayMember,
  defineField,
  defineType,
  type ArrayOfObjectsInputProps,
} from "sanity";

const PORTABLE_TEXT_DOCS_URL =
  "https://www.sanity.io/docs/presenting-block-content";

function BodyEditorGuide(props: ArrayOfObjectsInputProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <div
        style={{
          padding: "10px 12px",
          borderRadius: "8px",
          border: "1px solid rgba(200, 160, 101, 0.45)",
          background: "rgba(21, 43, 35, 0.04)",
          fontSize: "12px",
          lineHeight: 1.5,
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: "4px" }}>
          Documentation — How to use Body Content
        </div>
        <div>
          Use <strong>H2 / H3</strong> headings to split sections, short paragraphs
          for readability, and bullet lists for checklists. Inline images are
          supported between sections.
        </div>
        <div style={{ marginTop: 6 }}>
          <a
            href={PORTABLE_TEXT_DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline", fontWeight: 600 }}
          >
            Official Sanity Block Content Documentation
          </a>
        </div>
      </div>
      {props.renderDefault(props)}
    </div>
  );
}

export const blogPost = defineType({
  name: "blogPost",
  title: "Insights & News Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Career", value: "career" },
          { title: "Insights", value: "insights" },
          { title: "News", value: "news" },
        ],
        layout: "radio",
      },
      initialValue: "insights",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "categoryLabel",
      title: "Category Badge Label (Optional)",
      type: "string",
      description:
        "Optional badge override (e.g., Career • Guidance). Falls back to Career, Insights, or News.",
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      description:
        "Recommended: 1600×900 px (16:9 landscape, min 1200px wide) for crisp hero & featured cards. Keep file size under ~1–2 MB; use hotspot to protect faces/subjects.",
    }),
    defineField({
      name: "excerpt",
      title: "Brief / Excerpt",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "readMinutes",
      title: "Read Time (Minutes)",
      type: "number",
      description: "Enter minutes as a number (e.g., 5 -> '5 min read').",
      validation: (Rule) => Rule.min(1).max(60),
    }),
    defineField({
      name: "authorName",
      title: "Author Name",
      type: "string",
    }),
    defineField({
      name: "authorRole",
      title: "Author Title / Role",
      type: "string",
    }),
    defineField({
      name: "body",
      title: "Body Content",
      type: "array",
      description:
        "Documentation: Structure articles with H2/H3 section headings, concise paragraphs, and bullet lists.",
      components: {
        input: BodyEditorGuide,
      },
      of: [
        defineArrayMember({ type: "block" }),
        defineArrayMember({
          name: "inlineImage",
          title: "Inline Image (1200×800 px recommended)",
          type: "image",
          options: { hotspot: true },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "coverImage",
    },
    prepare({ title, subtitle, media }) {
      const label =
        subtitle === "career"
          ? "Career"
          : subtitle === "news"
            ? "News"
            : "Insights";
      return {
        title,
        subtitle: label,
        media,
      };
    },
  },
});