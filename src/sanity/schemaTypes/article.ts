import {defineField, defineType} from "sanity";

export default defineType({
  name: "article",
  title: "Article",
  type: "document",
  fields: [
    defineField({name: "title", type: "string", validation: R => R.required()}),
    defineField({name: "slug", type: "slug", options: {source: "title"}, validation: R => R.required()}),
    defineField({name: "coverImage", type: "image", options: {hotspot: true}}),
    defineField({name: "publishedAt", title: "Published at", type: "datetime", validation: R => R.required()}),
    defineField({name: "publisher", title: "Publisher", type: "string"}),          
    defineField({
        name: "views",
        title: "Views",
        type: "number",
        readOnly: true,
        initialValue: 0,
        validation: R => R.min(0),
    }),
    defineField({
      name: "tags", type: "array", of: [{type: "string"}], options: {layout: "tags"}
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "array",
      of: [
        {type: "block"},
        {type: "image", options: {hotspot: true}, fields: [
          {name: "alt", type: "string", title: "Alt text"},
          {name: "caption", type: "string", title: "Caption"}
        ]}
      ]
    }),
    defineField({
      name: "relatedArticles",
      title: "Related articles (manual)",
      type: "array",
      of: [{type: "reference", to: [{type: "article"}]}],
      validation: R => R.max(6)
    }),
  ],
});