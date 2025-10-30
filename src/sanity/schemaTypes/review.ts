import { defineField, defineType } from "sanity";

export default defineType({
  name: "review",
  title: "Review",
  type: "document",
  fields: [
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      rows: 3,
      validation: (R) => R.required().min(10),
    }),
    defineField({
      name: "author",
      title: "Author name",
      type: "string",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "role",
      title: "Author role / Company",
      type: "string",
    }),
    defineField({
      name: "avatar",
      title: "Author photo",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", type: "string", title: "Alt text" }],
    }),
    defineField({
      name: "rating",
      title: "Rating (1–5)",
      type: "number",
      validation: (R) => R.min(1).max(5),
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "featured",
      title: "Show on homepage",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "order",
      title: "Manual order (low shows first)",
      type: "number",
    }),
  ],
  preview: {
    select: { title: "author", subtitle: "role", media: "avatar" },
    prepare(sel) {
      return { title: sel.title || "Unnamed", subtitle: sel.subtitle || "Review", media: sel.media };
    },
  },
});
