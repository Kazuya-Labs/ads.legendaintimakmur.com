import { defineField, defineType } from "sanity";
import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";

// PERTANYAAN UMUM DI SECTION #faq (JUGA OTOMATIS JADI JSON-LD)
export default defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "faq" }),
    defineField({
      name: "question",
      title: "Pertanyaan",
      type: "string",
      validation: (Rule) => Rule.required().max(240),
    }),
    defineField({
      name: "answer",
      title: "Jawaban",
      type: "text",
      rows: 5,
      validation: (Rule) => Rule.required().max(1200),
    }),
    defineField({
      name: "isPublished",
      title: "Tampilkan di website",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "question" },
  },
});
