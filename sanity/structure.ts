import type { StructureResolver } from "sanity/structure";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";

// MENU ADMIN PANEL (SANITY STUDIO)
export const struktur: StructureResolver = (S, context) =>
  S.list()
    .title("Konten Website")
    .items([
      orderableDocumentListDeskItem({
        type: "produk",
        title: "Produk",
        S,
        context,
      }),
      orderableDocumentListDeskItem({
        type: "testimoni",
        title: "Testimoni",
        S,
        context,
      }),
      orderableDocumentListDeskItem({
        type: "video",
        title: "Dokumentasi Video",
        S,
        context,
      }),
      S.divider(),
      orderableDocumentListDeskItem({
        type: "logistik",
        title: "Rekam Jejak Logistik",
        S,
        context,
      }),
      S.listItem()
        .title("Statistik Rekam Jejak")
        .id("statistik")
        .child(
          S.document()
            .schemaType("statistik")
            .documentId("statistik")
            .title("Statistik Rekam Jejak"),
        ),
      S.divider(),
      orderableDocumentListDeskItem({
        type: "faq",
        title: "FAQ",
        S,
        context,
      }),
    ]);
