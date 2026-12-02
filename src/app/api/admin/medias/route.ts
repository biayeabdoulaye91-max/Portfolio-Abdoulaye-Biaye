import { NextResponse } from "next/server";
import {
  BUCKET_BROUILLONS,
  BUCKET_PUBLIC,
  emplacementMediaValide,
  TAILLE_IMAGE_MAX,
  configurationSupabase,
  entetesServeur,
  sessionAdminValide,
  supprimerObjet,
} from "@/lib/supabase/admin-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;

function origineValide(request: Request) {
  const origin = request.headers.get("origin");
  return !origin || new URL(origin).host === request.headers.get("host");
}

function bonFormat(type: string, octets: Uint8Array) {
  if (type === "image/jpeg") return octets[0] === 0xff && octets[1] === 0xd8 && octets[2] === 0xff;
  if (type === "image/png") return octets.slice(0, 8).join(",") === "137,80,78,71,13,10,26,10";
  if (type === "image/webp") {
    return String.fromCharCode(...octets.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...octets.slice(8, 12)) === "WEBP";
  }
  return false;
}

async function urlSignee(
  url: string,
  cle: string,
  bucket: string,
  path: string,
) {
  const reponse = await fetch(`${url}/storage/v1/object/sign/${bucket}/${path.split("/").map(encodeURIComponent).join("/")}`, {
    method: "POST",
    headers: { ...entetesServeur(cle, true) },
    body: JSON.stringify({ expiresIn: 900 }),
    cache: "no-store",
  });
  if (!reponse.ok) return null;
  const resultat = (await reponse.json()) as { signedURL?: string };
  if (!resultat.signedURL) return null;
  return resultat.signedURL.startsWith("http")
    ? resultat.signedURL
    : `${url}/storage/v1${resultat.signedURL}`;
}

export async function GET() {
  if (!(await sessionAdminValide())) {
    return NextResponse.json({ error: "Connexion Admin requise." }, { status: 401 });
  }
  const config = configurationSupabase();
  if (!config) return NextResponse.json({ error: "Service indisponible." }, { status: 503 });

  try {
    const reponse = await fetch(
      `${config.url}/rest/v1/medias_portfolio?select=id,emplacement,nom_fichier,texte_alternatif,type_mime,chemin_brouillon,chemin_public,statut,cree_le&order=cree_le.desc`,
      { headers: entetesServeur(config.cleServeur), cache: "no-store" },
    );
    if (!reponse.ok) return NextResponse.json({ error: "Impossible de charger les photos." }, { status: 503 });

    const medias = (await reponse.json()) as Array<Record<string, unknown>>;
    const mediasAvecApercu = await Promise.all(medias.map(async (media) => {
      const estPublie = media.statut === "publie";
      const chemin = estPublie ? media.chemin_public : media.chemin_brouillon;
      const apercu = typeof chemin === "string"
        ? estPublie
          ? `${config.url}/storage/v1/object/public/${BUCKET_PUBLIC}/${chemin.split("/").map(encodeURIComponent).join("/")}`
          : await urlSignee(config.url, config.cleServeur, BUCKET_BROUILLONS, chemin)
        : null;
      return { ...media, apercu };
    }));
    return NextResponse.json({ medias: mediasAvecApercu }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Impossible de charger les photos." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!origineValide(request)) return NextResponse.json({ error: "Demande refusée." }, { status: 403 });
  if (!(await sessionAdminValide())) return NextResponse.json({ error: "Connexion Admin requise." }, { status: 401 });

  const taille = Number(request.headers.get("content-length") ?? 0);
  if (taille > TAILLE_IMAGE_MAX + 20_000) return NextResponse.json({ error: "L’image dépasse 300 Ko." }, { status: 413 });

  const config = configurationSupabase();
  if (!config) return NextResponse.json({ error: "Service indisponible." }, { status: 503 });

  let formulaire: FormData;
  try {
    formulaire = await request.formData();
  } catch {
    return NextResponse.json({ error: "Le fichier envoyé est invalide." }, { status: 400 });
  }

  const fichier = formulaire.get("fichier");
  const emplacement = formulaire.get("emplacement");
  const alt = formulaire.get("texte_alternatif");
  if (
    !(fichier instanceof File) ||
    typeof emplacement !== "string" || !emplacementMediaValide(emplacement) ||
    typeof alt !== "string" || alt.trim().length < 3 || alt.trim().length > 250
  ) {
    return NextResponse.json({ error: "Choisis une image, un emplacement et une description alternative." }, { status: 400 });
  }

  const extension = TYPES[fichier.type as keyof typeof TYPES];
  if (!extension) return NextResponse.json({ error: "Formats acceptés : JPG, PNG et WebP." }, { status: 415 });
  if (fichier.size < 1 || fichier.size > TAILLE_IMAGE_MAX) {
    return NextResponse.json({ error: "L’image doit peser 300 Ko maximum." }, { status: 413 });
  }

  const octets = new Uint8Array(await fichier.arrayBuffer());
  if (!bonFormat(fichier.type, octets)) {
    return NextResponse.json({ error: "Le contenu du fichier ne correspond pas au format annoncé." }, { status: 415 });
  }

  const chemin = `${crypto.randomUUID()}.${extension}`;
  const headers = { ...entetesServeur(config.cleServeur), "Content-Type": fichier.type, "x-upsert": "false" };
  try {
    const televersement = await fetch(`${config.url}/storage/v1/object/${BUCKET_BROUILLONS}/${chemin}`, {
      method: "POST",
      headers,
      body: octets,
      cache: "no-store",
    });
    if (!televersement.ok) return NextResponse.json({ error: "Le stockage des images est indisponible." }, { status: 503 });

    const enregistrement = await fetch(`${config.url}/rest/v1/medias_portfolio`, {
      method: "POST",
      headers: { ...entetesServeur(config.cleServeur, true), Prefer: "return=minimal" },
      body: JSON.stringify({
        emplacement,
        nom_fichier: fichier.name.slice(0, 255),
        texte_alternatif: alt.trim(),
        type_mime: fichier.type,
        chemin_brouillon: chemin,
      }),
      cache: "no-store",
    });
    if (!enregistrement.ok) {
      await supprimerObjet(config, BUCKET_BROUILLONS, chemin);
      return NextResponse.json({ error: "La photo n’a pas pu être ajoutée à la médiathèque." }, { status: 503 });
    }

    return NextResponse.json({ ok: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch {
    await supprimerObjet(config, BUCKET_BROUILLONS, chemin).catch(() => undefined);
    return NextResponse.json({ error: "Le stockage des images est indisponible." }, { status: 503 });
  }
}
