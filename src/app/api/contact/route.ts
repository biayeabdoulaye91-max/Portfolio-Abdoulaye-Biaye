import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const LIMITE_PAR_FENETRE = 5;
const DUREE_FENETRE_MS = 15 * 60 * 1000;
const TAILLE_MAX_CORPS = 8 * 1024;

function reponseErreur(status: number, message: string) {
  return NextResponse.json({ error: message }, { status });
}

function estObjetJson(valeur: unknown): valeur is Record<string, unknown> {
  return typeof valeur === "object" && valeur !== null && !Array.isArray(valeur);
}

export async function POST(request: Request) {
  const typeContenu = request.headers.get("content-type") ?? "";
  if (!typeContenu.toLowerCase().includes("application/json")) {
    return reponseErreur(415, "Format de requête non pris en charge.");
  }

  const tailleCorps = Number(request.headers.get("content-length") ?? 0);
  if (tailleCorps > TAILLE_MAX_CORPS) {
    return reponseErreur(413, "Requête trop volumineuse.");
  }

  let corps: string;
  try {
    const lecteur = request.body?.getReader();
    if (!lecteur) {
      return reponseErreur(400, "Requête invalide.");
    }

    const morceaux: Uint8Array[] = [];
    let tailleTotale = 0;
    while (true) {
      const { done, value } = await lecteur.read();
      if (done) break;
      tailleTotale += value.byteLength;
      if (tailleTotale > TAILLE_MAX_CORPS) {
        await lecteur.cancel();
        return reponseErreur(413, "Requête trop volumineuse.");
      }
      morceaux.push(value);
    }

    const corpsBytes = new Uint8Array(tailleTotale);
    let position = 0;
    for (const morceau of morceaux) {
      corpsBytes.set(morceau, position);
      position += morceau.byteLength;
    }
    corps = new TextDecoder().decode(corpsBytes);
  } catch {
    return reponseErreur(400, "Requête invalide.");
  }

  let donnees: unknown;
  try {
    donnees = JSON.parse(corps);
  } catch {
    return reponseErreur(400, "Requête invalide.");
  }

  if (!estObjetJson(donnees)) {
    return reponseErreur(400, "Requête invalide.");
  }

  // Les robots qui remplissent le champ piège reçoivent un succès sans écrire en base.
  if (typeof donnees.siteWeb === "string" && donnees.siteWeb.trim()) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }

  const nom = typeof donnees.nom === "string" ? donnees.nom.trim() : "";
  const email = typeof donnees.email === "string" ? donnees.email.trim() : "";
  const message = typeof donnees.message === "string" ? donnees.message.trim() : "";

  if (
    nom.length < 1 ||
    nom.length > 100 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return reponseErreur(400, "Vérifiez les informations saisies.");
  }

  const origine = request.headers.get("origin");
  if (origine) {
    try {
      if (new URL(origine).host !== request.headers.get("host")) {
        return reponseErreur(403, "Origine non autorisée.");
      }
    } catch {
      return reponseErreur(403, "Origine non autorisée.");
    }
  }

  const urlSupabase = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const cleSecrete = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!urlSupabase || !cleSecrete) {
    return reponseErreur(503, "Service temporairement indisponible.");
  }

  const adresseIp =
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim();

  if (!adresseIp) {
    return reponseErreur(503, "Service temporairement indisponible.");
  }

  const empreinteIp = createHmac("sha256", cleSecrete).update(adresseIp).digest("hex");
  const debutFenetre = new Date(
    Math.floor(Date.now() / DUREE_FENETRE_MS) * DUREE_FENETRE_MS,
  ).toISOString();

  // Les clés secrètes sb_secret_* sont des clés API, pas des JWT :
  // elles doivent être envoyées dans apikey, sans en-tête Authorization Bearer.
  const entetesSupabase = {
    apikey: cleSecrete,
    "Content-Type": "application/json",
  };

  try {
    const limite = await fetch(`${urlSupabase}/rest/v1/rpc/limiter_envoi_contact`, {
      method: "POST",
      headers: entetesSupabase,
      body: JSON.stringify({
        p_empreinte_ip: empreinteIp,
        p_debut_fenetre: debutFenetre,
        p_limite: LIMITE_PAR_FENETRE,
      }),
      cache: "no-store",
    });

    if (!limite.ok) {
      return reponseErreur(503, "Service temporairement indisponible.");
    }

    if ((await limite.json()) !== true) {
      return reponseErreur(429, "Trop de tentatives. Réessayez dans quelques minutes.");
    }

    const insertion = await fetch(`${urlSupabase}/rest/v1/contact_messages`, {
      method: "POST",
      headers: { ...entetesSupabase, Prefer: "return=minimal" },
      body: JSON.stringify({ name: nom, email, message }),
      cache: "no-store",
    });

    if (!insertion.ok) {
      return reponseErreur(502, "Impossible d’enregistrer le message.");
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return reponseErreur(503, "Service temporairement indisponible.");
  }
}
