import { NextResponse } from "next/server";
import { BUCKET_CV, configurationSupabase, entetesServeur } from "@/lib/supabase/admin-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const config = configurationSupabase();
  if (!config) return NextResponse.json({ error: "CV indisponible." }, { status: 503 });

  try {
    const profil = await fetch(
      `${config.url}/rest/v1/profil?select=cv_chemin&singleton=eq.true&statut=eq.publie&limit=1`,
      { headers: entetesServeur(config.cleServeur), cache: "no-store" },
    );
    if (!profil.ok) return NextResponse.json({ error: "CV indisponible." }, { status: 503 });
    const lignes = await profil.json() as Array<{ cv_chemin: string | null }>;
    const chemin = lignes[0]?.cv_chemin;
    if (!chemin || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.pdf$/i.test(chemin)) {
      return NextResponse.json({ error: "Aucun CV public n’est disponible." }, { status: 404 });
    }

    const signature = await fetch(
      `${config.url}/storage/v1/object/sign/${BUCKET_CV}/${encodeURIComponent(chemin)}`,
      {
        method: "POST",
        headers: entetesServeur(config.cleServeur, true),
        body: JSON.stringify({ expiresIn: 60 }),
        cache: "no-store",
      },
    );
    if (!signature.ok) return NextResponse.json({ error: "Le CV public est indisponible." }, { status: 503 });
    const resultat = await signature.json() as { signedURL?: string };
    if (!resultat.signedURL) return NextResponse.json({ error: "Le CV public est indisponible." }, { status: 503 });

    const urlSignee = new URL(
      resultat.signedURL.startsWith("http") ? resultat.signedURL : `${config.url}/storage/v1${resultat.signedURL}`,
    );
    urlSignee.searchParams.set("download", "CV-Abdoulaye-Biaye.pdf");
    return NextResponse.redirect(urlSignee, { status: 302, headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Le CV public est indisponible." }, { status: 503 });
  }
}
