import type { ImageAsset } from "./ReferenceImage";

export const images = {
  logo: { src: "/images/optimized/Vittahii%20Logo%201.webp", width: 6468, height: 3650 },
  archive: { src: "/images/optimized/Family%20archive.webp", width: 1904, height: 2576 },
  archiveDetail: { src: "/images/optimized/Historical%20dairy.webp", width: 712, height: 992 },
  ghee: { src: "/images/products/ghee-jars-stone.png", width: 1536, height: 1024 },
  quality: { src: "/images/optimized/32e9960f-cba2-4762-94d5-6198d82f4222.webp", width: 1536, height: 1024 },
  process: { src: "/images/optimized/aef827aa-7736-41cd-946c-25030eca35b4.webp", width: 1919, height: 820 },
  founder: { src: "/images/founder/nishant-kotkar.png", width: 1024, height: 1536, crop: { x: 0, y: 0, width: 1024, height: 1353 } },
  range: { src: "/images/products/ghee-range-assortment.png", width: 1536, height: 1024 },
} satisfies Record<string, ImageAsset>;
