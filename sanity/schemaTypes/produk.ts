import { defineField, defineType } from "sanity";
import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";

// KARTU KATEGORI PRODUK YANG TAMPIL DI SECTION #produk
export default defineType({
  name: "produk",
  title: "Produk",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "produk" }),
    defineField({
      name: "title",
      title: "Nama Produk / Kategori",
      type: "string",
      validation: (Rule) => Rule.required().max(140),
    }),
    defineField({
      name: "slug",
      title: "Slug URL",
      description:
        "Alamat halaman produk, contoh: alat-pel-grosir-banyumas. Klik Generate dari judul.",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subjudul",
      description: "Contoh: Alat Kebersihan Rumah & Industri",
      type: "string",
      validation: (Rule) => Rule.max(100),
    }),
    defineField({
      name: "description",
      title: "Deskripsi",
      type: "text",
      rows: 5,
      validation: (Rule) => Rule.required().max(800),
    }),
    defineField({
      name: "seoTitle",
      title: "Judul SEO (opsional)",
      description:
        "Judul khusus untuk Google. Kosongkan untuk memakai judul produk otomatis.",
      type: "string",
      validation: (Rule) => Rule.max(70),
    }),
    defineField({
      name: "seoDescription",
      title: "Deskripsi SEO (opsional)",
      description: "Ringkasan 120–160 karakter untuk hasil pencarian Google.",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(170),
    }),
    defineField({
      name: "image",
      title: "Foto Produk",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Teks alternatif (SEO & aksesibilitas)",
          type: "string",
          validation: (Rule) => Rule.required().max(160),
        }),
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "isPublished",
      title: "Tampilkan di website",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "subtitle", media: "image" },
  },
});
