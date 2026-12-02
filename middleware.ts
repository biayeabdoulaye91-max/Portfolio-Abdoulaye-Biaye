import { NextRequest, NextResponse } from "next/server";

const cookieAccess = "portfolio_admin_access";
const cookieRefresh = "portfolio_admin_refresh";

async function verifierJeton(url: string, cle: string, jeton: string) {
  try {
    const reponse = await fetch(url + "/auth/v1/user", {
      headers: { apikey: cle, Authorization: "Bearer " + jeton },
      cache: "no-store",
    });
    if (!reponse.ok) return null;
    const utilisateur = await reponse.json() as { app_metadata?: { role?: string } };
    return utilisateur.app_metadata?.role === "admin" ? utilisateur : null;
  } catch {
    return null;
  }
}

async function maintenanceActive(url: string, cle: string) {
  try {
    const reponse = await fetch(url + "/rest/v1/apparence?select=maintenance_active&limit=1", {
      headers: { apikey: cle },
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    if (!reponse.ok) return false;
    const lignes = await reponse.json() as Array<{ maintenance_active?: boolean }>;
    return lignes[0]?.maintenance_active === true;
  } catch {
    return false;
  }
}

function reponseConnexionRequise(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Connexion Admin requise." }, { status: 401 });
  }
  return NextResponse.redirect(new URL("/admin/login", request.url));
}

export async function middleware(request: NextRequest) {
  const chemin = request.nextUrl.pathname;
  const estAdmin = chemin === "/admin" || chemin.startsWith("/admin/") || chemin.startsWith("/api/admin/");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const cle = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!estAdmin) {
    if (chemin === "/maintenance") return NextResponse.next();
    if (url && cle && await maintenanceActive(url, cle)) {
      return NextResponse.rewrite(new URL("/maintenance", request.url));
    }
    return NextResponse.next();
  }

  if (
    chemin === "/admin/login" ||
    chemin === "/api/admin/auth/login" ||
    chemin === "/api/admin/auth/logout"
  ) return NextResponse.next();

  if (!url || !cle) return reponseConnexionRequise(request);
  const jetonAccess = request.cookies.get(cookieAccess)?.value;
  const utilisateur = jetonAccess ? await verifierJeton(url, cle, jetonAccess) : null;
  if (utilisateur) return NextResponse.next();

  const jetonRefresh = request.cookies.get(cookieRefresh)?.value;
  if (!jetonRefresh) return reponseConnexionRequise(request);

  try {
    const renouvellement = await fetch(url + "/auth/v1/token?grant_type=refresh_token", {
      method: "POST",
      headers: { apikey: cle, "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: jetonRefresh }),
      cache: "no-store",
    });
    if (!renouvellement.ok) return reponseConnexionRequise(request);

    const session = await renouvellement.json() as {
      access_token?: string;
      refresh_token?: string;
      expires_in?: number;
      user?: { app_metadata?: { role?: string } };
    };
    if (!session.access_token || !session.refresh_token || session.user?.app_metadata?.role !== "admin") {
      return reponseConnexionRequise(request);
    }

    request.cookies.set(cookieAccess, session.access_token);
    request.cookies.set(cookieRefresh, session.refresh_token);
    const response = NextResponse.next({ request });
    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict" as const,
      path: "/",
    };
    response.cookies.set(cookieAccess, session.access_token, {
      ...options, maxAge: Math.max(60, session.expires_in ?? 3600),
    });
    response.cookies.set(cookieRefresh, session.refresh_token, {
      ...options, maxAge: 60 * 60 * 24 * 30,
    });
    return response;
  } catch {
    return reponseConnexionRequise(request);
  }
}

export const config = {
  matcher: ["/((?!api/|_next/|favicon.ico|images/).*)", "/api/admin/:path*"],
};
