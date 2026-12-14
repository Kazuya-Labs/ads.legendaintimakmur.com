import { defineField, defineType } from "sanity";
import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";

// ULASAN MITRA YANG TAMPIL DI SECTION #testimonial
export default defineType({
  name: "testimoni",
  title: "Testimoni",
  type: "document",
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "testimoni" }),
    defineField({
      name: "name",
      title: "Nama",
      description: "Boleh disingkat demi privasi, contoh: H. B. S.",
      type: "string",
      validation: (Rule) => Rule.required().max(80),
    }),
    defineField({
      name: "role",
      title: "Jabatan / Peran",
      description: "Contoh: Pemilik Toko Perabot Grosir",
      type: "string",
      validation: (Rule) => Rule.required().max(120),
    }),
    defineField({
      name: "company",
      title: "Asal / Keterangan",
      description: "Contoh: Pelanggan Cargo Luar Jawa",
      type: "string",
      validation: (Rule) => Rule.max(120),
    }),
    defineField({
      name: "comment",
      title: "Isi Ulasan",
      type: "text",
      rows: 6,
      validation: (Rule) => Rule.required().max(1000),
    }),
    defineField({
      name: "initials",
      title: "Inisial Avatar",
      description: "Maksimal 3 huruf, contoh: BS",
      type: "string",
      validation: (Rule) => Rule.required().min(1).max(3),
    }),
    defineField({
      name: "rating",
      title: "Rating Bintang",
      type: "number",
      options: { list: [1, 2, 3, 4, 5], layout: "radio" },
      initialValue: 5,
      validation: (Rule) => Rule.required().min(1).max(5),
    }),
    defineField({
      name: "isPublished",
      title: "Tampilkan di website",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "role", media: "image" },
  },
});
