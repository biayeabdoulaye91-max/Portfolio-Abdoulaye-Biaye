"use client";

import { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";

type Projet = Record<string, unknown> & { id?: string };
type Props = {
  projets: Projet[];
  chargement: boolean;
  onModifier: (projet: Projet) => void;
  onSupprimer: (projet: Projet) => void;
  onAjouter: () => void;
  onActualiser: () => void;
};

const statuts = [
  { valeur: "publie", libelle: "Publié", couleur: "bg-green-100 text-green-800" },
  { valeur: "brouillon", libelle: "Brouillon", couleur: "bg-amber-100 text-amber-900" },
  { valeur: "archive", libelle: "Archivé", couleur: "bg-slate-100 text-slate-700" },
];

export function ListeProjets({ projets, chargement, onModifier, onSupprimer, onAjouter, onActualiser }: Props) {
  const [recherche, setRecherche] = useState("");
  const [filtre, setFiltre] = useState("tous");
  const visibles = useMemo(() => {
    const terme = recherche.trim().toLocaleLowerCase("fr");
    return projets.filter((projet) => {
      const texte = [projet.titre, projet.description_courte, ...(Array.isArray(projet.technologies) ? projet.technologies : [])].join(" ").toLocaleLowerCase("fr");
      return (filtre === "tous" || projet.statut === filtre) && (!terme || texte.includes(terme));
    }).sort((a, b) => Number(a.ordre ?? 0) - Number(b.ordre ?? 0));
  }, [projets, recherche, filtre]);

  return <section className="mb-8" aria-labelledby="liste-projets-titre">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div><h3 id="liste-projets-titre" className="text-titre-3">Mes projets</h3><p className="mt-1 text-petit text-texte-secondaire">{projets.length} projet{projets.length !== 1 ? "s" : ""} enregistré{projets.length !== 1 ? "s" : ""}</p></div>
      <div className="flex flex-wrap items-center gap-3"><button type="button" onClick={onActualiser} className="text-petit text-accent underline underline-offset-4">Actualiser</button><button type="button" onClick={onAjouter} className="inline-flex h-11 items-center gap-2 rounded-champ bg-accent px-5 font-medium text-white hover:bg-accent-survol"><Plus size={17} aria-hidden="true" />Ajouter un projet</button></div>
    </div>
    <div className="mb-4 flex flex-wrap gap-2" aria-label="Filtrer par statut">
      {[{ valeur: "tous", libelle: "Tous" }, ...statuts].map((statut) => <button key={statut.valeur} type="button" aria-pressed={filtre === statut.valeur} onClick={() => setFiltre(statut.valeur)} className={`rounded-pilule border px-4 py-2 text-petit transition-colors ${filtre === statut.valeur ? "border-accent bg-accent text-white" : "border-gris-moyen bg-white hover:bg-secondaire"}`}>{statut.libelle} ({statut.valeur === "tous" ? projets.length : projets.filter((p) => p.statut === statut.valeur).length})</button>)}
    </div>
    <label className="mb-5 flex items-center gap-3 rounded-xl border border-gris-moyen bg-white px-4 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent"><Search size={18} className="shrink-0 text-texte-secondaire" aria-hidden="true" /><span className="sr-only">Rechercher un projet</span><input type="search" value={recherche} onChange={(event) => setRecherche(event.target.value)} placeholder="Rechercher un titre ou une technologie…" className="min-h-12 w-full bg-transparent text-corps outline-none" /></label>
    {chargement ? <p role="status" className="py-6 text-texte-secondaire">Chargement…</p> : visibles.length === 0 ? <p className="rounded-carte border border-dashed border-gris-moyen bg-white p-6 text-texte-secondaire">{projets.length ? "Aucun projet ne correspond à ces filtres." : "Aucun projet enregistré pour le moment."}</p> :
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{visibles.map((projet, index) => {
        const statut = statuts.find((item) => item.valeur === projet.statut);
        const technologies = Array.isArray(projet.technologies) ? projet.technologies : [];
        return <article key={String(projet.id ?? index)} className="flex flex-col rounded-carte border border-gris-clair bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-2"><h4 className="font-semibold">{String(projet.titre || "Projet sans titre")}</h4>{statut && <span className={`shrink-0 rounded-pilule px-3 py-1 text-petit ${statut.couleur}`}>{statut.libelle}</span>}</div>
          {Boolean(projet.description_courte) && <p className="mt-3 text-petit text-texte-secondaire">{String(projet.description_courte)}</p>}
          {technologies.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{technologies.map((tech, i) => <span key={i} className="rounded-pilule bg-secondaire px-3 py-1 text-petit">{String(tech)}</span>)}</div>}
          <div className="mt-auto flex flex-wrap gap-3 pt-5"><button type="button" onClick={() => onModifier(projet)} className="inline-flex h-10 items-center gap-2 rounded-champ border border-gris-moyen px-4 text-petit hover:bg-secondaire"><Pencil size={15} aria-hidden="true" />Modifier</button><button type="button" onClick={() => onSupprimer(projet)} className="inline-flex h-10 items-center gap-2 rounded-champ border border-erreur px-4 text-petit text-erreur hover:bg-secondaire"><Trash2 size={15} aria-hidden="true" />Supprimer</button></div>
        </article>;
      })}</div>}
  </section>;
}
