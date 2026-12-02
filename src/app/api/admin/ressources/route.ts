import { NextResponse } from "next/server";
import { configurationSupabase, entetesServeur, sessionAdminValide, supprimerObjet } from "@/lib/supabase/admin-api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const BUCKET = "documents-pedagogiques-prives";
const UUID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const EXTENSIONS = {
  ressource: "pdf|doc|docx|ppt|pptx|xls|xlsx|txt|csv|zip|jpg|png|webp",
  certification: "pdf|jpg|png|webp",
} as const;
type Genre = keyof typeof EXTENSIONS;
type Config = NonNullable<ReturnType<typeof configurationSupabase>>;
function genreValide(value: unknown): value is Genre { return value === "ressource" || value === "certification"; }
function origineValide(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try { return new URL(origin).host === request.headers.get("host"); } catch { return false; }
}
function texte(value: unknown, max: number, required = false): string | null | undefined {
  if (value === undefined) return undefined;
  if (value === null) return null;
  if (typeof value !== "string") return undefined;
  const result = value.trim();
  if (result.length > max || (required && !result)) return undefined;
  return result || null;
}
function lienOk(value: string | null | undefined) {
  if (!value) return true;
  try { return ["http:", "https:"].includes(new URL(value).protocol); } catch { return false; }
}
function numberOk(value: unknown): number | null {
  if (value === undefined || value === null || value === "") return 0;
  const number = Number(value);
  return Number.isInteger(number) && Math.abs(number) <= 10000 ? number : null;
}
function pathOk(value: unknown, genre: Genre) {
  return typeof value === "string" && new RegExp("^(ressources|certifications)/" + UUID + "[.](" + EXTENSIONS[genre] + ")$", "i").test(value) &&
    value.startsWith(genre === "ressource" ? "ressources/" : "certifications/");
}
function mimeOk(genre: Genre, value: unknown) {
  if (typeof value !== "string") return false;
  const res = ["application/pdf","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document","application/vnd.ms-powerpoint","application/vnd.openxmlformats-officedocument.presentationml.presentation","application/vnd.ms-excel","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet","text/plain","text/csv","application/zip","image/jpeg","image/png","image/webp"];
  const cert = ["application/pdf","image/jpeg","image/png","image/webp"];
  return (genre === "ressource" ? res : cert).includes(value);
}
async function rest(config: Config, path: string, init: { method?: string; body?: unknown; prefer?: string } = {}) {
  return fetch(config.url + "/rest/v1/" + path, {
    method: init.method,
    headers: { ...entetesServeur(config.cleServeur, init.body !== undefined), ...(init.prefer ? { Prefer: init.prefer } : {}) },
    ...(init.body !== undefined ? { body: JSON.stringify(init.body) } : {}),
    cache: "no-store",
  });
}
async function signed(config: Config, path: string, name?: string) {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(config.url + "/storage/v1/object/sign/" + BUCKET + "/" + encoded, {
    method: "POST", headers: entetesServeur(config.cleServeur, true),
    body: JSON.stringify({ expiresIn: 900, ...(name ? { download: name } : {}) }), cache: "no-store",
  });
  if (!response.ok) return null;
  const result = await response.json() as { signedURL?: string };
  if (!result.signedURL) return null;
  return result.signedURL.startsWith("http") ? result.signedURL : config.url + "/storage/v1" + result.signedURL;
}
async function oldRow(config: Config, genre: Genre, id: string) {
  const table = genre === "ressource" ? "ressources_pedagogiques" : "certifications_portfolio";
  const response = await rest(config, table + "?select=id,chemin_stockage&id=eq." + encodeURIComponent(id) + "&limit=1");
  return response.ok ? (await response.json() as Array<{id:string; chemin_stockage:string|null}>)[0] ?? null : null;
}
async function removeOld(config: Config, oldPath: unknown, newPath: unknown) {
  if (typeof oldPath !== "string" || oldPath === newPath) return true;
  try { return (await supprimerObjet(config, BUCKET, oldPath)).ok; } catch { return false; }
}
async function fileExists(config: Config, genre: Genre, fields: Record<string, unknown>) {
  const path = fields.chemin_stockage;
  if (path === null || path === undefined) return true;
  if (!pathOk(path, genre) || !mimeOk(genre, fields.type_mime)) return false;
  const max = genre === "ressource" ? 25000000 : 12000000;
  const response = await fetch(config.url + "/storage/v1/object/authenticated/" + BUCKET + "/" + String(path).split("/").map(encodeURIComponent).join("/"), {
    headers: entetesServeur(config.cleServeur), cache: "no-store",
  });
  if (!response.ok) return false;
  const size = Number(response.headers.get("content-length") ?? fields.taille_octets ?? 0);
  const mime = (response.headers.get("content-type") ?? "").split(";")[0];
  await response.body?.cancel();
  return size > 0 && size <= max && mimeOk(genre, mime);
}
function normaliser(genre: Genre, input: unknown): Record<string, unknown> | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const value = input as Record<string, unknown>;
  const title = texte(value.titre, 180, true);
  const description = texte(value.description, 3000);
  const order = numberOk(value.ordre);
  if (!title || title === undefined || description === undefined || order === null) return null;
  if (genre === "ressource") {
    const module = texte(value.module, 120);
    const theme = texte(value.thematique, 160);
    const skill = texte(value.competence, 160);
    if (module === undefined || theme === undefined || skill === undefined || (value.type !== "lien" && value.type !== "fichier")) return null;
    if (value.type === "lien") {
      const url = texte(value.url, 1000, true);
      if (!url || !lienOk(url)) return null;
      return { titre:title, description, type:"lien", module, thematique:theme, competence:skill, url, chemin_stockage:null, nom_fichier:null, type_mime:null, taille_octets:null, ordre:order };
    }
    const path = value.chemin_stockage;
    const name = texte(value.nom_fichier, 255, true);
    const mime = value.type_mime;
    const size = numberOk(value.taille_octets);
    if (!pathOk(path, genre) || !name || !mimeOk(genre,mime) || size === null || size < 1 || size > 25000000) return null;
    return { titre:title, description, type:"fichier", module, thematique:theme, competence:skill, url:null, chemin_stockage:path, nom_fichier:name, type_mime:mime, taille_octets:size, ordre:order };
  }
  const titleEn = texte(value.titre_en,180);
  const issuer = texte(value.organisme,180,true);
  const issuerEn = texte(value.organisme_en,180);
  const descEn = texte(value.description_en,3000);
  const date = texte(value.date_obtention,10,true);
  const verify = texte(value.url_verification,1000);
  const display = value.afficher_portfolio;
  if (!issuer || issuer === undefined || titleEn === undefined || issuerEn === undefined || descEn === undefined ||
      !date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || verify === undefined || !lienOk(verify) || typeof display !== "boolean") return null;
  const path = value.chemin_stockage ?? null;
  const name = texte(value.nom_fichier,255);
  const mime = value.type_mime ?? null;
  const size = numberOk(value.taille_octets);
  if (path !== null && (!pathOk(path,genre) || !name || !mimeOk(genre,mime) || size === null || size < 1 || size > 12000000)) return null;
  if (path === null && (name || mime || size)) return null;
  return { titre:title, titre_en:titleEn, organisme:issuer, organisme_en:issuerEn, description, description_en:descEn, date_obtention:date,
    url_verification:verify, chemin_stockage:path, nom_fichier:path ? name : null, type_mime:path ? mime : null, taille_octets:path ? size : null,
    afficher_portfolio:display, ordre:order };
}
export async function GET(request: Request) {
  if (!(await sessionAdminValide())) return NextResponse.json({error:"Connexion Admin requise."},{status:401});
  const genre = new URL(request.url).searchParams.get("type");
  if (!genreValide(genre)) return NextResponse.json({error:"Type invalide."},{status:400});
  const config=configurationSupabase();
  if(!config) return NextResponse.json({error:"Service indisponible."},{status:503});
  const table=genre==="ressource"?"ressources_pedagogiques":"certifications_portfolio";
  const order=genre==="ressource"?"cree_le.desc":"ordre.asc,date_obtention.desc";
  try{
    const response=await rest(config,table+"?select=*&order="+order);
    if(!response.ok) return NextResponse.json({error:"Impossible de charger les éléments. La base doit être mise à jour."},{status:503});
    const rows=await response.json() as Array<Record<string,unknown>>;
    const lignes=await Promise.all(rows.map(async row=>({...row,fichier_url:typeof row.chemin_stockage==="string"?await signed(config,row.chemin_stockage,typeof row.nom_fichier==="string"?row.nom_fichier:undefined):null})));
    return NextResponse.json({lignes},{headers:{"Cache-Control":"no-store"}});
  }catch{return NextResponse.json({error:"Impossible de charger les éléments."},{status:503});}
}
export async function POST(request: Request) {
  if(!origineValide(request)) return NextResponse.json({error:"Demande refusée."},{status:403});
  if(!(await sessionAdminValide())) return NextResponse.json({error:"Connexion Admin requise."},{status:401});
  if(Number(request.headers.get("content-length")??0)>20000) return NextResponse.json({error:"Formulaire trop volumineux."},{status:413});
  let body:{type?:unknown;id?:unknown;valeurs?:unknown};
  try{body=await request.json();}catch{return NextResponse.json({error:"Données invalides."},{status:400});}
  if(!genreValide(body.type)) return NextResponse.json({error:"Type invalide."},{status:400});
  const genre=body.type, values=normaliser(genre,body.valeurs);
  if(!values) return NextResponse.json({error:"Vérifie les champs saisis."},{status:400});
  const config=configurationSupabase();
  if(!config) return NextResponse.json({error:"Service indisponible."},{status:503});
  if(values.chemin_stockage && !(await fileExists(config,genre,values))) return NextResponse.json({error:"Le fichier est introuvable, trop volumineux ou dans un format incorrect."},{status:400});
  const id=typeof body.id==="string"&&new RegExp("^"+UUID+"$","i").test(body.id)?body.id:null;
  if(body.id!==undefined&&!id) return NextResponse.json({error:"Identifiant invalide."},{status:400});
  const table=genre==="ressource"?"ressources_pedagogiques":"certifications_portfolio";
  const previous=id?await oldRow(config,genre,id):null;
  try{
    const response=await rest(config,id?table+"?id=eq."+encodeURIComponent(id):table,{method:id?"PATCH":"POST",body:values,prefer:"return=representation"});
    if(!response.ok) return NextResponse.json({error:"Enregistrement impossible. Vérifie que la migration a été appliquée."},{status:400});
    const lignes=await response.json() as Array<Record<string,unknown>>;
    const fileRemoved=await removeOld(config,previous?.chemin_stockage,values.chemin_stockage);
    return NextResponse.json({ligne:lignes[0]??null,ancienFichierSupprime:fileRemoved},{headers:{"Cache-Control":"no-store"}});
  }catch{return NextResponse.json({error:"Enregistrement impossible."},{status:503});}
}
export async function DELETE(request: Request) {
  if(!origineValide(request)) return NextResponse.json({error:"Demande refusée."},{status:403});
  if(!(await sessionAdminValide())) return NextResponse.json({error:"Connexion Admin requise."},{status:401});
  const config=configurationSupabase();
  if(!config) return NextResponse.json({error:"Service indisponible."},{status:503});
  let body:{type?:unknown;id?:unknown};
  try{body=await request.json();}catch{return NextResponse.json({error:"Données invalides."},{status:400});}
  if(!genreValide(body.type)||typeof body.id!=="string"||!new RegExp("^"+UUID+"$","i").test(body.id)) return NextResponse.json({error:"Suppression impossible."},{status:400});
  const genre=body.type,table=genre==="ressource"?"ressources_pedagogiques":"certifications_portfolio";
  const row=await oldRow(config,genre,body.id);
  if(!row) return NextResponse.json({error:"Cet élément n’existe plus."},{status:404});
  try{
    const response=await rest(config,table+"?id=eq."+encodeURIComponent(body.id),{method:"DELETE",prefer:"return=minimal"});
    if(!response.ok) return NextResponse.json({error:"Suppression impossible."},{status:400});
    const fichierSupprime=await removeOld(config,row.chemin_stockage,null);
    return NextResponse.json({ok:true,fichierSupprime});
  }catch{return NextResponse.json({error:"Suppression impossible."},{status:503});}
}
