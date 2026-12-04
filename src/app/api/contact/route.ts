import { createHmac } from "node:crypto";
import { isIP } from "node:net";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000; const DELAI_MAXIMUM_SUPABASE_MS = 8000;

function reponseJson(status: number, body: Record<string, string>) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function obtenirIpFiable(request: Request): string | null {
  const enteteVercel = request.headers.get("x-forwarded-for")?.trim();

  // En local, tous les envois partagent une seule limite de développement.
  if (process.env.NODE_ENV !== "production" && !enteteVercel) {
    return "127.0.0.1";
  }

  // Le déploiement doit passer directement par Vercel, qui remplace cet en-tête.
  // Une liste d'adresses indique une autre chaîne de proxy et est refusée.
  if (!enteteVercel || enteteVercel.includes(",") || isIP(enteteVercel) === 0) {
    return null;
  }

  return enteteVercel;
}

function empreintesIp(ip: string, secrets: string[]): string[] {
  return [...new Set(secrets.map((secret) => createHmac("sha256", secret).update(ip).digest("hex")))];
}

export async function POST(request: Request) {
  const taille = Number(request.headers.get("content-length") ?? 0);
  if (taille > 24_000) return reponseJson(413, { error: "Message trop volumineux." });

  let corps: unknown;
  try {
    corps = await request.json();
  } catch {
    return reponseJson(400, { error: "Le formulaire est invalide." });
  }

  if (!corps || typeof corps !== "object") {
    return reponseJson(400, { error: "Le formulaire est invalide." });
  }

  const donnees = corps as Record<string, unknown>;
  // Les robots qui remplissent le champ piège reçoivent une réponse neutre, sans stockage.
  if (typeof donnees.site === "string" && donnees.site.trim()) {
    return new Response(null, { status: 202, headers: { "Cache-Control": "no-store" } });
  }

  const nom = typeof donnees.name === "string" ? donnees.name.trim() : "";
  const email = typeof donnees.email === "string" ? donnees.email.trim() : "";
  const message = typeof donnees.message === "string" ? donnees.message.trim() : "";

  if (
    nom.length < 1 ||
    nom.length > MAX_NAME_LENGTH ||
    email.length < 3 ||
    email.length > MAX_EMAIL_LENGTH ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    message.length < 10 ||
    message.length > MAX_MESSAGE_LENGTH
  ) {
    return reponseJson(400, { error: "Vérifiez les champs du formulaire." });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const cleServeur = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const secretHmacActuel = process.env.CONTACT_RATE_LIMIT_HMAC_SECRET;
  const secretHmacPrecedent = process.env.CONTACT_RATE_LIMIT_HMAC_PREVIOUS_SECRET;
  const secretsHmac = [secretHmacActuel, secretHmacPrecedent].filter(
    (secret): secret is string => Boolean(secret?.trim()),
  );

  if (!supabaseUrl || !cleServeur || !secretHmacActuel?.trim()) {
    return reponseJson(503, { error: "Le formulaire est momentanément indisponible." });
  }

  const ip = obtenirIpFiable(request);
  if (!ip) return reponseJson(503, { error: "Le formulaire est momentanément indisponible." });

  const headersSupabase: Record<string, string> = {
    apikey: cleServeur,
    "Content-Type": "application/json",
  };
  // Une nouvelle clé sb_secret_ ne doit pas être envoyée comme Bearer JWT.
  // L'ancienne clé service_role est un JWT et exige cet en-tête.
  if (!cleServeur.startsWith("sb_secret_")) {
    headersSupabase.Authorization = `Bearer ${cleServeur}`;
  }

  try {
    const limite = await fetch(`${supabaseUrl}/rest/v1/rpc/autoriser_envoi_contact`, {
      method: "POST",
      headers: headersSupabase,
      body: JSON.stringify({ p_empreintes: empreintesIp(ip, secretsHmac) }), signal: AbortSignal.timeout(DELAI_MAXIMUM_SUPABASE_MS),
      cache: "no-store",
    });

    if (!limite.ok) return reponseJson(503, { error: "Le formulaire est momentanément indisponible." });
    if ((await limite.json()) !== true) {
      return reponseJson(429, { error: "Trop de messages ont été envoyés depuis cette connexion." });
    }

    const enregistrement = await fetch(`${supabaseUrl}/rest/v1/contact_messages`, {
      method: "POST",
      headers: { ...headersSupabase, Prefer: "return=minimal" },
      body: JSON.stringify({ name: nom, email, message }), signal: AbortSignal.timeout(DELAI_MAXIMUM_SUPABASE_MS),
      cache: "no-store",
    });

    if (!enregistrement.ok) return reponseJson(503, { error: "Le formulaire est momentanément indisponible." });
    return new Response(null, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch {
    // Ne journalise ni le message, ni l'adresse e-mail, ni l'IP.
    return reponseJson(503, { error: "Le formulaire est momentanément indisponible." });
  }
}
