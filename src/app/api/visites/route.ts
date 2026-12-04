import { NextResponse } from "next/server";
import {
  configurationSupabase,
  entetesServeur,
  sessionAdminValide,
} from "@/lib/supabase/admin-api";

export const dynamic = "force-dynamic";

function origineValide(request: Request) {
  const origine = request.headers.get("origin");
  return !origine || new URL(origine).host === request.headers.get("host");
}

export async function POST(request: Request) {
  if (!origineValide(request)) {
    return NextResponse.json({ error: "Requête refusée." }, { status: 403 });
  }

  const corps = (await request.json().catch(() => null)) as {
    sessionId?: unknown;
    chemin?: unknown;
  } | null;
  if (
    !corps ||
    typeof corps.sessionId !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(corps.sessionId) ||
    typeof corps.chemin !== "string" ||
    !corps.chemin.startsWith("/") ||
    corps.chemin.startsWith("//") ||
    corps.chemin.length > 200 ||
    corps.chemin.includes("?")
  ) {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 });
  }

  const config = configurationSupabase();
  if (!config) return NextResponse.json({ error: "Service indisponible." }, { status: 503 });

  try {
    const reponse = await fetch(`${config.url}/rest/v1/visites_site?on_conflict=session_id,chemin,jour`, {
      method: "POST",
      headers: {
        ...entetesServeur(config.cleServeur, true),
        Prefer: "resolution=ignore-duplicates,return=minimal",
      },
      body: JSON.stringify({ session_id: corps.sessionId, chemin: corps.chemin }),
      cache: "no-store",
    });
    if (!reponse.ok) return NextResponse.json({ error: "Enregistrement impossible." }, { status: 503 });
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "Service indisponible." }, { status: 503 });
  }
}

export async function GET() {
  if (!(await sessionAdminValide())) {
    return NextResponse.json({ error: "Connexion Admin requise." }, { status: 401 });
  }
  const config = configurationSupabase();
  if (!config) return NextResponse.json({ error: "Service indisponible." }, { status: 503 });

  const depuis = new Date();
  depuis.setUTCDate(depuis.getUTCDate() - 29);
  depuis.setUTCHours(0, 0, 0, 0);

  try {
    const reponse = await fetch(
      `${config.url}/rest/v1/visites_site?select=session_id,chemin,cree_le&cree_le=gte.${encodeURIComponent(depuis.toISOString())}&order=cree_le.desc&limit=10000`,
      { headers: entetesServeur(config.cleServeur), cache: "no-store" },
    );
    if (!reponse.ok) return NextResponse.json({ error: "Impossible de charger les visites." }, { status: 503 });

    const lignes = (await reponse.json()) as Array<{
      session_id: string;
      chemin: string;
      cree_le: string;
    }>;
    const jourActuel = new Date().toISOString().slice(0, 10);
    const sessions = new Set(lignes.map((ligne) => ligne.session_id));
    const sessionsAujourdhui = new Set(
      lignes.filter((ligne) => ligne.cree_le.slice(0, 10) === jourActuel).map((ligne) => ligne.session_id),
    );
    const parJour = new Map<string, { pages: number; sessions: Set<string> }>();
    const parPage = new Map<string, number>();

    for (const ligne of lignes) {
      const jour = ligne.cree_le.slice(0, 10);
      const entree = parJour.get(jour) ?? { pages: 0, sessions: new Set<string>() };
      entree.pages += 1;
      entree.sessions.add(ligne.session_id);
      parJour.set(jour, entree);
      parPage.set(ligne.chemin, (parPage.get(ligne.chemin) ?? 0) + 1);
    }

    const jours = Array.from({ length: 30 }, (_, index) => {
      const date = new Date(depuis);
      date.setUTCDate(depuis.getUTCDate() + index);
      const cle = date.toISOString().slice(0, 10);
      const entree = parJour.get(cle);
      return { date: cle, pages: entree?.pages ?? 0, sessions: entree?.sessions.size ?? 0 };
    });

    return NextResponse.json({
      pages30Jours: lignes.length,
      sessions30Jours: sessions.size,
      pagesAujourdhui: parJour.get(jourActuel)?.pages ?? 0,
      sessionsAujourdhui: sessionsAujourdhui.size,
      jours,
      pagesPopulaires: Array.from(parPage, ([chemin, pages]) => ({ chemin, pages }))
        .sort((a, b) => b.pages - a.pages)
        .slice(0, 5),
    });
  } catch {
    return NextResponse.json({ error: "Impossible de charger les visites." }, { status: 503 });
  }
}
