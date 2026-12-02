import type { MetadataRoute } from "next";

function obtenirAdresseSite(): URL | null {
  const valeur = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!valeur) return null;

  try {
    const url = new URL(valeur);
    return url.protocol === "https:" || url.hostname === "localhost" ? url : null;
  } catch {
    return null;
  }
}

export default function robots(): MetadataRoute.Robots {
  const site = obtenirAdresseSite();

  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    ...(site ? { sitemap: new URL("/sitemap.xml", site).toString() } : {}),
  };
}
