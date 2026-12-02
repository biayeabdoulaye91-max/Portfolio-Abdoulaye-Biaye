import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE_ACCESS, COOKIE_REFRESH, configurationSupabase } from "@/lib/supabase/admin-api";

export const runtime = "nodejs";

export async function POST() {
  const resultat = NextResponse.json({ ok: true });
  const jeton = cookies().get(COOKIE_ACCESS)?.value;
  const config = configurationSupabase();

  if (jeton && config) {
    try {
      await fetch(`${config.url}/auth/v1/logout`, {
        method: "POST",
        headers: { apikey: config.clePublique, Authorization: `Bearer ${jeton}` },
        cache: "no-store",
      });
    } catch {
      // Les cookies locaux sont supprimés même si la révocation distante échoue.
    }
  }

  resultat.cookies.set(COOKIE_ACCESS, "", { httpOnly: true, path: "/", maxAge: 0 });
  resultat.cookies.set(COOKIE_REFRESH, "", { httpOnly: true, path: "/", maxAge: 0 });
  return resultat;
}
