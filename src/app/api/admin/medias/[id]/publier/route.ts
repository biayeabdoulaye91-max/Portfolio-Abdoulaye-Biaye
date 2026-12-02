import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  BUCKET_BROUILLONS,
  BUCKET_PUBLIC,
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

export async function POST(request: Request, { params }: { params: { id: string } }) {
  if (!origineValide(request)) return NextResponse.json({ error: "Demande refusée." }, { status: 403 });
  if (!(await sessionAdminValide())) return NextResponse.json({ error: "Connexion Admin requise." }, { status: 401 });
  if (!/^[0-9a-f-]{36}$/i.test(params.id)) return NextResponse.json({ error: "Photo introuvable." }, { status: 404 });

  const config = configurationSupabase();
  if (!config) return NextResponse.json({ error: "Service indisponible." }, { status: 503 });

  try {
    const lignes = await fetch(
      `${config.url}/rest/v1/medias_portfolio?id=eq.${params.id}&select=chemin_brouillon,type_mime,statut`,
      { headers: entetesServeur(config.cleServeur), cache: "no-store" },
    );
    if (!lignes.ok) return NextResponse.json({ error: "Publication indisponible." }, { status: 503 });
    const medias = (await lignes.json()) as Array<{ chemin_brouillon: string; type_mime: string; statut: string }>;
    const media = medias[0];
    if (!media || media.statut !== "brouillon") return NextResponse.json({ error: "Cette photo n’est plus en brouillon." }, { status: 409 });

    const contenu = await fetch(
      `${config.url}/storage/v1/object/${BUCKET_BROUILLONS}/${media.chemin_brouillon.split("/").map(encodeURIComponent).join("/")}`,
      { headers: entetesServeur(config.cleServeur), cache: "no-store" },
    );
    if (!contenu.ok) return NextResponse.json({ error: "La photo source est introuvable." }, { status: 503 });

    const nouveauChemin = media.chemin_brouillon;
    const copie = await fetch(`${config.url}/storage/v1/object/${BUCKET_PUBLIC}/${nouveauChemin}`, {
      method: "POST",
      headers: { ...entetesServeur(config.cleServeur), "Content-Type": media.type_mime, "x-upsert": "false" },
      body: await contenu.arrayBuffer(),
      cache: "no-store",
    });
    if (!copie.ok) return NextResponse.json({ error: "La publication de la photo a échoué." }, { status: 503 });

    const publication = await fetch(`${config.url}/rest/v1/rpc/publier_media_portfolio`, {
      method: "POST",
      headers: entetesServeur(config.cleServeur, true),
      body: JSON.stringify({ p_id: params.id, p_chemin_public: nouveauChemin }),
      cache: "no-store",
    });
    if (!publication.ok) {
      await supprimerObjet(config, BUCKET_PUBLIC, nouveauChemin).catch(() => undefined);
      return NextResponse.json({ error: "La publication n’a pas pu être confirmée." }, { status: 503 });
    }

    const ancienChemin = await publication.json() as string | null;
    let ancienFichierRetire = true;
    if (ancienChemin) {
      const retrait = await supprimerObjet(config, BUCKET_PUBLIC, ancienChemin);
      ancienFichierRetire = retrait.ok;
    }

    revalidatePath("/");
    return NextResponse.json({ ok: true, ancienFichierRetire }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Publication indisponible." }, { status: 503 });
  }
}
