import { createImageUrlBuilder } from "@sanity/image-url";
import { sanityClient } from "sanity:client";
import type { SanityImage } from "./sanity";

// Helper URL gambar Sanity CDN.
// Transform (resize, crop, auto WebP/AVIF) dilakukan oleh CDN Sanity,
// sehingga tidak perlu mengunduh gambar saat build.
const builder = createImageUrlBuilder(sanityClient);

export function fotoUrl(
  image: SanityImage | undefined | null,
  width: number,
  height?: number,
): string {
  if (!image?.asset?._ref) return "";
  let url = builder.image(image).width(width).auto("format").quality(82);
  if (height) url = url.height(height).fit("crop");
  return url.url();
}

export function fotoSrcSet(
  image: SanityImage | undefined | null,
  widths: number[],
  aspectRatio?: number,
): string {
  if (!image?.asset?._ref) return "";
  return widths
    .map((width) => {
      const height = aspectRatio ? Math.round(width / aspectRatio) : undefined;
      return `${fotoUrl(image, width, height)} ${width}w`;
    })
    .join(", ");
}
