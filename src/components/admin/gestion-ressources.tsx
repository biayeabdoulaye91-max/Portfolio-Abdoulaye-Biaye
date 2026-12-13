"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, Award, BookOpen, CheckCircle2, ExternalLink, FileText, Pencil, Plus, Save, Trash2, Upload } from "lucide-react";

type Genre = "ressource" | "certification";
type Element = Record<string, unknown> & { id: string; fichier_url?: string | null };
type Formulaire = {
  titre: string; description: string; type: "lien" | "fichier"; url: string;
  module: string; thematique: string; competence: string;
  organisme: string; titre_en: string; organisme_en: string; description_en: string;
  date_obtention: string; url_verification: string; afficher_portfolio: boolean; ordre: string;
};
const vide = (): Formulaire => ({
  titre:"", description:"", type:"lien", url:"", module:"", thematique:"", competence:"",
  organisme:"", titre_en:"", organisme_en:"", description_en:"", date_obtention:"",
  url_verification:"", afficher_portfolio:false, ordre:"0",
});
const accepteRessource = ".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.csv,.zip,.jpg,.jpeg,.png,.webp";
const accepteCertification = ".pdf,.jpg,.jpeg,.png,.webp";

export function GestionRessources() {
  const [genre,setGenre]=useState<Genre>("ressource");
  const [lignes,setLignes]=useState<Element[]>([]);
  const [form,setForm]=useState<Formulaire>(vide);
  const [fichier,setFichier]=useState<File|null>(null);
  const [edition,setEdition]=useState<string|null>(null);
  const [chargement,setChargement]=useState(true);
  const [enregistrement,setEnregistrement]=useState(false);
  const [erreur,setErreur]=useState("");
  const [message,setMessage]=useState("");

  const charger=useCallback(async()=>{
    setChargement(true);setErreur("");
    try{
      const response=await fetch("/api/admin/ressources?type="+genre,{cache:"no-store"});
      const data=await response.json();
      if(!response.ok)throw new Error(data.error??"Impossible de charger les éléments.");
      setLignes(Array.isArray(data.lignes)?data.lignes:[]);
    }catch(cause){setErreur(cause instanceof Error?cause.message:"Impossible de charger les éléments.");}
    finally{setChargement(false);}
  },[genre]);
  useEffect(()=>{void charger();},[charger]);

  function changerGenre(value:Genre){setGenre(value);setForm(vide());setFichier(null);setEdition(null);setMessage("");setErreur("");}
  function nouveau(){setForm(vide());setFichier(null);setEdition(null);}
  function modifier(row:Element){
    setEdition(row.id);setFichier(null);
    setForm({
      titre:String(row.titre??""),description:String(row.description??""),type:row.type==="fichier"?"fichier":"lien",
      url:String(row.url??""),module:String(row.module??""),thematique:String(row.thematique??""),competence:String(row.competence??""),
      organisme:String(row.organisme??""),titre_en:String(row.titre_en??""),organisme_en:String(row.organisme_en??""),
      description_en:String(row.description_en??""),date_obtention:String(row.date_obtention??""),
      url_verification:String(row.url_verification??""),afficher_portfolio:Boolean(row.afficher_portfolio),ordre:String(row.ordre??0),
    });
    document.getElementById("formulaire-documents")?.scrollIntoView({behavior:"smooth",block:"start"});
  }

  async function envoyer(event:React.FormEvent<HTMLFormElement>){
    event.preventDefault();setErreur("");setMessage("");
    if(genre==="ressource"&&form.type==="lien"&&!form.url.trim()){setErreur("Ajoute le lien de la ressource.");return;}
    if(genre==="ressource"&&form.type==="fichier"&&!fichier&&!edition){setErreur("Choisis le fichier à ajouter.");return;}
    if(genre==="certification"&&!form.date_obtention){setErreur("Indique la date d’obtention.");return;}
    if(fichier){
      const max=genre==="ressource"?25000000:12000000;
      if(fichier.size<1||fichier.size>max){setErreur("Le fichier dépasse la taille autorisée.");return;}
    }
    setEnregistrement(true);
    try{
      let chemin=typeof (edition?lignes.find(x=>x.id===edition)?.chemin_stockage:null)==="string"
        ?String(lignes.find(x=>x.id===edition)?.chemin_stockage):null;
      let nomFichier=edition?String(lignes.find(x=>x.id===edition)?.nom_fichier??""):null;
      let typeMime=edition?String(lignes.find(x=>x.id===edition)?.type_mime??""):null;
      let taille=edition?Number(lignes.find(x=>x.id===edition)?.taille_octets??0):null;
      if(genre==="ressource"&&form.type==="lien"){chemin=null;nomFichier=null;typeMime=null;taille=null;}
      if(fichier){
        const preparation=await fetch("/api/admin/documents/upload",{
          method:"POST",headers:{"Content-Type":"application/json"},
          body:JSON.stringify({type:genre,nomFichier:fichier.name,typeMime:fichier.type,taille:fichier.size}),cache:"no-store",
        });
        const signed=await preparation.json();
        if(!preparation.ok||typeof signed.url!=="string"||typeof signed.chemin!=="string")throw new Error(signed.error??"Préparation du téléversement impossible.");
        const upload=await fetch(signed.url,{method:"PUT",headers:{"Content-Type":fichier.type},body:fichier});
        if(!upload.ok)throw new Error("Le téléversement du fichier a échoué.");
        chemin=signed.chemin;nomFichier=fichier.name;typeMime=fichier.type;taille=fichier.size;
      }

      const valeurs=genre==="ressource"?{
        titre:form.titre,description:form.description,type:form.type,
        module:form.module,thematique:form.thematique,competence:form.competence,
        url:form.type==="lien"?form.url:null,chemin_stockage:form.type==="fichier"?chemin:null,
        nom_fichier:form.type==="fichier"?nomFichier:null,type_mime:form.type==="fichier"?typeMime:null,
        taille_octets:form.type==="fichier"?taille:null,ordre:Number(form.ordre||0),
      }:{
        titre:form.titre,titre_en:form.titre_en,organisme:form.organisme,organisme_en:form.organisme_en,
        description:form.description,description_en:form.description_en,date_obtention:form.date_obtention,
        url_verification:form.url_verification,afficher_portfolio:form.afficher_portfolio,ordre:Number(form.ordre||0),
        chemin_stockage:chemin,nom_fichier:chemin?nomFichier:null,type_mime:chemin?typeMime:null,taille_octets:chemin?taille:null,
      };
      const response=await fetch("/api/admin/ressources",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({type:genre,id:edition??undefined,valeurs}),
      });
      const data=await response.json();
      if(!response.ok)throw new Error(data.error??"Enregistrement impossible.");
      setMessage(genre==="ressource"?"Ressource enregistrée.":"Certification enregistrée.");
      setForm(vide());setFichier(null);setEdition(null);
      const input=document.getElementById("document-fichier") as HTMLInputElement|null;if(input)input.value="";
      await charger();
    }catch(cause){setErreur(cause instanceof Error?cause.message:"Enregistrement impossible.");}
    finally{setEnregistrement(false);}
  }

  async function supprimer(row:Element){
    if(!window.confirm("Supprimer « "+String(row.titre??"cet élément")+" » ? Cette action est définitive."))return;
    setErreur("");setMessage("");
    try{
      const response=await fetch("/api/admin/ressources",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:genre,id:row.id})});
      const data=await response.json();if(!response.ok)throw new Error(data.error??"Suppression impossible.");
      setMessage("Élément supprimé.");if(edition===row.id)nouveau();await charger();
    }catch(cause){setErreur(cause instanceof Error?cause.message:"Suppression impossible.");}
  }

  const certification=genre==="certification";
  const linkField="mt-2 min-h-12 w-full rounded-xl border border-gris-moyen bg-white px-4 text-corps text-texte-principal";
  return <main className="min-h-screen bg-fond-clair px-4 py-8 text-texte-principal md:px-8">
    <div className="mx-auto max-w-6xl">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div><Link href="/" className="text-petit text-accent underline underline-offset-4">Abdoulaye Biaye · Portfolio</Link><h1 className="mt-2 text-titre-1">Ressources & certifications</h1><p className="mt-2 max-w-2xl text-corps text-texte-secondaire">Gère tes supports d’apprentissage et les certifications présentées sur ton portfolio.</p></div>
        <div className="flex flex-wrap gap-3"><Link href="/admin" className="inline-flex h-12 items-center rounded-champ border-2 border-principale px-5 font-medium hover:bg-secondaire">Médiathèque</Link><Link href="/admin/contenu" className="inline-flex h-12 items-center rounded-champ border-2 border-principale px-5 font-medium hover:bg-secondaire">Contenu</Link><form action="/api/admin/auth/logout" method="post"><button className="h-12 rounded-champ border-2 border-principale px-5 font-medium hover:bg-secondaire">Déconnexion</button></form></div>
      </header>

      <nav aria-label="Gestion des éléments" className="mb-8 flex flex-wrap gap-3">
        <button type="button" onClick={()=>changerGenre("ressource")} aria-pressed={!certification} className={"inline-flex h-12 items-center gap-2 rounded-champ px-5 font-medium "+(!certification?"bg-accent text-white":"border-2 border-principale bg-white hover:bg-secondaire")}><BookOpen size={18} aria-hidden="true"/>Cours et ressources</button>
        <button type="button" onClick={()=>changerGenre("certification")} aria-pressed={certification} className={"inline-flex h-12 items-center gap-2 rounded-champ px-5 font-medium "+(certification?"bg-accent text-white":"border-2 border-principale bg-white hover:bg-secondaire")}><Award size={18} aria-hidden="true"/>Certifications</button>
      </nav>

      {erreur&&<p className="mb-5 flex items-start gap-2 rounded-xl border border-erreur bg-white p-4 text-petit text-erreur" role="alert"><AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true"/>{erreur}</p>}
      {message&&<p className="mb-5 flex items-start gap-2 rounded-xl border border-succes bg-white p-4 text-petit" role="status"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-succes" aria-hidden="true"/>{message}</p>}

      <section id="formulaire-documents" className="mb-8 rounded-carte border border-gris-clair bg-white p-5 shadow-sm md:p-8">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-titre-3">{edition?"Modifier l’élément":certification?"Ajouter une certification":"Ajouter une ressource"}</h2><p className="mt-2 text-petit text-texte-secondaire">{certification?"Les certificats restent privés. Seules les certifications cochées apparaissent sur le portfolio.":"Les documents téléversés restent privés dans ton espace Admin."}</p></div>{edition&&<button type="button" onClick={nouveau} className="text-petit text-accent underline underline-offset-4">Annuler la modification</button>}</div>
        <form onSubmit={(e)=>void envoyer(e)} className="grid gap-x-6 gap-y-5 md:grid-cols-2">
          <div><label htmlFor="document-titre">Titre *</label><input id="document-titre" required maxLength={180} value={form.titre} onChange={e=>setForm(v=>({...v,titre:e.target.value}))} className={linkField}/></div>
          {certification?<div><label htmlFor="document-organisme">Organisme émetteur *</label><input id="document-organisme" required maxLength={180} value={form.organisme} onChange={e=>setForm(v=>({...v,organisme:e.target.value}))} className={linkField}/></div>
          :<div><label htmlFor="document-type">Type de ressource</label><select id="document-type" value={form.type} onChange={e=>setForm(v=>({...v,type:e.target.value as "lien"|"fichier"}))} className={linkField}><option value="lien">Lien externe</option><option value="fichier">Fichier à téléverser</option></select></div>}

          {certification?<>
            <div><label htmlFor="document-titre-en">Titre en anglais (facultatif)</label><input id="document-titre-en" maxLength={180} value={form.titre_en} onChange={e=>setForm(v=>({...v,titre_en:e.target.value}))} className={linkField}/></div>
            <div><label htmlFor="document-organisme-en">Organisme en anglais (facultatif)</label><input id="document-organisme-en" maxLength={180} value={form.organisme_en} onChange={e=>setForm(v=>({...v,organisme_en:e.target.value}))} className={linkField}/></div>
            <div><label htmlFor="document-date">Date d’obtention *</label><input id="document-date" type="date" required value={form.date_obtention} onChange={e=>setForm(v=>({...v,date_obtention:e.target.value}))} className={linkField}/></div>
            <div><label htmlFor="document-verification">Lien de vérification ou du certificat (facultatif)</label><input id="document-verification" type="url" maxLength={1000} value={form.url_verification} onChange={e=>setForm(v=>({...v,url_verification:e.target.value}))} placeholder="https://" className={linkField}/></div>
            <div className="md:col-span-2"><label htmlFor="document-titre-fr">Description (facultative)</label><textarea id="document-titre-fr" maxLength={3000} value={form.description} onChange={e=>setForm(v=>({...v,description:e.target.value}))} className={linkField+" min-h-24 py-3"}/></div>
            <div className="md:col-span-2"><label htmlFor="document-description-en">Description en anglais (facultative)</label><textarea id="document-description-en" maxLength={3000} value={form.description_en} onChange={e=>setForm(v=>({...v,description_en:e.target.value}))} className={linkField+" min-h-24 py-3"}/></div>
            <label htmlFor="document-afficher" className="flex min-h-12 items-center gap-3 md:col-span-2"><input id="document-afficher" type="checkbox" checked={form.afficher_portfolio} onChange={e=>setForm(v=>({...v,afficher_portfolio:e.target.checked}))} className="h-5 w-5 accent-accent"/>Afficher cette certification sur le portfolio</label>
          </>:<>
            <div><label htmlFor="document-module">Module (facultatif)</label><input id="document-module" maxLength={120} value={form.module} onChange={e=>setForm(v=>({...v,module:e.target.value}))} className={linkField}/></div>
            <div><label htmlFor="document-thematique">Thématique (facultative)</label><input id="document-thematique" maxLength={160} value={form.thematique} onChange={e=>setForm(v=>({...v,thematique:e.target.value}))} className={linkField}/></div>
            <div><label htmlFor="document-competence">Compétence (facultative)</label><input id="document-competence" maxLength={160} value={form.competence} onChange={e=>setForm(v=>({...v,competence:e.target.value}))} className={linkField}/></div>
            {form.type==="lien"?<div className="md:col-span-2"><label htmlFor="document-url">Adresse du lien *</label><input id="document-url" type="url" required maxLength={1000} value={form.url} onChange={e=>setForm(v=>({...v,url:e.target.value}))} placeholder="https://" className={linkField}/><p className="mt-1 text-petit text-texte-secondaire">YouTube, article, tutoriel ou plateforme de formation.</p></div>:null}
          </>}

          {!certification&&<div className="md:col-span-2"><label htmlFor="document-description">Description (facultative)</label><textarea id="document-description" maxLength={3000} value={form.description} onChange={e=>setForm(v=>({...v,description:e.target.value}))} className={linkField+" min-h-24 py-3"}/></div>}

          {((certification)||form.type==="fichier")&&<div className="md:col-span-2"><label htmlFor="document-fichier">{certification?"Attestation ou certificat (facultatif)":"Fichier pédagogique"+(!edition?" *":"")}</label><input id="document-fichier" type="file" accept={certification?accepteCertification:accepteRessource} required={!certification&&form.type==="fichier"&&!edition} onChange={e=>setFichier(e.target.files?.[0]??null)} className={linkField+" py-2 file:mr-3 file:rounded-champ file:border-0 file:bg-secondaire file:px-4 file:py-2"}/><p className="mt-1 text-petit text-texte-secondaire">{fichier?fichier.name+" · "+(fichier.size/1000000).toFixed(2)+" Mo":edition&&lignes.find(x=>x.id===edition)?.nom_fichier?"Fichier actuel : "+String(lignes.find(x=>x.id===edition)?.nom_fichier):certification?"PDF ou image, 12 Mo maximum. Le fichier reste privé.":"PDF, documents Office, texte, ZIP ou image, 25 Mo maximum."}</p></div>}

          {certification&&<div><label htmlFor="document-ordre">Ordre d’affichage</label><input id="document-ordre" type="number" min="-10000" max="10000" value={form.ordre} onChange={e=>setForm(v=>({...v,ordre:e.target.value}))} className={linkField}/></div>}
          <div className="flex flex-wrap gap-3 md:col-span-2"><button type="submit" disabled={enregistrement} className="inline-flex h-12 items-center gap-2 rounded-champ bg-accent px-6 font-medium text-white hover:bg-accent-survol disabled:cursor-not-allowed disabled:bg-gris-clair disabled:text-gris-moyen"><Save size={17} aria-hidden="true"/>{enregistrement?"Enregistrement…":edition?"Enregistrer les modifications":"Enregistrer"}</button>{!edition&&<button type="button" onClick={nouveau} className="inline-flex h-12 items-center gap-2 rounded-champ border-2 border-principale px-5 font-medium hover:bg-secondaire"><Plus size={17} aria-hidden="true"/>Réinitialiser</button>}</div>
        </form>
      </section>

      <section aria-labelledby="documents-enregistres"><div className="mb-4 flex items-center justify-between gap-4"><h2 id="documents-enregistres" className="text-titre-2">{certification?"Certifications enregistrées":"Ressources enregistrées"}</h2><button type="button" onClick={()=>void charger()} className="text-petit text-accent underline underline-offset-4">Actualiser</button></div>
        {chargement?<p className="py-6 text-corps text-texte-secondaire">Chargement…</p>:lignes.length===0?<p className="rounded-carte border border-dashed border-gris-moyen bg-white p-6 text-corps text-texte-secondaire">Aucun élément pour le moment.</p>:<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{lignes.map(row=><article key={row.id} className="rounded-carte border border-gris-clair bg-white p-5 shadow-sm"><div className="flex items-start justify-between gap-3"><h3 className="font-medium">{String(row.titre??"")}</h3>{certification?<span className="rounded-pilule bg-secondaire px-3 py-1 text-petit">{row.afficher_portfolio?"Sur le portfolio":"Privée"}</span>:<span className="rounded-pilule bg-secondaire px-3 py-1 text-petit">{row.type==="lien"?"Lien":"Fichier"}</span>}</div>
          <p className="mt-2 text-petit text-texte-secondaire">{certification?String(row.organisme??"")+" · "+String(row.date_obtention??""): [row.module,row.thematique,row.competence].filter(Boolean).map(String).join(" · ")||"Sans classement"}</p>
          {typeof row.description === "string" && row.description.length > 0 && <p className="mt-3 line-clamp-3 text-petit text-texte-secondaire">{row.description}</p>}
          {typeof row.fichier_url==="string"&&<a href={row.fichier_url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-petit text-accent underline underline-offset-4"><FileText size={15} aria-hidden="true"/>Ouvrir le fichier</a>}
          {row.type==="lien"&&typeof row.url==="string"&&<a href={row.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-petit text-accent underline underline-offset-4"><ExternalLink size={15} aria-hidden="true"/>Ouvrir la ressource</a>}
          {typeof row.url_verification==="string"&&row.url_verification&&<a href={row.url_verification} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-petit text-accent underline underline-offset-4"><ExternalLink size={15} aria-hidden="true"/>Vérifier la certification</a>}
          <div className="mt-4 flex gap-3"><button type="button" onClick={()=>modifier(row)} className="inline-flex h-10 items-center gap-2 rounded-champ border border-gris-moyen px-4 text-petit hover:bg-secondaire"><Pencil size={15} aria-hidden="true"/>Modifier</button><button type="button" onClick={()=>void supprimer(row)} className="inline-flex h-10 items-center gap-2 rounded-champ border border-erreur px-4 text-petit text-erreur hover:bg-secondaire"><Trash2 size={15} aria-hidden="true"/>Supprimer</button></div>
        </article>)}</div>}
      </section>
    </div>
  </main>;
}
