import { PortableText } from "@portabletext/react";

export default {
    name: "course",
    type: "document",
    title: "Course",
    fields: [
        { name: "title", type: "string", title: "Course Title" },
        {
            name: "slug",
            type: "slug",
            title: "Slug",
            options: { source: "title", maxLength: 96 },
        },
        {
            name: "description",
            type: "array",
            title: "Description",
            of: [{ type: "block" }],
        },
        { name: "heroImage", type: "image", title: "Hero Image" },
        { name: "brochure", type: "file", title: "Brochure (PDF)" },
        {
            name: "level",
            type: "number",
            title: "Level",
            validation: (Rule: any) => Rule.min(1).integer(),
        },
        {
            name: "hours",
            type: "number",
            title: "Total Hours",
            validation: (Rule: any) => Rule.min(1).integer(),
        },
        {
            name: "modules",
            type: "number",
            title: "Modules / Lessons",
            validation: (Rule: any) => Rule.min(1).integer(),
        },
        {
            name: "modality",
            type: "string",
            title: "Modality",
            options: {
                list: [
                    { title: "In Person", value: "in_person" },
                    { title: "Remote", value: "remote" },
                    { title: "In Person & Remote", value: "hybrid" },
                ],
                layout: "dropdown",
            },
        },
        {
            name: "tags",
            type: "array",
            title: "Tags (for sorting/filtering)",
            description: "Internal labels used to group or filter courses on the site.",
            of: [{ type: "string" }],
            options: {
                layout: "tags",
            },
        },
        {
            name: "price",
            title: "Price",
            type: "money",
            description: "List price in correct currency"
        },
        {
            name: "relatedCourses",
            title: "Related courses (manual)",
            type: "array",
            of: [{ type: "reference", to: [{ type: "course" }] }],
            validation: (Rule:any) => Rule.max(6)
        },
        { name: "startDate", title: "Start date", type: "date" }
    ],
};
