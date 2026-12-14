import { defineField, defineType } from "sanity";
import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";

// KARTU BUKTI OPERASIONAL LOGISTIK DI SECTION #rekam-jejak
export default defineType({
  name: "logistik",
  title: "Rekam Jejak Logistik",
  type: "document",
  orderings: [orderRankOrdering],
  validation: (Rule) =>
    Rule.custom((doc) => {
      if (!doc?.image && !doc?.videoUrl) {
        return "Isi minimal salah satu: Foto Bukti atau URL Video.";
      }
      return true;
    }),
  fields: [
    orderRankField({ type: "logistik" }),
    defineField({
      name: "title",
      title: "Judul",
      type: "string",
      validation: (Rule) => Rule.required().max(140),
    }),
    defineField({
      name: "wilayah",
      title: "Wilayah",
      type: "string",
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: "description",
      title: "Deskripsi",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required().max(600),
    }),
    defineField({
      name: "badge",
      title: "Label Badge",
      description: "Contoh: Dropping Langsung, Kargo Nasional",
      type: "string",
      validation: (Rule) => Rule.max(40),
    }),
    defineField({
      name: "image",
      title: "Foto Bukti",
      description: "Dipakai jika kartu menampilkan foto (bukan video).",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Teks alternatif (SEO & aksesibilitas)",
          type: "string",
          validation: (Rule) => Rule.max(160),
        }),
      ],
    }),
    defineField({
      name: "videoUrl",
      title: "URL Video",
      description:
        "Kosongkan jika memakai foto. Bisa file .mp4, YouTube, atau Facebook Reel.",
      type: "url",
      validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "poster",
      title: "Foto Poster Video (opsional)",
      type: "image",
      options: { hotspot: true },
      hidden: ({ document }) => !document?.videoUrl,
    }),
    defineField({
      name: "isPublished",
      title: "Tampilkan di website",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "wilayah", media: "image" },
  },
});
