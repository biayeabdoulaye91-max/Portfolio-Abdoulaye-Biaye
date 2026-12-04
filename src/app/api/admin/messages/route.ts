import { NextResponse } from "next/server";
import { configurationSupabase, entetesServeur, sessionAdminValide } from "@/lib/supabase/admin-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TAILLE_PAGE = 50;

export async function GET(request: Request) {
  if (!(await sessionAdminValide())) {
    return NextResponse.json({ error: "Connexion Admin requise." }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }

  const config = configurationSupabase();
  if (!config) {
    return NextResponse.json({ error: "Service indisponible." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }

  const valeurOffset = new URL(request.url).searchParams.get("offset") ?? "0";
  const offset = Number(valeurOffset);
  if (!Number.isSafeInteger(offset) || offset < 0 || offset > 100_000) {
    return NextResponse.json({ error: "Page de messages invalide." }, { status: 400, headers: { "Cache-Control": "no-store" } });
  }

  try {
    const reponse = await fetch(
      `${config.url}/rest/v1/contact_messages?select=id,name,email,message,created_at&order=created_at.desc&limit=${TAILLE_PAGE}&offset=${offset}`,
      { headers: { ...entetesServeur(config.cleServeur), Prefer: "count=exact" }, cache: "no-store", signal: AbortSignal.timeout(8000) },
    );
    if (!reponse.ok) {
      return NextResponse.json({ error: "Impossible de charger les messages." }, { status: 503, headers: { "Cache-Control": "no-store" } });
    }

    const plage = reponse.headers.get("content-range");
    const morceauxPlage = plage?.split("/");
    const total = morceauxPlage?.length === 2 ? Number(morceauxPlage[1]) : NaN;
    return NextResponse.json(
      { messages: await reponse.json(), total: Number.isFinite(total) ? total : null },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json({ error: "Impossible de charger les messages." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
