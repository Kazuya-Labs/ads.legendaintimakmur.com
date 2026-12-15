import { sanityClient } from "sanity:client";

// ============================================================
// TIPE DATA KONTEN (dipakai komponen Astro)
// ============================================================

export interface SanityImage {
  _type?: string;
  alt?: string;
  asset?: { _ref?: string; _type?: string };
  hotspot?: unknown;
  crop?: unknown;
}

export interface Produk {
  _id: string;
  title: string;
  slug: string;
  subtitle?: string;
  description: string;
  seoTitle?: string;
  seoDescription?: string;
  image: SanityImage;
}

export function slugifyProduk(value: string): string {
  return (
    value
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 80)
      .replace(/^-|-$/g, "") || "produk"
  );
}

export interface Testimoni {
  _id: string;
  name: string;
  role: string;
  company?: string;
  comment: string;
  initials: string;
  rating: number;
}

export interface Video {
  _id: string;
  title: string;
  wilayah?: string;
  badge?: string;
  aspect: "16/9" | "9/16";
  url: string;
  poster?: SanityImage;
}

export interface Logistik {
  _id: string;
  title: string;
  wilayah: string;
  description: string;
  badge?: string;
  image?: SanityImage;
  videoUrl?: string;
  poster?: SanityImage;
}

export interface Statistik {
  stats: Array<{ value: string; label: string; sub?: string }>;
}

export interface Faq {
  _id: string;
  question: string;
  answer: string;
}

// ============================================================
// QUERY GROQ
// Semua query hanya mengambil konten yang berstatus tampil.
// Urutan mengikuti hasil drag-and-drop di admin panel (orderRank).
// ============================================================

const PRODUK_QUERY = `*[_type == "produk" && isPublished == true] | order(orderRank asc, _createdAt asc) {
  _id,
  title,
  "slug": slug.current,
  subtitle,
  description,
  seoTitle,
  seoDescription,
  image
}`;

const TESTIMONI_QUERY = `*[_type == "testimoni" && isPublished == true] | order(orderRank asc, _createdAt asc) {
  _id,
  name,
  role,
  company,
  comment,
  initials,
  rating
}`;

const VIDEO_QUERY = `*[_type == "video" && isPublished == true] | order(orderRank asc, _createdAt asc) {
  _id,
  title,
  wilayah,
  badge,
  aspect,
  url,
  poster
}`;

const LOGISTIK_QUERY = `*[_type == "logistik" && isPublished == true] | order(orderRank asc, _createdAt asc) {
  _id,
  title,
  wilayah,
  description,
  badge,
  image,
  videoUrl,
  poster
}`;

const STATISTIK_QUERY = `*[_type == "statistik"][0] {
  stats[] {
    value,
    label,
    sub
  }
}`;

const FAQ_QUERY = `*[_type == "faq" && isPublished == true] | order(orderRank asc, _createdAt asc) {
  _id,
  question,
  answer
}`;

// ============================================================
// FETCHER
// ============================================================

const SLUG_FALLBACK: Record<string, string> = {
  "produk-1": "alat-kebersihan-grosir",
  "produk-2": "cakar-taman-plastik",
  "produk-3": "houseware-perabot-unik",
  "produk-4": "gagang-stick-fiber-pvc",
};

function withSlugFallback(items: Produk[]): Produk[] {
  return items.map((item) => ({
    ...item,
    slug: item.slug || SLUG_FALLBACK[item._id] || slugifyProduk(item.title),
  }));
}

export async function getProduk(): Promise<Produk[]> {
  const items = await sanityClient.fetch<Produk[]>(PRODUK_QUERY);
  return withSlugFallback(items);
}

export async function getProdukBySlug(slug: string): Promise<Produk | null> {
  const items = await getProduk();
  return items.find((item) => item.slug === slug) ?? null;
}

export async function getProdukSlugs(): Promise<string[]> {
  const items = await getProduk();
  return items.map((item) => item.slug);
}

export async function getTestimoni(): Promise<Testimoni[]> {
  return sanityClient.fetch(TESTIMONI_QUERY);
}

export async function getVideo(): Promise<Video[]> {
  return sanityClient.fetch(VIDEO_QUERY);
}

export async function getLogistik(): Promise<Logistik[]> {
  return sanityClient.fetch(LOGISTIK_QUERY);
}

export async function getStatistik(): Promise<Statistik | null> {
  return sanityClient.fetch(STATISTIK_QUERY);
}

export async function getFaq(): Promise<Faq[]> {
  return sanityClient.fetch(FAQ_QUERY);
}
