import "server-only";

export type ProjetPortfolio = {
  slug: string;
  titre: string;
  description_courte: string | null;
  technologies: string[] | null;
  url_demo: string | null;
  url_code: string | null;
  ordre: number | null;
};

export type MediaPortfolio = {
  emplacement: string;
  chemin_public: string | null;
  texte_alternatif: string | null;
};

export type ProfilPortfolio = {
  nom: string | null;
  titre: string | null;
  accroche: string | null;
  photo_confirmee: boolean;
};

const URL_SUPABASE = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const CLE_SUPABASE = process.env.SUPABASE_SERVICE_ROLE_KEY;

async function lireTable<T>(table: string, selection: string): Promise<T[]> {
  if (!URL_SUPABASE || !CLE_SUPABASE) return [];

  try {
    const response = await fetch(
      `${URL_SUPABASE}/rest/v1/${table}?${selection}`,
      {
        headers: {
          apikey: CLE_SUPABASE,
          Accept: "application/json",
        },
        next: { revalidate: 300 },
      },
    );

    if (!response.ok) return [];
    const rows: unknown = await response.json();
    return Array.isArray(rows) ? (rows as T[]) : [];
  } catch {
    return [];
  }
}

export async function getPortfolioData() {
  const [projets, medias, profils] = await Promise.all([
    lireTable<ProjetPortfolio>(
      "projets",
      "select=slug,titre,description_courte,technologies,url_demo,url_code,ordre&statut=eq.publie&order=ordre.asc",
    ),
    lireTable<MediaPortfolio>(
      "medias_portfolio",
      "select=emplacement,chemin_public,texte_alternatif&statut=eq.publie&chemin_public=not.is.null",
    ),
    lireTable<ProfilPortfolio>(
      "profil",
      "select=nom,titre,accroche,photo_confirmee&singleton=eq.true&statut=eq.publie&limit=1",
    ),
  ]);

  return {
    projets,
    medias,
    profil: profils[0] ?? null,
  };
}

export function urlMediaPortfolio(chemin: string | null | undefined) {
  if (!chemin) return null;
  if (/^https?:\/\//i.test(chemin)) return chemin;
  if (!URL_SUPABASE) return null;

  if (chemin.startsWith("/")) return `${URL_SUPABASE}${chemin}`;
  return `${URL_SUPABASE}/storage/v1/object/public/${chemin.replace(/^\/+/, "")}`;
}

function normaliserEmplacement(emplacement: string) {
  return emplacement
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

export function trouverImageProjet(medias: MediaPortfolio[], slug: string) {
  const cleSlug = normaliserEmplacement(slug);
  const media = medias.find((element) => {
    const emplacement = normaliserEmplacement(element.emplacement);
    return (
      emplacement === cleSlug ||
      emplacement === `projet${cleSlug}` ||
      emplacement === `image${cleSlug}`
    );
  });
  return urlMediaPortfolio(media?.chemin_public);
}

export function trouverPhotoProfil(medias: MediaPortfolio[]) {
  const media = medias.find((element) => {
    const emplacement = normaliserEmplacement(element.emplacement);
    return ["profil", "photoprofil", "photoabdoulaye", "hero"].includes(
      emplacement,
    );
  });
  return urlMediaPortfolio(media?.chemin_public);
}
