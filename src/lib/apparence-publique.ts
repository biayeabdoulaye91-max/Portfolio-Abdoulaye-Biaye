import "server-only";

export type ThemeInitial = "clair" | "sombre";

export async function chargerThemeInitial(): Promise<ThemeInitial> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const cle = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !cle) return "clair";

  try {
    const response = await fetch(
      `${url.replace(/\/$/, "")}/rest/v1/apparence?select=theme_initial&singleton=eq.true&limit=1`,
      {
        headers: {
          apikey: cle,
          ...(!cle.startsWith("sb_secret_") ? { Authorization: `Bearer ${cle}` } : {}),
        },
        cache: "no-store",
      },
    );
    if (!response.ok) return "clair";
    const rows = await response.json() as Array<{ theme_initial?: unknown }>;
    return rows[0]?.theme_initial === "sombre" ? "sombre" : "clair";
  } catch {
    return "clair";
  }
}
