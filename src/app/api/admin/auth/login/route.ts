import { NextResponse } from "next/server";
import { COOKIE_ACCESS, COOKIE_REFRESH, configurationSupabase } from "@/lib/supabase/admin-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function origineValide(request: Request) {
  const origin = request.headers.get("origin");
  return !origin || new URL(origin).host === request.headers.get("host");
}

export async function POST(request: Request) {
  if (!origineValide(request)) {
    return NextResponse.json({ error: "Demande refusée." }, { status: 403 });
  }

  const config = configurationSupabase();
  if (!config) {
    return NextResponse.json({ error: "Connexion temporairement indisponible." }, { status: 503 });
  }

  let donnees: unknown;
  try {
    donnees = await request.json();
  } catch {
    return NextResponse.json({ error: "Vérifie les champs saisis." }, { status: 400 });
  }

  if (!donnees || typeof donnees !== "object") {
    return NextResponse.json({ error: "Vérifie les champs saisis." }, { status: 400 });
  }

  const { email, password } = donnees as Record<string, unknown>;
  if (
    typeof email !== "string" || email.length > 254 ||
    typeof password !== "string" || password.length < 1 || password.length > 256
  ) {
    return NextResponse.json({ error: "Vérifie les champs saisis." }, { status: 400 });
  }

  try {
    const reponse = await fetch(`${config.url}/auth/v1/token?grant_type=password`, {
      method: "POST",
      headers: { apikey: config.clePublique, "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim(), password }),
      cache: "no-store",
    });

    if (!reponse.ok) {
      return NextResponse.json({ error: "Connexion impossible. Vérifie tes identifiants et l’accès Admin." }, { status: 401 });
    }

    const session = (await reponse.json()) as {
      access_token?: string;
      refresh_token?: string;
      expires_in?: number;
      user?: { app_metadata?: { role?: string } };
    };

    if (
      !session.access_token || !session.refresh_token ||
      session.user?.app_metadata?.role !== "admin"
    ) {
      return NextResponse.json({ error: "Ce compte n’a pas accès à l’espace Admin." }, { status: 403 });
    }

    const resultat = NextResponse.json({ ok: true });
    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict" as const,
      path: "/",
    };
    resultat.cookies.set(COOKIE_ACCESS, session.access_token, {
      ...options,
      maxAge: Math.max(60, session.expires_in ?? 3600),
    });
    resultat.cookies.set(COOKIE_REFRESH, session.refresh_token, {
      ...options,
      maxAge: 60 * 60 * 24 * 30,
    });
    return resultat;
  } catch {
    return NextResponse.json({ error: "Connexion temporairement indisponible." }, { status: 503 });
  }
}
