import { NextResponse } from "next/server";
import {
  BUCKET_BROUILLONS,
  configurationSupabase,
  entetesServeur,
  sessionAdminValide,
  supprimerObjet,
} from "@/lib/supabase/admin-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function origineValide(request: Request) {
  const origin = request.headers.get("origin");
  return !origin || new URL(origin).host === request.headers.get("host");
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  if (!origineValide(request)) return NextResponse.json({ error: "Demande refusée." }, { status: 403 });
  if (!(await sessionAdminValide())) return NextResponse.json({ error: "Connexion Admin requise." }, { status: 401 });
  if (!/^[0-9a-f-]{36}$/i.test(params.id)) return NextResponse.json({ error: "Photo introuvable." }, { status: 404 });

  const config = configurationSupabase();
  if (!config) return NextResponse.json({ error: "Service indisponible." }, { status: 503 });

  try {
    const lignes = await fetch(
      `${config.url}/rest/v1/medias_portfolio?id=eq.${params.id}&select=chemin_brouillon,statut`,
      { headers: entetesServeur(config.cleServeur), cache: "no-store" },
    );
    if (!lignes.ok) return NextResponse.json({ error: "Suppression indisponible." }, { status: 503 });
    const medias = (await lignes.json()) as Array<{ chemin_brouillon: string; statut: string }>;
    const media = medias[0];
    if (!media || media.statut !== "brouillon") {
      return NextResponse.json({ error: "Seules les photos en brouillon peuvent être supprimées ici." }, { status: 409 });
    }

    const fichier = await supprimerObjet(config, BUCKET_BROUILLONS, media.chemin_brouillon);
    if (!fichier.ok) return NextResponse.json({ error: "La photo n’a pas pu être supprimée du stockage." }, { status: 503 });

    const suppression = await fetch(`${config.url}/rest/v1/medias_portfolio?id=eq.${params.id}&statut=eq.brouillon`, {
      method: "DELETE",
      headers: { ...entetesServeur(config.cleServeur), Prefer: "return=minimal" },
      cache: "no-store",
    });
    if (!suppression.ok) return NextResponse.json({ error: "La fiche de la photo n’a pas pu être supprimée." }, { status: 503 });
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Suppression indisponible." }, { status: 503 });
  }
}
