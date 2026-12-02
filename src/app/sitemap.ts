import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const valeur = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!valeur) return [];

  try {
    const site = new URL(valeur);
    if (site.protocol !== "https:" && site.hostname !== "localhost") return [];

    return [{ url: site.origin, changeFrequency: "monthly", priority: 1 }];
  } catch {
    return [];
  }
}
