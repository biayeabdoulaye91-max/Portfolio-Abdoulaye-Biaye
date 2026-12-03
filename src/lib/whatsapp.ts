export const WHATSAPP_NUMERO_PAR_DEFAUT = "+221 71 144 41 18";

export function creerLienWhatsApp(numero: string) {
  return `https://wa.me/${numero.replace(/\D/g, "")}`;
}
