import { NextResponse } from "next/server";
import { configurationSupabase, entetesServeur, sessionAdminValide } from "@/lib/supabase/admin-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const BUCKET = "documents-pedagogiques-prives";
const TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
  "application/vnd.ms-powerpoint": "ppt",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": "pptx",
  "application/vnd.ms-excel": "xls",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
  "text/plain": "txt", "text/csv": "csv", "application/zip": "zip",
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp",
};
function origineValide(request: Request) {
  const origine = request.headers.get("origin");
  if (!origine) return true;
  try { return new URL(origine).host === request.headers.get("host"); } catch { return false; }
}
export async function POST(request: Request) {
  if (!origineValide(request)) return NextResponse.json({ error: "Demande refusée." }, { status: 403 });
  if (!(await sessionAdminValide())) return NextResponse.json({ error: "Connexion Admin requise." }, { status: 401 });
  if (Number(request.headers.get("content-length") ?? 0) > 10000) return NextResponse.json({ error: "Demande trop volumineuse." }, { status: 413 });
  let body: { type?: unknown; nomFichier?: unknown; typeMime?: unknown; taille?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Informations du fichier invalides." }, { status: 400 }); }
  const type = body.type;
  const mime = typeof body.typeMime === "string" ? body.typeMime : "";
  const ext = TYPES[mime];
  const max = type === "ressource" ? 25000000 : 12000000;
  const certMime = ["application/pdf", "image/jpeg", "image/png", "image/webp"].includes(mime);
  if ((type !== "ressource" && type !== "certification") || !ext ||
      (type === "certification" && !certMime) ||
      typeof body.nomFichier !== "string" || !body.nomFichier.trim() || body.nomFichier.length > 255 ||
      typeof body.taille !== "number" || !Number.isInteger(body.taille) || body.taille < 1 || body.taille > max) {
    return NextResponse.json({ error: "Format non accepté ou fichier trop volumineux." }, { status: 400 });
  }
  const config = configurationSupabase();
  if (!config) return NextResponse.json({ error: "Service indisponible." }, { status: 503 });
  const path = (type === "ressource" ? "ressources/" : "certifications/") + crypto.randomUUID() + "." + ext;
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  try {
    const response = await fetch(config.url + "/storage/v1/object/upload/sign/" + BUCKET + "/" + encoded, {
      method: "POST", headers: entetesServeur(config.cleServeur, true),
      body: JSON.stringify({ upsert: false }), cache: "no-store",
    });
    if (!response.ok) return NextResponse.json({ error: "Le stockage privé est indisponible." }, { status: 503 });
    const data = await response.json() as { token?: string };
    if (!data.token) return NextResponse.json({ error: "Impossible de préparer le transfert." }, { status: 503 });
    const url = new URL("/storage/v1/object/upload/sign/" + BUCKET + "/" + encoded, config.url);
    url.searchParams.set("token", data.token);
    return NextResponse.json({ chemin: path, url: url.toString(), limite: max }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Le stockage privé est indisponible." }, { status: 503 });
  }
}
