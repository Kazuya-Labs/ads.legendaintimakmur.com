import { defineField, defineType } from "sanity";
import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";

// VIDEO DOKUMENTASI GUDANG YANG TAMPIL DI SECTION #dokumentasi
export default defineType({
  name: "video",
  title: "Video Dokumentasi",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "video" }),
    defineField({
      name: "title",
      title: "Judul Video",
      type: "string",
      validation: (Rule) => Rule.required().max(140),
    }),
    defineField({
      name: "wilayah",
      title: "Wilayah / Keterangan Lokasi",
      type: "string",
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: "badge",
      title: "Label Badge",
      description: "Contoh: Video Riil, Kargo Nasional",
      type: "string",
      initialValue: "Video Riil",
      validation: (Rule) => Rule.max(40),
    }),
    defineField({
      name: "aspect",
      title: "Rasio Video",
      type: "string",
      options: {
        list: [
          { title: "Lanskap (16:9)", value: "16/9" },
          { title: "Vertikal / Reel (9:16)", value: "9/16" },
        ],
        layout: "radio",
      },
      initialValue: "16/9",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL Video",
      description:
        "Tempel tautan file .mp4, YouTube, atau Facebook Reel. Tipe video dideteksi otomatis.",
      type: "url",
      validation: (Rule) => Rule.required().uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "poster",
      title: "Foto Poster (opsional)",
      description:
        "Sangat disarankan untuk video .mp4 agar foto tampil sebelum video dimuat.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "isPublished",
      title: "Tampilkan di website",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "wilayah", media: "poster" },
  },
});
