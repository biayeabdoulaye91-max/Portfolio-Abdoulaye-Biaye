import "server-only";

import { WHATSAPP_NUMERO_PAR_DEFAUT } from "@/lib/whatsapp";

export async function chargerNumeroWhatsAppPublie(): Promise<string> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const cle = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !cle) return WHATSAPP_NUMERO_PAR_DEFAUT;

  try {
    const options = { headers: { apikey: cle }, next: { revalidate: 60 } };
    const apparenceResponse = await fetch(url + "/rest/v1/apparence?select=contenu_admin_actif&limit=1", options);
    if (!apparenceResponse.ok) return WHATSAPP_NUMERO_PAR_DEFAUT;
    const apparences = await apparenceResponse.json() as Array<{ contenu_admin_actif?: boolean }>;
    if (apparences[0]?.contenu_admin_actif !== true) return WHATSAPP_NUMERO_PAR_DEFAUT;

    const response = await fetch(url + "/rest/v1/profil?select=whatsapp&statut=eq.publie&limit=1", options);
    if (!response.ok) return WHATSAPP_NUMERO_PAR_DEFAUT;
    const profils = await response.json() as Array<{ whatsapp?: string | null }>;
    if (profils.length === 0) return WHATSAPP_NUMERO_PAR_DEFAUT;
    return profils[0].whatsapp?.trim() ?? "";
  } catch {
    return WHATSAPP_NUMERO_PAR_DEFAUT;
  }
}
