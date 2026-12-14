import { defineField, defineType } from "sanity";

// KARTU ANGKA UTAMA DI SECTION #rekam-jejak (DOKUMEN TUNGGAL)
export default defineType({
  name: "statistik",
  title: "Statistik Rekam Jejak",
  type: "document",
  fields: [
    defineField({
      name: "stats",
      title: "Kartu Statistik",
      description: "Isi 1 sampai 3 kartu angka utama.",
      type: "array",
      of: [
        {
          type: "object",
          name: "stat",
          title: "Kartu",
          fields: [
            defineField({
              name: "value",
              title: "Angka",
              description: "Contoh: 10+, 5.000+, 100%",
              type: "string",
              validation: (Rule) => Rule.required().max(20),
            }),
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (Rule) => Rule.required().max(80),
            }),
            defineField({
              name: "sub",
              title: "Keterangan Kecil",
              type: "string",
              validation: (Rule) => Rule.max(100),
            }),
          ],
          preview: {
            select: { title: "value", subtitle: "label" },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1).max(3),
    }),
  ],
  preview: {
    prepare: () => ({ title: "Statistik Rekam Jejak" }),
  },
});
