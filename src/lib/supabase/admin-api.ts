import "server-only";
import { cookies } from "next/headers";

export const COOKIE_ACCESS = "portfolio_admin_access";
export const COOKIE_REFRESH = "portfolio_admin_refresh";
export const BUCKET_BROUILLONS = "portfolio-brouillons";
export const BUCKET_PUBLIC = "portfolio-public";
export const BUCKET_CV = "portfolio-cv-prive";
export const TAILLE_IMAGE_MAX = 300 * 1024;

export const EMPLACEMENTS = [
  "profil",
  "welcome",
  "ina-store",
  "trouve-ton-activite",
] as const;

export type EmplacementMedia = (typeof EMPLACEMENTS)[number] | `projet-${string}`;

export function emplacementMediaValide(value: string): value is EmplacementMedia {
  return (EMPLACEMENTS as readonly string[]).includes(value) || /^projet-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export type MediaPortfolio = {
  id: string;
  emplacement: EmplacementMedia;
  nom_fichier: string;
  texte_alternatif: string;
  type_mime: string;
  chemin_brouillon: string;
  chemin_public: string | null;
  statut: "brouillon" | "publie";
  cree_le: string;
};

export function configurationSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const clePublique =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const cleServeur = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !clePublique || !cleServeur) return null;
  return { url: url.replace(/\/$/, ""), clePublique, cleServeur };
}

export function entetesServeur(cle: string, json = false): Record<string, string> {
  return {
    apikey: cle,
    ...(json ? { "Content-Type": "application/json" } : {}),
    ...(!cle.startsWith("sb_secret_") ? { Authorization: `Bearer ${cle}` } : {}),
  };
}

export async function verifierAdministrateur(accessToken: string) {
  const config = configurationSupabase();
  if (!config) return false;

  try {
    const reponse = await fetch(`${config.url}/auth/v1/user`, {
      headers: {
        apikey: config.clePublique,
        Authorization: `Bearer ${accessToken}`,
      },
      cache: "no-store",
    });
    if (!reponse.ok) return false;
    const utilisateur = (await reponse.json()) as {
      app_metadata?: { role?: string };
    };
    return utilisateur.app_metadata?.role === "admin";
  } catch {
    return false;
  }
}

export async function sessionAdminValide() {
  const jeton = cookies().get(COOKIE_ACCESS)?.value;
  return Boolean(jeton && (await verifierAdministrateur(jeton)));
}

export function cheminObjet(bucket: string, path: string) {
  return `${bucket}/${path.split("/").map(encodeURIComponent).join("/")}`;
}

export async function supprimerObjet(
  config: NonNullable<ReturnType<typeof configurationSupabase>>,
  bucket: string,
  path: string,
) {
  return fetch(`${config.url}/storage/v1/object/${encodeURIComponent(bucket)}`, {
    method: "DELETE",
    headers: { ...entetesServeur(config.cleServeur, true) },
    body: JSON.stringify({ prefixes: [path] }),
    cache: "no-store",
  });
}
