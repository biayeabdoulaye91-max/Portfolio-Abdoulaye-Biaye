export const emplacementsPortfolio = [
  "profil",
  "welcome",
  "ina-store",
  "trouve-ton-activite",
] as const;

export type EmplacementPortfolio = (typeof emplacementsPortfolio)[number];

export type ImagePortfolio = {
  src: string;
  alt: string;
};

export type ImagesPortfolio = Partial<Record<EmplacementPortfolio, ImagePortfolio>> & {
  projets?: Record<string, ImagePortfolio>;
};

export async function chargerImagesPubliees(): Promise<ImagesPortfolio> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const cle = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !cle) return {};

  try {
    const reponse = await fetch(
      `${url}/rest/v1/medias_portfolio?select=emplacement,texte_alternatif,chemin_public&statut=eq.publie`,
      { headers: { apikey: cle }, next: { revalidate: 60 } },
    );
    if (!reponse.ok) return {};

    const medias = (await reponse.json()) as Array<{
      emplacement: EmplacementPortfolio;
      texte_alternatif: string;
      chemin_public: string;
    }>;
    const resultat: ImagesPortfolio = { projets: {} };
    for (const media of medias) {
      const image = {
        src: `${url}/storage/v1/object/public/portfolio-public/${media.chemin_public.split("/").map(encodeURIComponent).join("/")}`,
        alt: media.texte_alternatif,
      };
      if (media.emplacement.startsWith("projet-")) {
        resultat.projets![media.emplacement.slice("projet-".length)] = image;
      } else if ((emplacementsPortfolio as readonly string[]).includes(media.emplacement)) {
        resultat[media.emplacement as EmplacementPortfolio] = image;
      }
    }
    return resultat;
  } catch {
    return {};
  }
}
