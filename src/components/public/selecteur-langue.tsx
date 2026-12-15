"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cheminAutreLangue, type Langue } from "@/lib/localisation";

export function SelecteurLangue({ langue }: { langue: Langue }) {
  const chemin = usePathname();
  const pathname = chemin ?? "/";
  // La langue affichée par la page est la source de vérité pour l’état actif.
  // Le chemin sert uniquement à construire le lien vers l’autre version.
  const langueActive = langue;
  const autreChemin = cheminAutreLangue(pathname, langueActive);
  const libelleGroupe = langueActive === "en" ? "Language" : "Langue";

  return (
    <div role="group" aria-label={libelleGroupe} className="flex shrink-0 items-center gap-1 text-petit">
      {langueActive === "fr" ? (
        <>
          <span aria-current="page" className="rounded-pilule bg-accent/10 px-2 py-2 font-medium text-accent dark:bg-accent-logo/15 dark:text-accent-logo">
            <span className="sr-only">Français</span>
            <span aria-hidden="true">FR</span>
          </span>
          <Link
            href={autreChemin}
            hrefLang="en"
            aria-label="English"
            className="rounded-pilule px-2 py-2 text-texte-secondaire transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-texte-sur-sombre dark:hover:text-accent-logo"
          >
            ENG
          </Link>
        </>
      ) : (
        <>
          <Link
            href={autreChemin}
            hrefLang="fr"
            aria-label="Français"
            className="rounded-pilule px-2 py-2 text-texte-secondaire transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-texte-sur-sombre dark:hover:text-accent-logo"
          >
            FR
          </Link>
          <span aria-current="page" className="rounded-pilule bg-accent/10 px-2 py-2 font-medium text-accent dark:bg-accent-logo/15 dark:text-accent-logo">
            <span className="sr-only">English</span>
            <span aria-hidden="true">ENG</span>
          </span>
        </>
      )}
    </div>
  );
}
