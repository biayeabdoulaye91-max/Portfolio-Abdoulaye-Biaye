import "server-only";

export type ProfilPublie = {
  nom: string;
  nom_en?: string | null;
  titre: string;
  titre_en?: string | null;
  accroche: string;
  accroche_en?: string | null;
  presentation: string | null;
  presentation_en?: string | null;
  email: string | null;
  whatsapp: string | null;
  cv_chemin: string | null;
  statut_professionnel?: "masque" | "en_poste" | "en_stage" | "disponible" | "freelance" | null;
};

export type CompetencePubliee = {
  id: string;
  nom: string;
  nom_en?: string | null;
  categorie: string;
  categorie_en?: string | null;
  niveau: number | null;
  ordre: number;
};

export type ProjetPublie = {
  id: string;
  slug: string;
  titre: string;
  titre_en?: string | null;
  description_courte: string;
  description_courte_en?: string | null;
  description?: string | null;
  description_en?: string | null;
  technologies: string[];
  technologies_en?: string[] | null;
  url_demo: string | null;
  url_code: string | null;
};

export type ExperiencePubliee = {
  id: string;
  type: "experience" | "formation";
  poste: string;
  poste_en?: string | null;
  organisation: string;
  organisation_en?: string | null;
  description: string | null;
  description_en?: string | null;
  debut: string | null;
  fin: string | null;
  en_cours: boolean;
  ordre: number;
};

export type LienSocialPublie = {
  id: string;
  plateforme: string;
  plateforme_en?: string | null;
  libelle: string;
  libelle_en?: string | null;
  url: string;
};

export type SeoPublie = {
  titre: string | null;
  titre_en?: string | null;
  description: string | null;
  description_en?: string | null;
  image_og_chemin: string | null;
};

export type CertificationPubliee = {
  id: string;
  titre: string;
  titre_en?: string | null;
  organisme: string;
  organisme_en?: string | null;
  description: string | null;
  description_en?: string | null;
  date_obtention: string;
  url_verification: string | null;
  ordre: number;
};

export type ContenusPublics = {
  contenuAdminActif: boolean;
  certifications: CertificationPubliee[];
  profil: ProfilPublie | null;
  competences: CompetencePubliee[];
  projets: ProjetPublie[];
  experiences: ExperiencePubliee[];
  liensSociaux: LienSocialPublie[];
  seo: SeoPublie | null;
};

const VIDE: ContenusPublics = {
  contenuAdminActif: false,
  certifications: [],
  profil: null,
  competences: [],
  projets: [],
  experiences: [],
  liensSociaux: [],
  seo: null,
};

function texteAnglais(anglais: string | null | undefined, francais: string): string;
function texteAnglais(anglais: string | null | undefined, francais: string | null): string | null;
function texteAnglais(anglais: string | null | undefined, francais: string | null) {
  return anglais?.trim() ? anglais : francais;
}

export function appliquerTraductionsAnglaises(contenus: ContenusPublics): ContenusPublics {
  return {
    ...contenus,
    profil: contenus.profil
      ? {
          ...contenus.profil,
          nom: texteAnglais(contenus.profil.nom_en, contenus.profil.nom),
          titre: texteAnglais(contenus.profil.titre_en, contenus.profil.titre),
          accroche: texteAnglais(contenus.profil.accroche_en, contenus.profil.accroche),
          presentation: texteAnglais(contenus.profil.presentation_en, contenus.profil.presentation),
        }
      : null,
    competences: contenus.competences.map((competence) => ({
      ...competence,
      nom: texteAnglais(competence.nom_en, competence.nom),
      categorie: texteAnglais(competence.categorie_en, competence.categorie),
    })),
    projets: contenus.projets.map((projet) => ({
      ...projet,
      titre: texteAnglais(projet.titre_en, projet.titre),
      description_courte: texteAnglais(projet.description_courte_en, projet.description_courte),
      description: texteAnglais(projet.description_en, projet.description ?? null),
      technologies: projet.technologies_en?.length ? projet.technologies_en : projet.technologies,
    })),
    experiences: contenus.experiences.map((experience) => ({
      ...experience,
      poste: texteAnglais(experience.poste_en, experience.poste),
      organisation: texteAnglais(experience.organisation_en, experience.organisation),
      description: texteAnglais(experience.description_en, experience.description),
    })),
    liensSociaux: contenus.liensSociaux.map((lien) => ({
      ...lien,
      plateforme: texteAnglais(lien.plateforme_en, lien.plateforme),
      libelle: texteAnglais(lien.libelle_en, lien.libelle),
    })),
    certifications: contenus.certifications.map((certification) => ({
      ...certification,
      titre: texteAnglais(certification.titre_en, certification.titre),
      organisme: texteAnglais(certification.organisme_en, certification.organisme),
      description: texteAnglais(certification.description_en, certification.description),
    })),
    seo: contenus.seo
      ? {
          ...contenus.seo,
          titre: texteAnglais(contenus.seo.titre_en, contenus.seo.titre),
          description: texteAnglais(contenus.seo.description_en, contenus.seo.description),
        }
      : null,
  };
}

export async function chargerContenusPublies(): Promise<ContenusPublics> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const cle = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || typeof cle !== "string" || cle.length === 0) return VIDE;
  const apikey: string = cle;

  async function lire<T>(table: string, colonnes: string, options = "", colonnesSecours?: string) {
    try {
      const response = await fetch(`${url}/rest/v1/${table}?select=${colonnes}${options}`, {
        headers: { apikey },
        next: { revalidate: 60 },
      });
      if (!response.ok && colonnesSecours) {
        const secours = await fetch(`${url}/rest/v1/${table}?select=${colonnesSecours}${options}`, {
          headers: { apikey },
          next: { revalidate: 60 },
        });
        if (!secours.ok) return [] as T[];
        return await secours.json() as T[];
      }
      if (!response.ok) return [] as T[];
      return await response.json() as T[];
    } catch {
      return [] as T[];
    }
  }

  const [apparences, profils, competences, projets, experiences, liensSociaux, seo, certifications] = await Promise.all([
    lire<{ contenu_admin_actif?: boolean }>("apparence", "contenu_admin_actif", "&limit=1"),
    lire<ProfilPublie>("profil", "nom,nom_en,titre,titre_en,accroche,accroche_en,presentation,presentation_en,email,whatsapp,cv_chemin,statut_professionnel", "&statut=eq.publie&limit=1", "nom,titre,accroche,presentation,email,whatsapp,cv_chemin"),
    lire<CompetencePubliee>("competences", "id,nom,nom_en,categorie,categorie_en,niveau,ordre", "&statut=eq.publie&order=ordre.asc", "id,nom,categorie,niveau,ordre"),
    lire<ProjetPublie>("projets", "id,slug,titre,titre_en,description_courte,description_courte_en,description,description_en,technologies,technologies_en,url_demo,url_code", "&statut=eq.publie&order=ordre.asc", "id,slug,titre,description_courte,description,technologies,url_demo,url_code"),
    lire<ExperiencePubliee>("experiences", "id,type,poste,poste_en,organisation,organisation_en,description,description_en,debut,fin,en_cours,ordre", "&statut=eq.publie&order=ordre.asc", "id,type,poste,organisation,description,debut,fin,en_cours,ordre"),
    lire<LienSocialPublie>("liens_sociaux", "id,plateforme,plateforme_en,libelle,libelle_en,url", "&statut=eq.publie&order=ordre.asc", "id,plateforme,libelle,url"),
    lire<SeoPublie>("seo", "titre,titre_en,description,description_en,image_og_chemin", "&limit=1", "titre,description,image_og_chemin"),
    lire<CertificationPubliee>("certifications_portfolio", "id,titre,titre_en,organisme,organisme_en,description,description_en,date_obtention,url_verification,ordre", "&order=ordre.asc,date_obtention.desc"),
  ]);

  return {
    contenuAdminActif: apparences[0]?.contenu_admin_actif === true,
    certifications,
    profil: profils[0] ?? null,
    competences,
    projets,
    experiences,
    liensSociaux,
    seo: seo[0] ?? null,
  };
}
