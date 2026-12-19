import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "intakeOpen",
      title: "Batch Calendar Intake Open (Master Switch)",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "phone",
      title: "Phone Number (Display)",
      type: "string",
      description: 'Example: "+91 62359 99666"',
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp Number (Digits or +91 format)",
      type: "string",
      description: 'Example: "916235999666"',
    }),
    defineField({
      name: "email",
      title: "Admissions Email",
      type: "string",
    }),
    defineField({
      name: "address",
      title: "Campus Address",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "mapUrl",
      title: "Google Maps Redirect Link",
      type: "url",
      description: "Full Google Maps share/directions link for 'Open in Google Maps'.",
    }),
    defineField({
      name: "mapEmbedUrl",
      title: "Google Maps Embed URL",
      type: "url",
      description: "Iframe embed src URL for campus map sections.",
    }),
    defineField({
      name: "workingDays",
      title: "Working Days",
      type: "string",
      initialValue: "Mon – Fri",
    }),
    defineField({
      name: "workingHours",
      title: "Working Hours",
      type: "string",
      initialValue: "9:30 AM – 5:00 PM",
    }),
    defineField({
      name: "saturdayHours",
      title: "Saturday Hours (Optional)",
      type: "string",
      initialValue: "9:30 AM – 2:00 PM",
    }),
    defineField({
      name: "sundayNote",
      title: "Sunday Note (Optional)",
      type: "string",
      initialValue: "By Appointment",
    }),
    defineField({ name: "facebook", title: "Facebook URL", type: "url" }),
    defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
    defineField({ name: "linkedin", title: "LinkedIn URL", type: "url" }),
    defineField({ name: "youtube", title: "YouTube URL", type: "url" }),
    defineField({ name: "xUrl", title: "X (Twitter) URL", type: "url" }),
    defineField({
      name: "announcementActive",
      title: "Show Top Announcement Bar",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "announcementText",
      title: "Announcement Text",
      type: "string",
    }),
    defineField({
      name: "announcementHref",
      title: "Announcement Link",
      type: "string",
    }),
  ],
});