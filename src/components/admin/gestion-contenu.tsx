"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Image, Pencil, Plus, Save, Trash2, Upload } from "lucide-react";
import { ListeProjets } from "./liste-projets";

type Section = "profil" | "competences" | "projets" | "experiences" | "liens_sociaux" | "apparence" | "seo";
type Ligne = Record<string, unknown> & { id?: string; singleton?: boolean };
type Champ = { cle: string; libelle: string; type?: "texte" | "email" | "url" | "zone" | "nombre" | "date" | "case" | "choix" | "liste" | "fichier"; requis?: boolean; maxLength?: number; options?: Array<{ valeur: string; libelle: string }>; aide?: string };

const etats = [
  { valeur: "brouillon", libelle: "Brouillon" },
  { valeur: "publie", libelle: "Publié" },
  { valeur: "archive", libelle: "Archivé" },
];

const sections: Array<{ id: Section; libelle: string; description: string; champs: Champ[]; titre: string[]; singleton?: boolean }> = [
  { id: "profil", libelle: "Profil", description: "Coordonnées et présentation. La publication exige une photo confirmée et au moins un moyen de contact.", titre: ["nom"], singleton: true, champs: [
    { cle: "nom", libelle: "Nom affiché", requis: true }, { cle: "nom_en", libelle: "Nom affiché (English)", aide: "Optional. If blank, the French value is used." },
    { cle: "titre", libelle: "Titre professionnel", requis: true }, { cle: "titre_en", libelle: "Titre professionnel (English)", aide: "Optional. If blank, the French value is used." },
    { cle: "statut_professionnel", libelle: "Badge de disponibilité", type: "choix", options: [{ valeur: "masque", libelle: "Aucun badge" }, { valeur: "en_poste", libelle: "En poste" }, { valeur: "en_stage", libelle: "En stage" }, { valeur: "disponible", libelle: "Disponible" }, { valeur: "freelance", libelle: "Disponible en freelance" }] },
    { cle: "accroche", libelle: "Accroche", type: "zone", requis: true }, { cle: "accroche_en", libelle: "Accroche (English)", type: "zone", aide: "Optional. If blank, the French value is used." },
    { cle: "presentation", libelle: "Présentation", type: "zone" }, { cle: "presentation_en", libelle: "Présentation (English)", type: "zone", aide: "Optional. If blank, the French value is used." },
    { cle: "email", libelle: "E-mail", type: "email", aide: "Laisse vide si tu ne souhaites pas afficher d’e-mail." },
    { cle: "whatsapp", libelle: "WhatsApp au format international", aide: "Exemple de format : +221…" },
    { cle: "cv_chemin", libelle: "CV (PDF)", type: "fichier", aide: "PDF de 6 Mo maximum. Le fichier reste privé et ne sera téléchargeable publiquement que lorsque le profil sera publié." },
    { cle: "photo_confirmee", libelle: "J’ai vérifié et confirmé la photo du profil", type: "case" },
    { cle: "statut", libelle: "Publication", type: "choix", options: etats.slice(0, 2) },
  ] },
  { id: "competences", libelle: "Compétences", description: "Ajoute les compétences que tu souhaites afficher.", titre: ["nom"], champs: [
    { cle: "nom", libelle: "Compétence", requis: true }, { cle: "nom_en", libelle: "Compétence (English)", aide: "Optional. If blank, the French value is used." },
    { cle: "categorie", libelle: "Catégorie", requis: true }, { cle: "categorie_en", libelle: "Catégorie (English)", aide: "Optional. If blank, the French value is used." },
    { cle: "niveau", libelle: "Niveau de 1 à 5", type: "nombre" }, { cle: "ordre", libelle: "Ordre d’affichage", type: "nombre" },
    { cle: "statut", libelle: "Publication", type: "choix", options: etats },
  ] },
  { id: "projets", libelle: "Projets", description: "Les projets en brouillon ou archivés ne sont pas destinés à l’affichage public.", titre: ["titre"], champs: [
    { cle: "titre", libelle: "Titre du projet", requis: true }, { cle: "titre_en", libelle: "Titre du projet (English)", aide: "Optional. If blank, the French value is used." },
    { cle: "slug", libelle: "Identifiant de page (slug)", requis: true, aide: "Minuscules, chiffres et tirets. Exemple : mon-projet." },
    { cle: "description_courte", libelle: "Description courte", type: "zone", requis: true }, { cle: "description_courte_en", libelle: "Description courte (English)", type: "zone", aide: "Optional. If blank, the French value is used." },
    { cle: "description", libelle: "Description détaillée", type: "zone" }, { cle: "description_en", libelle: "Description détaillée (English)", type: "zone", aide: "Optional. If blank, the French value is used." },
    { cle: "technologies", libelle: "Technologies", type: "liste", aide: "Sépare les éléments par des virgules." },
    { cle: "technologies_en", libelle: "Technologies (English)", type: "liste", aide: "Optional. Separate items with commas. If blank, French values are used." },
    { cle: "url_demo", libelle: "Lien de démonstration", type: "url" }, { cle: "url_code", libelle: "Lien du code", type: "url" },
    { cle: "ordre", libelle: "Ordre d’affichage", type: "nombre" }, { cle: "statut", libelle: "Publication", type: "choix", options: etats },
  ] },
  { id: "experiences", libelle: "Expériences", description: "Les informations de dates restent facultatives tant qu’elles ne sont pas confirmées.", titre: ["poste", "organisation"], champs: [
    { cle: "type", libelle: "Type", type: "choix", options: [{ valeur: "experience", libelle: "Expérience" }, { valeur: "formation", libelle: "Formation" }] },
    { cle: "poste", libelle: "Poste ou rôle", requis: true }, { cle: "poste_en", libelle: "Poste ou rôle (English)", aide: "Optional. If blank, the French value is used." },
    { cle: "organisation", libelle: "Organisation", requis: true }, { cle: "organisation_en", libelle: "Organisation (English)", aide: "Optional. If blank, the French value is used." },
    { cle: "description", libelle: "Description", type: "zone" }, { cle: "description_en", libelle: "Description (English)", type: "zone", aide: "Optional. If blank, the French value is used." }, { cle: "debut", libelle: "Date de début", type: "date" },
    { cle: "fin", libelle: "Date de fin", type: "date" }, { cle: "en_cours", libelle: "Cette expérience est en cours", type: "case" },
    { cle: "ordre", libelle: "Ordre d’affichage", type: "nombre" }, { cle: "statut", libelle: "Publication", type: "choix", options: etats },
  ] },
  { id: "liens_sociaux", libelle: "Liens sociaux", description: "Ajoute uniquement des liens vérifiés.", titre: ["plateforme", "libelle"], champs: [
    { cle: "plateforme", libelle: "Plateforme", requis: true }, { cle: "plateforme_en", libelle: "Plateforme (English)", aide: "Optional. If blank, the French value is used." },
    { cle: "libelle", libelle: "Texte du lien", requis: true }, { cle: "libelle_en", libelle: "Texte du lien (English)", aide: "Optional. If blank, the French value is used." },
    { cle: "url", libelle: "Adresse du lien", type: "url", requis: true }, { cle: "ordre", libelle: "Ordre d’affichage", type: "nombre" },
    { cle: "statut", libelle: "Publication", type: "choix", options: etats },
  ] },
  { id: "apparence", libelle: "Apparence", description: "Choisis le mode par défaut. Pour basculer le site vers les contenus de l’Admin, publie d’abord un profil complet et au moins un projet vérifié.", titre: ["theme_initial"], singleton: true, champs: [
    { cle: "theme_initial", libelle: "Mode par défaut", type: "choix", options: [{ valeur: "clair", libelle: "Clair" }, { valeur: "sombre", libelle: "Sombre" }] },
    { cle: "contenu_admin_actif", libelle: "Utiliser les contenus publiés de l’Admin sur le site public", type: "case", aide: "Active cette option après avoir publié et vérifié le profil. Les sections utilisent alors uniquement les contenus publiés dans l’Admin." },
    { cle: "maintenance_active", libelle: "Activer le mode maintenance", type: "case", aide: "Le site public affichera une page de maintenance. L’espace Admin restera accessible." },
  ] },
  { id: "seo", libelle: "SEO", description: "Ces textes seront utilisés dans les aperçus de partage et les résultats de recherche.", titre: ["titre"], singleton: true, champs: [
    { cle: "titre", libelle: "Titre SEO (70 caractères maximum)", maxLength: 70 }, { cle: "titre_en", libelle: "Titre SEO (English, 70 characters maximum)", maxLength: 70, aide: "Optional. If blank, the French value is used." },
    { cle: "description", libelle: "Description SEO (180 caractères maximum)", type: "zone", maxLength: 180 }, { cle: "description_en", libelle: "Description SEO (English, 180 characters maximum)", type: "zone", maxLength: 180, aide: "Optional. If blank, the French value is used." },
    { cle: "image_og_chemin", libelle: "Chemin de l’image de partage" },
  ] },
];

function valeursInitiales(section: typeof sections[number]) {
  const valeurs: Ligne = {};
  for (const champ of section.champs) {
    if (champ.cle === "statut") valeurs[champ.cle] = "brouillon";
    else if (champ.cle === "type") valeurs[champ.cle] = "experience";
    else if (champ.cle === "ordre") valeurs[champ.cle] = 0;
    else if (champ.cle === "theme_initial") valeurs[champ.cle] = "clair";
    else if (champ.cle === "contenu_admin_actif" || champ.cle === "maintenance_active") valeurs[champ.cle] = false;
    else if (champ.cle === "statut_professionnel") valeurs[champ.cle] = "masque";
    else if (["photo_confirmee", "en_cours"].includes(champ.cle)) valeurs[champ.cle] = false;
    else if (champ.type === "liste") valeurs[champ.cle] = "";
    else valeurs[champ.cle] = "";
  }
  return valeurs;
}

function libelleLigne(section: typeof sections[number], ligne: Ligne) {
  return section.titre.map((cle) => ligne[cle]).filter(Boolean).join(" · ") || "Contenu sans titre";
}

function statutValide(statut: unknown): statut is "publie" | "archive" | "brouillon" {
  return statut === "publie" || statut === "archive" || statut === "brouillon";
}

function identifiantProjet(titre: string) {
  return titre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "projet";
}

export function GestionContenu() {
  const [active, setActive] = useState<Section>("profil");
  const section = useMemo(() => sections.find((item) => item.id === active)!, [active]);
  const [lignes, setLignes] = useState<Ligne[]>([]);
  const [form, setForm] = useState<Ligne>(() => valeursInitiales(sections[0]));
  const [edition, setEdition] = useState<string | null>(null);
  const [chargement, setChargement] = useState(true);
  const [enregistrement, setEnregistrement] = useState(false);
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");
  const [fichierCv, setFichierCv] = useState<File | null>(null);
  const [envoiCv, setEnvoiCv] = useState(false);
  const [cvEnAttenteEnregistrement, setCvEnAttenteEnregistrement] = useState(false);

  const charger = useCallback(async () => {
    setChargement(true);
    setErreur("");
    try {
      const response = await fetch(`/api/admin/contenu?section=${active}`, { cache: "no-store" });
      const resultat = await response.json();
      if (!response.ok) throw new Error(resultat.error ?? "Chargement impossible.");
      const chargees = resultat.lignes as Ligne[];
      setLignes(chargees);
      if (section.singleton && chargees[0]) {
        const valeurs = valeursInitiales(section);
        for (const champ of section.champs) {
          const value = chargees[0][champ.cle];
          valeurs[champ.cle] = champ.type === "liste" && Array.isArray(value)
            ? value.join(", ")
            : value ?? valeurs[champ.cle];
        }
        setForm(valeurs);
      }
    } catch (cause) {
      setErreur(cause instanceof Error ? cause.message : "Chargement impossible.");
    } finally {
      setChargement(false);
    }
  }, [active, section]);

  useEffect(() => { void charger(); }, [charger]);
  useEffect(() => {
    setForm(valeursInitiales(section));
    setEdition(null);
    setMessage("");
    setCvEnAttenteEnregistrement(false);
  }, [section]);

  function editer(ligne?: Ligne) {
    if (!ligne) {
      setForm(valeursInitiales(section));
      setEdition(null);
      return;
    }
    const valeurs = valeursInitiales(section);
    for (const champ of section.champs) {
      const value = ligne[champ.cle];
      valeurs[champ.cle] = champ.type === "liste" && Array.isArray(value) ? value.join(", ") : value ?? valeurs[champ.cle];
    }
    setForm(valeurs);
    setEdition(typeof ligne.id === "string" ? ligne.id : null);
    document.getElementById("admin-contenu-formulaire")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function televerserCv() {
    setErreur("");
    setMessage("");
    if (!fichierCv) {
      setErreur("Choisis d’abord ton CV au format PDF.");
      return;
    }
    if (fichierCv.type !== "application/pdf" || fichierCv.size < 8 || fichierCv.size > 6_000_000) {
      setErreur("Choisis un fichier PDF de 6 Mo maximum.");
      return;
    }
    setEnvoiCv(true);
    try {
      const preparation = await fetch("/api/admin/cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "preparer" }),
        cache: "no-store",
      });
      const lien = await preparation.json() as { error?: string; chemin?: string; url?: string };
      if (!preparation.ok) throw new Error(lien.error ?? "Préparation du téléversement impossible.");
      if (typeof lien.url !== "string" || typeof lien.chemin !== "string") {
        throw new Error("La préparation du téléversement a renvoyé une réponse invalide.");
      }

      const televersement = await fetch(lien.url, {
        method: "PUT",
        headers: { "Content-Type": "application/pdf" },
        body: fichierCv,
      });
      if (!televersement.ok) throw new Error("Le téléversement vers le stockage privé a échoué.");

      const validation = await fetch("/api/admin/cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "valider", chemin: lien.chemin }),
        cache: "no-store",
      });
      const resultat = await validation.json() as { error?: string; chemin?: string };
      if (!validation.ok) throw new Error(resultat.error ?? "Validation du CV impossible.");
      if (typeof resultat.chemin !== "string") {
        throw new Error("La validation du CV a renvoyé une réponse invalide.");
      }

      setForm((ancien) => ({ ...ancien, cv_chemin: resultat.chemin }));
      setCvEnAttenteEnregistrement(true);
      setFichierCv(null);
      const input = document.getElementById("contenu-profil-cv_chemin") as HTMLInputElement | null;
      if (input) input.value = "";
      setMessage("CV téléversé et vérifié dans l’espace privé. Enregistre le profil pour l’associer; le téléchargement dépendra de sa publication.");
    } catch (cause) {
      setErreur(cause instanceof Error ? cause.message : "Envoi du CV impossible.");
    } finally {
      setEnvoiCv(false);
    }
  }

  async function enregistrer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErreur("");
    setMessage("");
    setEnregistrement(true);
    const valeurs: Ligne = {};
    for (const champ of section.champs) {
      const value = form[champ.cle];
      if (champ.type === "liste") valeurs[champ.cle] = typeof value === "string" ? value.split(",").map((part) => part.trim()).filter(Boolean) : [];
      else if (champ.type === "nombre") valeurs[champ.cle] = value === "" || value == null ? null : Number(value);
      else valeurs[champ.cle] = value;
    }
    if (active === "projets" && !edition) {
      const base = identifiantProjet(String(valeurs.titre ?? ""));
      let identifiant = base;
      let numero = 2;
      while (lignes.some((ligne) => ligne.slug === identifiant)) identifiant = `${base}-${numero++}`;
      valeurs.slug = identifiant;
      if (!valeurs.ordre) valeurs.ordre = Math.max(0, ...lignes.map((ligne) => Number(ligne.ordre) || 0)) + 1;
    }
    try {
      const response = await fetch("/api/admin/contenu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: active, id: edition ?? undefined, valeurs }),
      });
      const resultat = await response.json();
      if (!response.ok) throw new Error(resultat.error ?? "Enregistrement impossible.");
      setMessage("Modifications enregistrées.");
      if (active === "profil") setCvEnAttenteEnregistrement(false);
      setForm(valeursInitiales(section));
      setEdition(null);
      await charger();
    } catch (cause) {
      setErreur(cause instanceof Error ? cause.message : "Enregistrement impossible.");
    } finally {
      setEnregistrement(false);
    }
  }

  async function supprimer(ligne: Ligne) {
    if (!ligne.id || !window.confirm(`Supprimer « ${libelleLigne(section, ligne)} » ? Cette action est définitive.`)) return;
    setErreur("");
    setMessage("");
    try {
      const response = await fetch("/api/admin/contenu", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ section: active, id: ligne.id }) });
      const resultat = await response.json();
      if (!response.ok) throw new Error(resultat.error ?? "Suppression impossible.");
      setMessage("Contenu supprimé.");
      if (edition === ligne.id) editer();
      await charger();
    } catch (cause) {
      setErreur(cause instanceof Error ? cause.message : "Suppression impossible.");
    }
  }

  return (
    <main className="min-h-screen bg-fond-clair px-4 py-8 text-texte-principal md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link href="/" className="text-petit text-accent underline underline-offset-4">Abdoulaye Biaye · Portfolio</Link>
            <h1 className="mt-2 text-titre-1">Contenu du portfolio</h1>
            <p className="mt-2 max-w-2xl text-corps text-texte-secondaire">Saisis les contenus en français. La version anglaise reprendra le même texte si aucune traduction anglaise n’est enregistrée.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin" className="inline-flex h-12 items-center gap-2 rounded-champ border-2 border-principale px-5 font-medium transition-colors duration-200 hover:bg-secondaire"><Image size={17} aria-hidden="true" />Médiathèque</Link>
            <Link href="/admin/ressources" className="inline-flex h-12 items-center rounded-champ border-2 border-principale px-5 font-medium transition-colors duration-200 hover:bg-secondaire">Ressources & certifications</Link>
            <form action="/api/admin/auth/logout" method="post"><button type="submit" className="h-12 rounded-champ border-2 border-principale px-5 font-medium transition-colors duration-200 hover:bg-secondaire">Déconnexion</button></form>
          </div>
        </header>

        <nav aria-label="Sections de contenu" className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {sections.map((item) => <button key={item.id} type="button" onClick={() => setActive(item.id)} aria-current={active === item.id ? "page" : undefined} className={`min-h-11 rounded-champ px-4 text-petit font-medium transition-colors duration-200 ${active === item.id ? "bg-accent text-white" : "border border-gris-moyen bg-white text-texte-principal hover:bg-secondaire"}`}>{item.libelle}</button>)}
        </nav>

        <div className="mb-6">
          <h2 className="text-titre-2">{section.libelle}</h2>
          <p className="mt-2 max-w-3xl text-corps text-texte-secondaire">{section.description}</p>
        </div>

        {erreur && <p className="mb-5 flex items-start gap-2 rounded-xl border border-erreur bg-white p-4 text-petit text-erreur" role="alert"><AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />{erreur}</p>}
        {message && <p className="mb-5 flex items-start gap-2 rounded-xl border border-succes bg-white p-4 text-petit text-texte-principal" role="status"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-succes" aria-hidden="true" />{message}</p>}

        {active === "profil" && <p className="mb-5 rounded-xl border border-gris-clair bg-white p-4 text-petit text-texte-secondaire">Pour afficher le bouton « Télécharger mon CV », téléverse le PDF, choisis « Publié » pour le profil puis enregistre le profil. La mise à jour du site peut prendre quelques minutes.</p>}

        {active === "projets" && <ListeProjets projets={lignes} chargement={chargement} onModifier={editer} onSupprimer={(ligne) => void supprimer(ligne)} onActualiser={() => void charger()} onAjouter={() => { editer(); document.getElementById("admin-contenu-formulaire")?.scrollIntoView({ behavior: "smooth", block: "start" }); }} />}

        <section className="mb-8 rounded-carte border border-gris-clair bg-white p-5 shadow-sm md:p-8" aria-labelledby="admin-contenu-formulaire">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h3 id="admin-contenu-formulaire" className="scroll-mt-5 text-titre-3">{active === "projets" ? (edition ? "Modifier le projet" : "Ajouter un projet") : edition ? "Modifier le contenu" : section.singleton && lignes.length ? "Mettre à jour" : "Ajouter un contenu"}</h3>
            {section.singleton && lignes.length > 0 && <button type="button" onClick={() => editer(lignes[0])} className="text-petit text-accent underline underline-offset-4">Charger les valeurs enregistrées</button>}
          </div>
          <form onSubmit={(event) => void enregistrer(event)} className="grid gap-x-6 gap-y-5 md:grid-cols-2">
            {section.champs.filter((champ) => !champ.cle.endsWith("_en") && !(active === "projets" && champ.cle === "slug")).map((champ) => {
              const id = `contenu-${active}-${champ.cle}`;
              const commun = "mt-2 min-h-12 w-full rounded-xl border border-gris-moyen bg-white px-4 text-corps text-texte-principal";
              if (champ.type === "case") return <label key={champ.cle} htmlFor={id} className="flex min-h-12 items-center gap-3 md:col-span-2"><input id={id} type="checkbox" checked={Boolean(form[champ.cle])} onChange={(event) => setForm((old) => ({ ...old, [champ.cle]: event.target.checked }))} className="h-5 w-5 accent-accent" /><span>{champ.libelle}</span></label>;
              return <div key={champ.cle} className={champ.type === "zone" || champ.type === "fichier" ? "md:col-span-2" : ""}>
                <label htmlFor={id} className="text-corps">{active === "projets" && champ.cle === "ordre" ? "Position sur le site" : champ.libelle}{champ.requis ? " *" : ""}</label>
                {champ.type === "zone" ? <textarea id={id} required={champ.requis && (active !== "profil" || form.statut === "publie")} maxLength={champ.maxLength} value={String(form[champ.cle] ?? "")} onChange={(event) => setForm((old) => ({ ...old, [champ.cle]: event.target.value }))} className={`${commun} min-h-28 py-3`} />
                  : champ.type === "fichier" ? <div className="mt-2 grid gap-3 sm:grid-cols-[1fr_auto]"><input id={id} type="file" accept="application/pdf,.pdf" onChange={(event) => setFichierCv(event.target.files?.[0] ?? null)} className={`${commun} mt-0 py-2 file:mr-3 file:rounded-champ file:border-0 file:bg-secondaire file:px-4 file:py-2`} /><button type="button" onClick={() => void televerserCv()} disabled={envoiCv || !fichierCv} className="inline-flex h-12 items-center justify-center gap-2 rounded-champ bg-accent px-5 font-medium text-white transition-colors hover:bg-accent-survol disabled:cursor-not-allowed disabled:bg-gris-clair disabled:text-gris-moyen"><Upload size={17} aria-hidden="true" />{envoiCv ? "Envoi…" : "Téléverser le CV"}</button><p className="text-petit text-texte-secondaire sm:col-span-2" role="status">{fichierCv ? `PDF sélectionné : ${fichierCv.name} (${(fichierCv.size / 1_000_000).toFixed(2)} Mo).` : cvEnAttenteEnregistrement ? "Nouveau CV téléversé dans le stockage privé, en attente d’enregistrement du profil." : form[champ.cle] ? "Un CV est associé au profil enregistré." : "Aucun CV associé pour le moment."} {champ.aide}</p></div>
                  : champ.type === "choix" ? <select id={id} required={champ.requis} value={String(form[champ.cle] ?? "")} onChange={(event) => setForm((old) => ({ ...old, [champ.cle]: event.target.value }))} className={commun}>{champ.options?.map((option) => <option key={option.valeur} value={option.valeur}>{option.libelle}</option>)}</select>
                    : <input id={id} type={champ.type === "nombre" ? "number" : champ.type === "liste" ? "text" : champ.type ?? "text"} required={champ.requis && (active !== "profil" || form.statut === "publie")} min={champ.cle === "niveau" ? 1 : undefined} max={champ.cle === "niveau" ? 5 : undefined} maxLength={champ.maxLength} value={String(form[champ.cle] ?? "")} onChange={(event) => setForm((old) => ({ ...old, [champ.cle]: event.target.value }))} className={commun} />}
                {active === "projets" && champ.cle === "ordre" ? <p className="mt-1 text-petit text-texte-secondaire">Les petits nombres apparaissent en premier. Laisse 0 pour placer un nouveau projet à la fin.</p> : champ.aide && <p className="mt-1 text-petit text-texte-secondaire">{champ.aide}</p>}
              </div>;
            })}
            <div className="flex flex-wrap gap-3 md:col-span-2">
              <button type="submit" disabled={enregistrement} className="inline-flex h-12 items-center gap-2 rounded-champ bg-accent px-6 font-medium text-white transition-colors duration-200 hover:bg-accent-survol disabled:cursor-not-allowed disabled:bg-gris-clair disabled:text-gris-moyen"><Save size={17} aria-hidden="true" />{enregistrement ? "Enregistrement…" : edition ? "Enregistrer les changements" : "Enregistrer"}</button>
              {!section.singleton && <button type="button" onClick={() => editer()} className="inline-flex h-12 items-center gap-2 rounded-champ border-2 border-principale px-5 font-medium transition-colors duration-200 hover:bg-secondaire"><Plus size={17} aria-hidden="true" />Nouveau</button>}
            </div>
          </form>
        </section>

        {!section.singleton && active !== "projets" && <section aria-labelledby="contenus-enregistres">
          <div className="mb-4 flex items-center justify-between gap-4"><h3 id="contenus-enregistres" className="text-titre-3">Contenus enregistrés</h3><button type="button" onClick={() => void charger()} className="text-petit text-accent underline underline-offset-4">Actualiser</button></div>
          {chargement ? <p className="py-6 text-corps text-texte-secondaire">Chargement…</p> : lignes.length === 0 ? <p className="rounded-carte border border-dashed border-gris-moyen bg-white p-6 text-corps text-texte-secondaire">Aucun contenu pour le moment.</p> :
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{lignes.map((ligne, index) => <article key={String(ligne.id ?? index)} className="rounded-carte border border-gris-clair bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3"><h4 className="font-medium">{libelleLigne(section, ligne)}</h4>{statutValide(ligne.statut) && <span className="rounded-pilule bg-secondaire px-3 py-1 text-petit">{ligne.statut === "publie" ? "Publié" : ligne.statut === "archive" ? "Archivé" : "Brouillon"}</span>}</div>
              <div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={() => editer(ligne)} className="inline-flex h-10 items-center gap-2 rounded-champ border border-gris-moyen px-4 text-petit hover:bg-secondaire"><Pencil size={15} aria-hidden="true" />Modifier</button><button type="button" onClick={() => void supprimer(ligne)} className="inline-flex h-10 items-center gap-2 rounded-champ border border-erreur px-4 text-petit text-erreur hover:bg-secondaire"><Trash2 size={15} aria-hidden="true" />Supprimer</button></div>
            </article>)}</div>}
        </section>}
      </div>
    </main>
  );
}
