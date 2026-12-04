"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircle, BarChart3, CheckCircle2, ImagePlus, LogOut, Send, Trash2 } from "lucide-react";
import Link from "next/link";

type Emplacement = "profil" | "welcome" | "ina-store" | "trouve-ton-activite" | `projet-${string}`;
type ProjetAdmin = { slug: string; titre: string };
type Media = {
  id: string;
  emplacement: Emplacement;
  nom_fichier: string;
  texte_alternatif: string;
  type_mime: string;
  statut: "brouillon" | "publie";
  cree_le: string;
  apercu: string | null;
};

const emplacements: { valeur: Emplacement; label: string }[] = [
  { valeur: "profil", label: "Photo de profil" },
  { valeur: "welcome", label: "Projet Welcome" },
  { valeur: "ina-store", label: "Projet INA Store" },
  { valeur: "trouve-ton-activite", label: "Projet Trouve ton activité" },
];

export function GestionMedias() {
  const [medias, setMedias] = useState<Media[]>([]);
  const [projets, setProjets] = useState<ProjetAdmin[]>([]);
  const [emplacement, setEmplacement] = useState<string>("profil");
  const [alt, setAlt] = useState("");
  const [fichier, setFichier] = useState<File | null>(null);
  const [chargement, setChargement] = useState(true);
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState("");
  const [message, setMessage] = useState("");

  const chargerMedias = useCallback(async () => {
    setChargement(true);
    try {
      const reponse = await fetch("/api/admin/medias", { cache: "no-store" });
      const resultat = await reponse.json();
      if (!reponse.ok) throw new Error(resultat.error ?? "Chargement impossible.");
      setMedias(resultat.medias as Media[]);
    } catch (cause) {
      setErreur(cause instanceof Error ? cause.message : "Chargement impossible.");
    } finally {
      setChargement(false);
    }
  }, []);

  useEffect(() => {
    void chargerMedias();
    void fetch("/api/admin/contenu?section=projets", { cache: "no-store" })
      .then(async (reponse) => {
        if (!reponse.ok) return;
        const resultat = await reponse.json();
        setProjets(Array.isArray(resultat.lignes) ? resultat.lignes : []);
      })
      .catch(() => undefined);
  }, [chargerMedias]);

  function libelleEmplacement(valeur: string) {
    const fixe = emplacements.find((item) => item.valeur === valeur);
    if (fixe) return fixe.label;
    const slug = valeur.startsWith("projet-") ? valeur.slice("projet-".length) : "";
    const projet = projets.find((item) => item.slug === slug);
    return projet ? `Projet : ${projet.titre}` : valeur;
  }

  async function ajouterImage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErreur("");
    setMessage("");
    if (!fichier) {
      setErreur("Choisis d’abord une image.");
      return;
    }
    if (fichier.size > 300 * 1024) {
      setErreur("L’image doit peser 300 Ko maximum.");
      return;
    }
    setEnvoi(true);
    try {
      const donnees = new FormData();
      donnees.set("fichier", fichier);
      donnees.set("emplacement", emplacement);
      donnees.set("texte_alternatif", alt);
      const reponse = await fetch("/api/admin/medias", { method: "POST", body: donnees });
      const resultat = await reponse.json();
      if (!reponse.ok) throw new Error(resultat.error ?? "Ajout impossible.");
      setFichier(null);
      setAlt("");
      const input = document.getElementById("media-fichier") as HTMLInputElement | null;
      if (input) input.value = "";
      setMessage("Image ajoutée en brouillon. Vérifie-la avant de la publier.");
      await chargerMedias();
    } catch (cause) {
      setErreur(cause instanceof Error ? cause.message : "Ajout impossible.");
    } finally {
      setEnvoi(false);
    }
  }

  async function publier(media: Media) {
    const label = libelleEmplacement(media.emplacement);
    if (!window.confirm(`Publier cette image pour « ${label} » ? Cela remplacera l’image actuellement publiée à cet emplacement.`)) return;
    setErreur("");
    setMessage("");
    try {
      const reponse = await fetch(`/api/admin/medias/${media.id}/publier`, { method: "POST" });
      const resultat = await reponse.json();
      if (!reponse.ok) throw new Error(resultat.error ?? "Publication impossible.");
      setMessage(resultat.ancienFichierRetire === false
        ? "Image publiée. L’ancienne image n’a pas pu être retirée du stockage."
        : "Image publiée sur le portfolio.");
      await chargerMedias();
    } catch (cause) {
      setErreur(cause instanceof Error ? cause.message : "Publication impossible.");
    }
  }

  async function supprimer(media: Media) {
    if (!window.confirm("Supprimer cette image en brouillon ? Cette action est définitive.")) return;
    setErreur("");
    try {
      const reponse = await fetch(`/api/admin/medias/${media.id}`, { method: "DELETE" });
      const resultat = await reponse.json();
      if (!reponse.ok) throw new Error(resultat.error ?? "Suppression impossible.");
      setMessage("Brouillon supprimé.");
      await chargerMedias();
    } catch (cause) {
      setErreur(cause instanceof Error ? cause.message : "Suppression impossible.");
    }
  }

  async function deconnecter() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    window.location.assign("/admin/login");
  }

  return (
    <main className="min-h-screen bg-fond-clair px-4 py-8 text-texte-principal md:px-8 md:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-petit font-medium text-accent">Abdoulaye Biaye · Portfolio</p>
            <h1 className="mt-2 text-titre-1">Médiathèque</h1>
            <p className="mt-2 text-corps text-texte-secondaire">Ajoute tes photos et captures, puis publie-les après vérification.</p>
          </div>
          <div className="flex flex-wrap gap-3">
          <Link href="/admin/statistiques" className="inline-flex h-12 items-center gap-2 rounded-champ border-2 border-principale px-5 font-medium transition-colors duration-200 hover:bg-secondaire focus-visible:outline-2 focus-visible:outline-accent"><BarChart3 size={18} aria-hidden="true" />Statistiques des visites</Link>
          <Link href="/admin/messages" className="inline-flex h-12 items-center gap-2 rounded-champ border-2 border-principale px-5 font-medium transition-colors duration-200 hover:bg-secondaire focus-visible:outline-2 focus-visible:outline-accent">Messages</Link>
          <Link href="/admin/ressources" className="inline-flex h-12 items-center rounded-champ border-2 border-principale px-5 font-medium transition-colors duration-200 hover:bg-secondaire">Ressources & certifications</Link>
          <Link href="/admin/contenu" className="inline-flex h-12 items-center rounded-champ border-2 border-principale px-5 font-medium transition-colors duration-200 hover:bg-secondaire">Gérer le contenu</Link>
          <button type="button" onClick={deconnecter} className="inline-flex h-12 items-center gap-2 rounded-champ border-2 border-principale px-5 font-medium transition-colors duration-200 hover:bg-secondaire focus-visible:outline-2 focus-visible:outline-accent">
            <LogOut size={18} aria-hidden="true" /> Déconnexion
          </button>
          </div>
        </header>

        <section className="mb-10 rounded-carte border border-gris-clair bg-white p-6 shadow-sm md:p-8" aria-labelledby="ajout-photo-titre">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondaire text-accent" aria-hidden="true"><ImagePlus size={22} /></span>
            <div>
              <h2 id="ajout-photo-titre" className="text-titre-3">Ajouter une image</h2>
              <p className="text-petit text-texte-secondaire">JPG, PNG ou WebP · 300 Ko maximum</p>
            </div>
          </div>

          <form onSubmit={ajouterImage} className="grid gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="media-emplacement" className="text-corps">Emplacement</label>
              <select id="media-emplacement" value={emplacement} onChange={(event) => setEmplacement(event.target.value)} className="h-12 rounded-xl border border-gris-moyen bg-white px-4">
                {emplacements.map((item) => <option key={item.valeur} value={item.valeur}>{item.label}</option>)}
                {projets.map((projet) => <option key={projet.slug} value={`projet-${projet.slug}`}>Projet : {projet.titre}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="media-fichier" className="text-corps">Fichier image</label>
              <input id="media-fichier" type="file" accept="image/jpeg,image/png,image/webp" required onChange={(event) => setFichier(event.target.files?.[0] ?? null)} className="min-h-12 w-full rounded-xl border border-gris-moyen bg-white px-3 py-2 file:mr-3 file:rounded-champ file:border-0 file:bg-secondaire file:px-4 file:py-2 file:text-texte-principal" />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="media-alt" className="text-corps">Description de l’image (texte alternatif)</label>
              <input id="media-alt" type="text" required minLength={3} maxLength={250} value={alt} onChange={(event) => setAlt(event.target.value)} placeholder="Décris simplement ce que montre l’image" className="h-12 rounded-xl border border-gris-moyen bg-white px-4" />
            </div>
            {fichier && <p className="text-petit text-texte-secondaire md:col-span-2">{fichier.name} · {(fichier.size / 1024).toFixed(0)} Ko</p>}
            <div className="md:col-span-2">
              <button type="submit" disabled={envoi} className="inline-flex h-12 items-center justify-center gap-2 rounded-champ bg-accent px-6 font-medium text-white transition-colors duration-200 hover:bg-accent-survol disabled:cursor-not-allowed disabled:bg-gris-clair disabled:text-gris-moyen">
                <ImagePlus size={18} aria-hidden="true" />{envoi ? "Ajout en cours…" : "Ajouter en brouillon"}
              </button>
            </div>
          </form>
        </section>

        {erreur && <p className="mb-6 flex items-start gap-2 rounded-xl border border-erreur bg-white p-4 text-petit text-erreur" role="alert"><AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />{erreur}</p>}
        {message && <p className="mb-6 flex items-start gap-2 rounded-xl border border-succes bg-white p-4 text-petit text-texte-principal" role="status"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-succes" aria-hidden="true" />{message}</p>}

        <section aria-labelledby="images-titre">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 id="images-titre" className="text-titre-2">Images du portfolio</h2>
              <p className="mt-1 text-petit text-texte-secondaire">Les brouillons ne sont pas visibles sur le site public.</p>
            </div>
            <button type="button" onClick={() => void chargerMedias()} className="rounded-champ px-4 py-2 text-petit text-accent underline underline-offset-4">Actualiser</button>
          </div>

          {chargement ? <p className="py-8 text-corps text-texte-secondaire">Chargement des images…</p> : medias.length === 0 ? (
            <div className="rounded-carte border border-dashed border-gris-moyen bg-white p-8 text-center text-corps text-texte-secondaire">Aucune image pour le moment. Ajoute une photo ou une capture pour commencer.</div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {medias.map((media) => (
                <article key={media.id} className="overflow-hidden rounded-carte border border-gris-clair bg-white shadow-sm">
                  <div className={`relative w-full overflow-hidden bg-secondaire ${media.emplacement === "profil" ? "aspect-square" : "aspect-video"}`}>
                    {media.apercu && <img src={media.apercu} alt={media.texte_alternatif} className="h-full w-full object-cover" />}
                  </div>
                  <div className="flex flex-col gap-3 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate font-medium">{libelleEmplacement(media.emplacement)}</h3>
                        <p className="mt-1 truncate text-petit text-texte-secondaire">{media.nom_fichier}</p>
                      </div>
                      <span className={`shrink-0 rounded-pilule px-3 py-1 text-petit ${media.statut === "publie" ? "bg-secondaire text-texte-principal" : "bg-gris-clair text-texte-secondaire"}`}>
                        {media.statut === "publie" ? "Publié" : "Brouillon"}
                      </span>
                    </div>
                    <p className="line-clamp-2 text-petit text-texte-secondaire">{media.texte_alternatif}</p>
                    <div className="flex flex-wrap gap-3 pt-1">
                      {media.statut === "brouillon" && <button type="button" onClick={() => void publier(media)} className="inline-flex h-10 items-center gap-2 rounded-champ bg-accent px-4 text-petit font-medium text-white transition-colors duration-200 hover:bg-accent-survol"><Send size={15} aria-hidden="true" />Publier</button>}
                      {media.statut === "brouillon" && <button type="button" onClick={() => void supprimer(media)} aria-label={`Supprimer ${media.nom_fichier}`} className="inline-flex h-10 items-center gap-2 rounded-champ border border-gris-moyen px-4 text-petit text-texte-principal transition-colors duration-200 hover:bg-secondaire"><Trash2 size={15} aria-hidden="true" />Supprimer</button>}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
