import { NextResponse } from "next/server";
import {
  BUCKET_CV,
  configurationSupabase,
  entetesServeur,
  sessionAdminValide,
  supprimerObjet,
} from "@/lib/supabase/admin-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TAILLE_MAX = 6_000_000;
const CHEMIN_CV_VALIDE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.pdf$/i;

function pdfStructureValide(octets: Uint8Array) {
  const contenu = Buffer.from(octets).toString("latin1");
  if (!/^%PDF-(?:1\.[0-7]|2\.0)(?:\r\n|\r|\n)/.test(contenu)) return false;

  const fin = contenu.lastIndexOf("%%EOF");
  if (fin < 0 || contenu.slice(fin + 5).trim() !== "") return false;

  const debutStartxref = contenu.lastIndexOf("startxref", fin);
  if (debutStartxref < 0) return false;
  const valeurOffset = contenu.slice(debutStartxref + "startxref".length, fin).trim();
  if (!/^\d+$/.test(valeurOffset)) return false;

  const offset = Number(valeurOffset);
  if (!Number.isSafeInteger(offset) || offset < 0 || offset >= octets.byteLength) return false;

  const reference = contenu.slice(offset, offset + 2048);
  if (/^xref(?:\s|$)/.test(reference)) return true;

  const premierFlux = reference.indexOf("stream");
  const dictionnaire = premierFlux < 0 ? reference : reference.slice(0, premierFlux);
  return /^\d+\s+\d+\s+obj\b/.test(reference) && /\/Type\s*\/XRef\b/.test(dictionnaire);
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

async function preparerTeleversement(
  config: NonNullable<ReturnType<typeof configurationSupabase>>,
) {
  const chemin = `${crypto.randomUUID()}.pdf`;
  try {
    const reponse = await fetch(
      `${config.url}/storage/v1/object/upload/sign/${BUCKET_CV}/${chemin}`,
      {
        method: "POST",
        headers: entetesServeur(config.cleServeur, true),
        body: JSON.stringify({ upsert: false }),
        cache: "no-store",
      },
    );
    if (!reponse.ok) {
      return NextResponse.json({ error: "Le stockage du CV est indisponible." }, { status: 503 });
    }

    const resultat = await reponse.json() as { token?: string };
    if (!resultat.token) {
      return NextResponse.json({ error: "Impossible de préparer le téléversement du CV." }, { status: 503 });
    }

    const url = new URL(
      `/storage/v1/object/upload/sign/${BUCKET_CV}/${chemin}`,
      config.url,
    );
    url.searchParams.set("token", resultat.token);
    return NextResponse.json(
      { chemin, url: url.toString() },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json({ error: "Le stockage du CV est indisponible." }, { status: 503 });
  }
}

async function rejeterFichier(
  config: NonNullable<ReturnType<typeof configurationSupabase>>,
  chemin: string,
  message: string,
  status: number,
) {
  try {
    const suppression = await supprimerObjet(config, BUCKET_CV, chemin);
    if (!suppression.ok) {
      return NextResponse.json(
        { error: "Le fichier est invalide et son nettoyage a échoué. Contacte l’administrateur." },
        { status: 503 },
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Le fichier est invalide et son nettoyage a échoué. Contacte l’administrateur." },
      { status: 503 },
    );
  }
  return NextResponse.json({ error: message }, { status });
}

async function validerTeleversement(
  config: NonNullable<ReturnType<typeof configurationSupabase>>,
  chemin: string,
) {
  let fichier: Response;
  try {
    fichier = await fetch(
      `${config.url}/storage/v1/object/authenticated/${BUCKET_CV}/${chemin}`,
      {
        headers: entetesServeur(config.cleServeur),
        cache: "no-store",
      },
    );
  } catch {
    return NextResponse.json({ error: "Vérification du CV impossible." }, { status: 503 });
  }
  if (!fichier.ok) {
    return NextResponse.json({ error: "Le fichier téléversé est introuvable dans le stockage privé." }, { status: 400 });
  }

  const tailleAnnoncee = Number(fichier.headers.get("content-length") ?? 0);
  if (tailleAnnoncee > TAILLE_MAX) {
    return rejeterFichier(config, chemin, "Le CV doit peser 6 Mo maximum.", 413);
  }

  let octets: Uint8Array;
  try {
    octets = new Uint8Array(await fichier.arrayBuffer());
  } catch {
    return NextResponse.json({ error: "Lecture du CV impossible." }, { status: 503 });
  }
  if (octets.byteLength < 8 || octets.byteLength > TAILLE_MAX) {
    return rejeterFichier(config, chemin, "Le CV doit peser 6 Mo maximum.", 413);
  }
  if (!pdfStructureValide(octets)) {
    return rejeterFichier(config, chemin, "Le contenu du fichier n’est pas un PDF valide.", 415);
  }

  return NextResponse.json(
    { chemin },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  if (!origineValide(request)) return NextResponse.json({ error: "Demande refusée." }, { status: 403 });
  if (!(await sessionAdminValide())) return NextResponse.json({ error: "Connexion Admin requise." }, { status: 401 });
  if (Number(request.headers.get("content-length") ?? 0) > 10_000) {
    return NextResponse.json({ error: "La demande dépasse la taille autorisée." }, { status: 413 });
  }

  const config = configurationSupabase();
  if (!config) return NextResponse.json({ error: "Service indisponible." }, { status: 503 });

  let donnees: { action?: unknown; chemin?: unknown };
  try {
    donnees = await request.json();
  } catch {
    return NextResponse.json({ error: "Demande invalide." }, { status: 400 });
  }

  if (donnees.action === "preparer") return preparerTeleversement(config);
  if (donnees.action !== "valider" || typeof donnees.chemin !== "string" || !CHEMIN_CV_VALIDE.test(donnees.chemin)) {
    return NextResponse.json({ error: "Demande invalide." }, { status: 400 });
  }
  return validerTeleversement(config, donnees.chemin);
}
