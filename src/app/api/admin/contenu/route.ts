import { NextResponse } from "next/server";
import {
  BUCKET_CV,
  configurationSupabase,
  entetesServeur,
  sessionAdminValide,
} from "@/lib/supabase/admin-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SECTIONS = {
  profil: ["nom", "nom_en", "titre", "titre_en", "accroche", "accroche_en", "presentation", "presentation_en", "email", "whatsapp", "cv_chemin", "photo_confirmee", "statut_professionnel", "statut"],
  competences: ["nom", "nom_en", "categorie", "categorie_en", "niveau", "ordre", "statut"],
  projets: ["slug", "titre", "titre_en", "description_courte", "description_courte_en", "description", "description_en", "technologies", "technologies_en", "url_demo", "url_code", "ordre", "statut"],
  experiences: ["type", "poste", "poste_en", "organisation", "organisation_en", "description", "description_en", "debut", "fin", "en_cours", "ordre", "statut"],
  liens_sociaux: ["plateforme", "plateforme_en", "libelle", "libelle_en", "url", "ordre", "statut"],
  apparence: ["theme_initial", "contenu_admin_actif", "maintenance_active"],
  seo: ["titre", "titre_en", "description", "description_en", "image_og_chemin"],
} as const;

type Section = keyof typeof SECTIONS;
type Valeurs = Record<string, unknown>;

function sectionValide(value: unknown): value is Section {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(SECTIONS, value);
}

function origineValide(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

function nettoyerValeurs(section: Section, input: unknown): Valeurs | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const source = input as Valeurs;
  const resultat: Valeurs = {};

  for (const cle of SECTIONS[section]) {
    if (!(cle in source)) continue;
    const valeur = source[cle];

    if (["photo_confirmee", "en_cours", "contenu_admin_actif", "maintenance_active"].includes(cle)) {
      if (typeof valeur !== "boolean") return null;
      resultat[cle] = valeur;
      continue;
    }
    if (["niveau", "ordre"].includes(cle)) {
      if (valeur === null || valeur === "") {
        resultat[cle] = cle === "ordre" ? 0 : null;
      } else {
        const nombre = Number(valeur);
        if (!Number.isInteger(nombre) || (cle === "niveau" && (nombre < 1 || nombre > 5)) || (cle === "ordre" && Math.abs(nombre) > 10000)) return null;
        resultat[cle] = nombre;
      }
      continue;
    }
    if (cle === "technologies" || cle === "technologies_en") {
      if (!Array.isArray(valeur) || valeur.length > 12 || valeur.some((item) => typeof item !== "string" || item.trim().length > 40)) return null;
      resultat[cle] = valeur.map((item) => (item as string).trim()).filter(Boolean);
      continue;
    }
    if (typeof valeur !== "string") return null;
    const texte = valeur.trim();
    const limites: Record<string, number> = {
      nom: 160, titre: 180, accroche: 320, presentation: 3000, email: 254,
      whatsapp: 20, cv_chemin: 500, categorie: 80, slug: 100, type: 12, statut_professionnel: 20,
      description_courte: 320, description: 5000, url_demo: 500,
      url_code: 500, poste: 160, organisation: 160, debut: 10,
      fin: 10, plateforme: 80, libelle: 120, url: 500,
      theme_initial: 10, image_og_chemin: 500,
      nom_en: 160, titre_en: 180, accroche_en: 320, presentation_en: 3000,
      categorie_en: 80, description_courte_en: 320, description_en: 5000,
      poste_en: 160, organisation_en: 160, plateforme_en: 80, libelle_en: 120,
    };
    const limite = section === "seo" && cle === "titre_en" ? 70
      : section === "seo" && cle === "description_en" ? 180
        : section === "projets" && cle === "titre_en" ? 160
          : section === "competences" && cle === "nom_en" ? 120
            : limites[cle] ?? 5000;
    if (texte.length > limite) return null;
    resultat[cle] = texte === "" && (cle.endsWith("_en") || ["email", "whatsapp", "cv_chemin", "description", "url_demo", "url_code", "debut", "fin", "image_og_chemin"].includes(cle))
      ? null
      : texte;
  }

  const statut = resultat.statut;
  if (statut !== undefined && !["brouillon", "publie", "archive"].includes(String(statut))) return null;
  if (section === "profil" && statut !== undefined && !["brouillon", "publie"].includes(String(statut))) return null;
  if (section === "profil" && resultat.statut_professionnel !== undefined && !["masque", "en_poste", "en_stage", "disponible", "freelance"].includes(String(resultat.statut_professionnel))) return null;
  if (section === "apparence" && resultat.theme_initial !== undefined && !["clair", "sombre"].includes(String(resultat.theme_initial))) return null;
  if (section === "experiences" && resultat.type !== undefined && !["experience", "formation"].includes(String(resultat.type))) return null;
  if (section === "projets") {
    if (typeof resultat.slug === "string" && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(resultat.slug)) return null;
    for (const cle of ["url_demo", "url_code"]) {
      if (typeof resultat[cle] === "string" && resultat[cle] && !/^https?:\/\//i.test(resultat[cle] as string)) return null;
    }
  }
  if (section === "liens_sociaux" && typeof resultat.url === "string" && !/^https?:\/\//i.test(resultat.url)) return null;
  if (section === "profil") {
    if (typeof resultat.email === "string" && resultat.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resultat.email)) return null;
    if (typeof resultat.whatsapp === "string" && resultat.whatsapp && !/^\+[1-9]\d{7,14}$/.test(resultat.whatsapp)) return null;
  }
  if (section === "experiences") {
    if (typeof resultat.debut === "string" && !/^\d{4}-\d{2}-\d{2}$/.test(resultat.debut)) return null;
    if (typeof resultat.fin === "string" && !/^\d{4}-\d{2}-\d{2}$/.test(resultat.fin)) return null;
    if (resultat.en_cours === true) resultat.fin = null;
  }
  return resultat;
}

type OptionsRest = { method?: string; headers?: Record<string, string>; body?: string };

async function appelRest(url: string, cle: string, path: string, init?: OptionsRest) {
  return fetch(`${url}/rest/v1/${path}`, {
    method: init?.method,
    body: init?.body,
    headers: { ...entetesServeur(cle, Boolean(init?.body)), ...(init?.headers ?? {}) },
    cache: "no-store",
  });
}

export async function GET(request: Request) {
  if (!(await sessionAdminValide())) return NextResponse.json({ error: "Connexion Admin requise." }, { status: 401 });
  const section = new URL(request.url).searchParams.get("section");
  if (!sectionValide(section)) return NextResponse.json({ error: "Section invalide." }, { status: 400 });
  const config = configurationSupabase();
  if (!config) return NextResponse.json({ error: "Service indisponible." }, { status: 503 });

  try {
    const tri = ["competences", "projets", "experiences", "liens_sociaux"].includes(section) ? "&order=ordre.asc" : "";
    const response = await appelRest(config.url, config.cleServeur, `${section}?select=*${tri}`);
    if (!response.ok) return NextResponse.json({ error: "Impossible de charger ce contenu." }, { status: 503 });
    return NextResponse.json({ lignes: await response.json() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Impossible de charger ce contenu." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!origineValide(request)) return NextResponse.json({ error: "Demande refusée." }, { status: 403 });
  if (!(await sessionAdminValide())) return NextResponse.json({ error: "Connexion Admin requise." }, { status: 401 });
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) return NextResponse.json({ error: "Le formulaire dépasse la taille autorisée." }, { status: 413 });
  const config = configurationSupabase();
  if (!config) return NextResponse.json({ error: "Service indisponible." }, { status: 503 });

  let body: { section?: unknown; id?: unknown; valeurs?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Données invalides." }, { status: 400 }); }
  if (!sectionValide(body.section)) return NextResponse.json({ error: "Section invalide." }, { status: 400 });
  const section = body.section;
  const valeurs = nettoyerValeurs(section, body.valeurs);
  if (!valeurs || Object.keys(valeurs).length === 0) return NextResponse.json({ error: "Vérifie les champs saisis." }, { status: 400 });

  if (section === "profil" && valeurs.statut === "publie") {
    const contactValide = Boolean(valeurs.email || valeurs.whatsapp);
    if (!valeurs.nom || !valeurs.titre || !valeurs.accroche || !contactValide || valeurs.photo_confirmee !== true) {
      return NextResponse.json({ error: "Avant publication, complète le nom, le titre, l’accroche, un contact valide et confirme la photo." }, { status: 400 });
    }
    if (typeof valeurs.cv_chemin === "string") {
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.pdf$/i.test(valeurs.cv_chemin)) {
        return NextResponse.json({ error: "Le chemin du CV est invalide." }, { status: 400 });
      }
      try {
        const cv = await fetch(
          `${config.url}/storage/v1/object/sign/${BUCKET_CV}/${encodeURIComponent(valeurs.cv_chemin)}`,
          {
            method: "POST",
            headers: entetesServeur(config.cleServeur, true),
            body: JSON.stringify({ expiresIn: 60 }),
            cache: "no-store",
          },
        );
        const signature = cv.ok ? await cv.json() as { signedURL?: string } : null;
        if (!signature?.signedURL) {
          return NextResponse.json({ error: "Le CV associé est introuvable dans le stockage privé." }, { status: 400 });
        }
      } catch {
        return NextResponse.json({ error: "Vérification du CV impossible." }, { status: 503 });
      }
    }
    try {
      const photo = await appelRest(config.url, config.cleServeur, "medias_portfolio?select=id&emplacement=eq.profil&statut=eq.publie&limit=1");
      if (!photo.ok || (await photo.json() as unknown[]).length === 0) {
        return NextResponse.json({ error: "Publie d’abord la photo de profil dans la médiathèque." }, { status: 400 });
      }
    } catch {
      return NextResponse.json({ error: "Vérification de la photo impossible." }, { status: 503 });
    }
  }

  if (section === "apparence" && valeurs.contenu_admin_actif === true) {
    try {
      const profil = await appelRest(config.url, config.cleServeur, "profil?select=singleton&statut=eq.publie&limit=1");
      if (!profil.ok || (await profil.json() as unknown[]).length === 0) {
        return NextResponse.json({ error: "Publie d’abord un profil complet avant d’activer les contenus de l’Admin." }, { status: 400 });
      }
      const projets = await appelRest(config.url, config.cleServeur, "projets?select=id&statut=eq.publie&limit=1");
      if (!projets.ok || (await projets.json() as unknown[]).length === 0) {
        return NextResponse.json({ error: "Publie au moins un projet vérifié avant d’activer les contenus de l’Admin." }, { status: 400 });
      }
    } catch {
      return NextResponse.json({ error: "Vérification du profil impossible." }, { status: 503 });
    }
  }

  const table = section;
  const singleton = ["profil", "apparence", "seo"].includes(section);
  const id = typeof body.id === "string" && /^[0-9a-f-]{36}$/i.test(body.id) ? body.id : null;
  if (!singleton && body.id !== undefined && !id) return NextResponse.json({ error: "Identifiant invalide." }, { status: 400 });
  if (singleton) valeurs.singleton = true;

  try {
    const path = singleton ? `${table}?on_conflict=singleton` : id ? `${table}?id=eq.${encodeURIComponent(id)}` : table;
    const method = singleton ? "POST" : id ? "PATCH" : "POST";
    const prefer = singleton ? "resolution=merge-duplicates,return=representation" : "return=representation";
    const response = await appelRest(config.url, config.cleServeur, path, {
      method,
      headers: { Prefer: prefer },
      body: JSON.stringify(valeurs),
    });
    if (!response.ok) return NextResponse.json({ error: "Enregistrement impossible. Vérifie les champs et les liens saisis." }, { status: 400 });
    return NextResponse.json({ lignes: await response.json() });
  } catch {
    return NextResponse.json({ error: "Enregistrement impossible." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  if (!origineValide(request)) return NextResponse.json({ error: "Demande refusée." }, { status: 403 });
  if (!(await sessionAdminValide())) return NextResponse.json({ error: "Connexion Admin requise." }, { status: 401 });
  const config = configurationSupabase();
  if (!config) return NextResponse.json({ error: "Service indisponible." }, { status: 503 });
  let body: { section?: unknown; id?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Données invalides." }, { status: 400 }); }
  if (!sectionValide(body.section) || !["competences", "projets", "experiences", "liens_sociaux"].includes(body.section) || typeof body.id !== "string" || !/^[0-9a-f-]{36}$/i.test(body.id)) {
    return NextResponse.json({ error: "Suppression impossible pour cet élément." }, { status: 400 });
  }
  try {
    const response = await appelRest(config.url, config.cleServeur, `${body.section}?id=eq.${encodeURIComponent(body.id)}`, { method: "DELETE", headers: { Prefer: "return=minimal" } });
    if (!response.ok) return NextResponse.json({ error: "Suppression impossible." }, { status: 400 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Suppression impossible." }, { status: 503 });
  }
}
