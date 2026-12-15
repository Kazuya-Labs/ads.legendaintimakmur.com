// ============================================================
// SEED KONTEN AWAL KE SANITY
// Jalankan sekali: SANITY_WRITE_TOKEN=... bun scripts/seed-sanity.mjs
// Script ini idempoten (createOrReplace dengan ID tetap), aman diulang.
// ============================================================

import { createClient } from "@sanity/client";
import { createReadStream, existsSync } from "node:fs";
import { basename, resolve } from "node:path";

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID || "5rqwe2bq";
const dataset = process.env.PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_WRITE_TOKEN;

if (!token) {
  console.error(
    "SANITY_WRITE_TOKEN wajib diisi. Contoh:\n" +
      "SANITY_WRITE_TOKEN=sk... bun scripts/seed-sanity.mjs",
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2026-01-01",
  token,
  useCdn: false,
});

// Gambar seed sengaja disimpan di scripts/seed-assets (bukan src/assets/images)
// karena hanya dipakai sekali saat mengisi konten awal ke Sanity.
const IMAGE_DIR = resolve("scripts/seed-assets");
const uploadCache = new Map();

/** Upload gambar lokal ke Sanity sekali, lalu kembalikan asset _id. */
async function upload(file) {
  if (uploadCache.has(file)) return uploadCache.get(file);

  const filePath = resolve(IMAGE_DIR, file);
  if (!existsSync(filePath)) {
    throw new Error(`File gambar tidak ditemukan: ${filePath}`);
  }

  const asset = await client.assets.upload(
    "image",
    createReadStream(filePath),
    { filename: basename(filePath) },
  );
  uploadCache.set(file, asset._id);
  console.log(`  uploaded: ${file} -> ${asset._id}`);
  return asset._id;
}

function imageField(assetId, alt) {
  return {
    _type: "image",
    asset: { _type: "reference", _ref: assetId },
    ...(alt ? { alt } : {}),
  };
}

function rank(index) {
  return String(index + 1).padStart(4, "0");
}

// ------------------------------------------------------------
// DATA PRODUK (4 KARTU KATEGORI)
// ------------------------------------------------------------
const produkList = [
  {
    file: "pelLegendaIntiMakmurnew.jpg",
    alt: "Alat pel dan perlengkapan kebersihan grosir Legenda Inti Makmur",
    title: "Cleaning Equipment",
    slug: "alat-kebersihan-grosir",
    subtitle: "Alat Kebersihan Rumah & Industri",
    description:
      "Aneka model alat pel lantai (pel karet, pel putar), sikat toilet, dan sapu dengan durabilitas tinggi untuk supply toko ritel maupun vendor cleaning service.",
    seoTitle: "Grosir Alat Kebersihan Banyumas",
    seoDescription:
      "Supplier grosir alat pel, sapu, dan sikat toilet tangan pertama di Pekuncen Banyumas. Stok melimpah, harga kompetitif, kirim nasional.",
  },
  {
    file: "cakarNew.jpg",
    alt: "Cakar taman plastik kokoh untuk kebersihan rumah",
    title: "Cakar Taman",
    slug: "cakar-taman-plastik",
    subtitle: "Tekstil Kebersihan Rumah Tangga",
    description:
      "Cakar Taman multifungsi berbahan plastik kokoh untuk mengumpulkan sampah daun atau menggemburkan tanah dengan mudah.",
    seoTitle: "Grosir Cakar Taman Plastik Banyumas",
    seoDescription:
      "Cakar taman plastik kokoh untuk toko perabot dan grosir. Supplier tangan pertama dari Pekuncen Banyumas, siap kirim ke seluruh Indonesia.",
  },
  {
    file: "gantunganBaju.jpg",
    alt: "Gantungan baju dan perabot rumah tangga unik",
    title: "Houseware & Barang Unik",
    slug: "houseware-perabot-unik",
    subtitle: "Perabot Praktis & Pernak-Pernik Inovatif",
    description:
      "Peralatan rumah tangga fungsional, gantungan baju, rak bumbu minimalis, dan perabot unik yang selalu viral di media sosial.",
    seoTitle: "Grosir Houseware & Perabot Unik",
    seoDescription:
      "Grosir gantungan baju, rak bumbu, dan perabot rumah tangga unik tangan pertama. Cocok untuk toko, reseller, dan olshop. Kirim nasional.",
  },
  {
    file: "tumpukan-ember.jpg",
    alt: "Gagang fiber PVC dan tumpukan ember untuk pengrajin",
    title:
      "Gagang Stick Handle Perlengkapan Pengrajin Sapu,Pel Dan Kebutuhan lain yang menggunakan gagang fiber PVC",
    slug: "gagang-stick-fiber-pvc",
    subtitle: "Wadah & Kontainer Rumah Tangga",
    description:
      "Kami melayani Partai besar dan industri kecil para pengrajin sapu,pel lantai, sikat dorong,wiper air,garuk daun yang menggunakan stik, tongkat Handel gagang pipa fiber PVC untuk pegangan kualitas kuat tebal,tahan air anti karat dan anti penyok, keras lurus anti bengkok ",
    seoTitle: "Grosir Gagang Stick Fiber PVC",
    seoDescription:
      "Supplier gagang stick fiber PVC untuk pengrajin sapu, pel, sikat dorong, dan wiper. Kuat, anti karat, lurus. Partai besar dari Banyumas.",
  },
];

// ------------------------------------------------------------
// DATA TESTIMONI
// ------------------------------------------------------------
const testimoniList = [
  {
    name: "H. B. S.",
    role: "Pemilik Toko Perabot Grosir",
    company: "Pelanggan Cargo Luar Jawa",
    initials: "BS",
    rating: 5,
    comment:
      "Awalnya ragu transfer besar untuk kirim ke luar pulau. Ternyata barang dipacking aman banget pakai karung double dan dus lapis tebal. Alat pel dan keset catur aman sampai tujuan tanpa cacat. Margin keuntungan toko saya naik sejak ambil dari tangan pertama.",
  },
  {
    name: "Ibu S. R.",
    role: "Agen Lapak Pasar & Grosir Kelontong",
    company: "Pelanggan Dropping Rutin Banyumas",
    initials: "SR",
    rating: 5,
    comment:
      "Sangat terbantu dengan sistem dropping langsung ke toko. Stok pel karet, sikat, dan sapu di lapak saya selalu aman, tidak pernah putus dari gudang pusat Pekuncen. Kalau ada barang pecah saat pengantaran, adminnya responsif langsung diganti baru.",
  },
  {
    name: "H. W.",
    role: "Owner Olshop Perabot Unik",
    company: "Pelanggan Grosir Volume Jakarta",
    initials: "HW",
    rating: 5,
    comment:
      "Sistem update stok hariannya sangat transparan di grup WhatsApp. Untuk kebutuhan reseller online seperti saya, kontinuitas stok barang unik rumah tangga di sini sangat aman. Klaim after sales-nya tidak berbelit-belit.",
  },
];

// ------------------------------------------------------------
// DATA VIDEO DOKUMENTASI
// ------------------------------------------------------------
const videoList = [
  {
    title: "Aktivitas Distribusi di Gudang Pusat",
    wilayah: "Pekuncen, Banyumas",
    badge: "Video Riil",
    aspect: "9/16",
    url: "https://web.facebook.com/reel/2427637867711251",
  },
  {
    title: "Packing Kargo Nasional",
    wilayah: "Sumatera, Kalimantan, Sulawesi hingga NTT",
    badge: "Kargo Nasional",
    aspect: "16/9",
    url: "https://files.catbox.moe/r5u6mf.mp4",
    posterFile: "pengiriman-ntt.jpg",
  },
];

// ------------------------------------------------------------
// DATA STATISTIK REKAM JEJAK
// ------------------------------------------------------------
const statistik = {
  _id: "statistik",
  _type: "statistik",
  stats: [
    {
      _key: "stat-1",
      value: "10+",
      label: "Kota Dropping Rutin",
      sub: "Jawa Tengah & Sekitarnya",
    },
    {
      _key: "stat-2",
      value: "5.000+",
      label: "Produk Terkirim / Bulan",
      sub: "Skala Nasional & Lokal",
    },
    {
      _key: "stat-3",
      value: "100%",
      label: "Real Gudang & Fisik",
      sub: "Bukan Dropshipper Tangan Ke-2",
    },
  ],
};

// ------------------------------------------------------------
// DATA LOGISTIK (REKAM JEJAK)
// ------------------------------------------------------------
const logistikList = [
  {
    title: "Dropping Armada Lokal Harian",
    wilayah: "Banyumas, Pekuncen, Ajibarang & Sekitarnya",
    description:
      "Distribusi terjadwal langsung ke depan toko ritel dan warung kelontong mitra menggunakan armada pikap internal.",
    badge: "Dropping Langsung",
    imageFile: "bukti-kirim.png",
    imageAlt: "Bukti pengiriman armada lokal ke toko mitra",
  },
  {
    title: "Ekspedisi Cargo Luar Pulau",
    wilayah: "Sumatera, Kalimantan, Sulawesi hingga NTT",
    description:
      "Pengiriman partai besar menggunakan kargo langganan termurah dengan standar keamanan packing karung berlapis tebal.",
    badge: "Kargo Nasional",
    videoUrl: "https://files.catbox.moe/r5u6mf.mp4",
    posterFile: "pengiriman-ntt.jpg",
  },
];

// ------------------------------------------------------------
// DATA FAQ
// ------------------------------------------------------------
const faqList = [
  {
    question: "Berapa minimal order (MOQ) untuk belanja grosir di sini?",
    answer:
      "Sebagai supplier tangan pertama, kami memberikan minimum order yang sangat ramah bagi toko retail, pasar, maupun reseller. Pembelian tidak harus berskala kontainer. Untuk detail minimal order per dus atau per bal tiap jenis barang, silakan langsung hubungi admin kami.",
  },
  {
    question:
      "Bagaimana sistem pengiriman untuk wilayah Banyumas dan luar pulau?",
    answer:
      "Untuk wilayah karesidenan Banyumas (Pekuncen, Ajibarang, Purwokerto, dll), kami melayani pengantaran langsung via armada dropping internal kami. Sedangkan untuk luar kota dan luar pulau, barang dikirim via ekspedisi kargo darat/laut langganan dengan tarif paling hemat.",
  },
  {
    question: "Apakah packing pengiriman ke luar kota/pulau dijamin aman?",
    answer:
      "Sangat aman. Kami menerapkan standar packing khusus grosir menggunakan karung double berlapis tebal dan boks kardus yang diikat kuat. Hal ini untuk memastikan produk alat pel, keset, dan perabot plastik tidak pecah atau rusak selama proses perjalanan kargo.",
  },
  {
    question:
      "Bagaimana cara melihat katalog produk terupdate dan daftar harganya?",
    answer:
      "Anda bisa langsung menekan tombol Masuk Grup WhatsApp di halaman ini atau bergabung ke Saluran grosir resmi kami. Tim admin kami selalu mengupdate ketersediaan stok barang unik dan peralatan rumah tangga setiap hari secara transparan.",
  },
];

// ------------------------------------------------------------
// EKSEKUSI
// ------------------------------------------------------------
async function main() {
  console.log(`Seed ke project ${projectId} / dataset ${dataset}`);

  console.log("\n[1/6] Upload gambar produk...");
  const produkDocs = [];
  for (const [index, item] of produkList.entries()) {
    const assetId = await upload(item.file);
    produkDocs.push({
      _id: `produk-${index + 1}`,
      _type: "produk",
      orderRank: rank(index),
      title: item.title,
      slug: { _type: "slug", current: item.slug },
      subtitle: item.subtitle,
      description: item.description,
      seoTitle: item.seoTitle,
      seoDescription: item.seoDescription,
      image: imageField(assetId, item.alt),
      isPublished: true,
    });
  }

  console.log("\n[2/6] Upload poster & siapkan video...");
  const videoDocs = [];
  for (const [index, item] of videoList.entries()) {
    const posterAsset = item.posterFile
      ? await upload(item.posterFile)
      : undefined;
    videoDocs.push({
      _id: `video-${index + 1}`,
      _type: "video",
      orderRank: rank(index),
      title: item.title,
      wilayah: item.wilayah,
      badge: item.badge,
      aspect: item.aspect,
      url: item.url,
      ...(posterAsset ? { poster: imageField(posterAsset) } : {}),
      isPublished: true,
    });
  }

  console.log("\n[3/6] Siapkan logistik...");
  const logistikDocs = [];
  for (const [index, item] of logistikList.entries()) {
    const imageAsset = item.imageFile
      ? await upload(item.imageFile)
      : undefined;
    const posterAsset = item.posterFile
      ? await upload(item.posterFile)
      : undefined;
    logistikDocs.push({
      _id: `logistik-${index + 1}`,
      _type: "logistik",
      orderRank: rank(index),
      title: item.title,
      wilayah: item.wilayah,
      description: item.description,
      badge: item.badge,
      ...(imageAsset ? { image: imageField(imageAsset, item.imageAlt) } : {}),
      ...(item.videoUrl ? { videoUrl: item.videoUrl } : {}),
      ...(posterAsset ? { poster: imageField(posterAsset) } : {}),
      isPublished: true,
    });
  }

  console.log("\n[4/6] Buat dokumen produk, testimoni, video, logistik...");
  const testimoniDocs = testimoniList.map((item, index) => ({
    _id: `testimoni-${index + 1}`,
    _type: "testimoni",
    orderRank: rank(index),
    ...item,
    isPublished: true,
  }));

  const faqDocs = faqList.map((item, index) => ({
    _id: `faq-${index + 1}`,
    _type: "faq",
    orderRank: rank(index),
    ...item,
    isPublished: true,
  }));

  const transaksi = client.transaction();
  for (const doc of [
    ...produkDocs,
    ...videoDocs,
    ...logistikDocs,
    ...testimoniDocs,
    ...faqDocs,
    statistik,
  ]) {
    transaksi.createOrReplace(doc);
  }
  await transaksi.commit();

  console.log("\n[5/6] Verifikasi jumlah dokumen...");
  const jumlah = await client.fetch(
    `{
      "produk": count(*[_type == "produk"]),
      "testimoni": count(*[_type == "testimoni"]),
      "video": count(*[_type == "video"]),
      "logistik": count(*[_type == "logistik"]),
      "statistik": count(*[_type == "statistik"]),
      "faq": count(*[_type == "faq"])
    }`,
  );
  console.log(jumlah);

  console.log("\n[6/6] Selesai. Buka /admin untuk melihat konten.");
}

main().catch((error) => {
  console.error("\nSeed gagal:", error.message);
  process.exit(1);
});
