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
  subtitle?: string;
  description: string;
  image: SanityImage;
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
  subtitle,
  description,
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

export async function getProduk(): Promise<Produk[]> {
  return sanityClient.fetch(PRODUK_QUERY);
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
