import "server-only";

import { WHATSAPP_NUMERO_PAR_DEFAUT } from "@/lib/whatsapp";

export async function chargerNumeroWhatsAppPublie(): Promise<string> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const cle = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !cle) return WHATSAPP_NUMERO_PAR_DEFAUT;

  try {
    const response = await fetch(url + "/rest/v1/profil?select=whatsapp&statut=eq.publie&limit=1", {
      headers: { apikey: cle },
      next: { revalidate: 60 },
    });
    if (!response.ok) return WHATSAPP_NUMERO_PAR_DEFAUT;
    const profils = await response.json() as Array<{ whatsapp?: string | null }>;
    if (profils.length === 0) return WHATSAPP_NUMERO_PAR_DEFAUT;
    return profils[0].whatsapp?.trim() ?? "";
  } catch {
    return WHATSAPP_NUMERO_PAR_DEFAUT;
  }
}
