"use client";

import { useState } from "react";
import { Pause, Play, Sparkles } from "lucide-react";
import type { Langue } from "@/lib/localisation";

export function BandeCompetences({ langue = "fr" }: { langue?: Langue }) {
  const [pause, setPause] = useState(false);
  const sujets = langue === "en"
    ? ["Graphic design", "Video editing", "Digital marketing", "Community management", "Agile project management", "Office software"]
    : ["Design graphique", "Montage vidéo", "Marketing digital", "Community management", "Gestion de projet agile", "Bureautique"];

  return (
    <div className="bande-competences flex items-center gap-3 overflow-hidden border-y border-gris-clair bg-white py-4 dark:bg-fond-sombre">
      <div className="min-w-0 flex-1 overflow-hidden">
      <div className="bande-competences-piste flex w-max" style={{ animationPlayState: pause ? "paused" : undefined }}>
        {[0, 1].map((copie) => (
          <ul key={copie} aria-hidden={copie === 1 ? true : undefined} aria-label={copie === 0 ? (langue === "en" ? "Areas of expertise" : "Domaines de compétence") : undefined} className={`bande-competences-liste flex shrink-0 items-center gap-8 pr-8 ${copie === 1 ? "bande-competences-copie" : ""}`}>
            {sujets.map((sujet) => <li key={sujet} className="flex items-center gap-8 whitespace-nowrap text-corps font-medium text-texte-principal"><Sparkles size={16} className="shrink-0 text-accent" aria-hidden="true" />{sujet}</li>)}
          </ul>
        ))}
      </div>
      </div>
      <button type="button" onClick={() => setPause(!pause)} aria-pressed={pause} aria-label={pause ? (langue === "en" ? "Resume scrolling" : "Reprendre le défilement") : (langue === "en" ? "Pause scrolling" : "Mettre le défilement en pause")} className="mr-4 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gris-moyen text-texte-principal hover:bg-secondaire motion-reduce:hidden">
        {pause ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}
