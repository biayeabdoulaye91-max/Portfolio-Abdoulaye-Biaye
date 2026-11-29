"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { cn } from "@/lib/utils";

type LienNavigation = {
  label: string;
  href: string;
};

// Liens provisoires (temporaire) — remplacés par le vrai contenu plus tard
const liensParDefaut: LienNavigation[] = [
  { label: "Projets", href: "#projets" },
  { label: "À propos", href: "#a-propos" },
  { label: "Contact", href: "#contact" },
];

type BarreNavigationProps = {
  liens?: LienNavigation[];
};

// Barre de navigation fixe en haut (REGLES_DESIGN.md §5) : logo à gauche, liens à droite
// Sur mobile : bouton burger qui ouvre un panneau simple
export function BarreNavigation({ liens = liensParDefaut }: BarreNavigationProps) {
  const [menuOuvert, setMenuOuvert] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-gris-clair bg-fond-clair/95 backdrop-blur-sm">
      <Conteneur as="nav" className="flex h-16 items-center justify-between">
        {/* Logo à gauche */}
        <a href="/" className="flex items-center" aria-label="Accueil — Abdoulaye Biaye">
          <Logo />
        </a>

        {/* Liens de navigation (ordinateur) */}
        <ul className="hidden items-center gap-8 md:flex">
          {liens.map((lien) => (
            <li key={lien.href}>
              <a
                href={lien.href}
                className="text-corps text-texte-principal transition-colors duration-200 hover:text-accent"
              >
                {lien.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Bouton menu burger (mobile) */}
        <button
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center rounded-pilule text-texte-principal md:hidden"
          onClick={() => setMenuOuvert((ouvert) => !ouvert)}
          aria-expanded={menuOuvert}
          aria-controls="menu-mobile"
          aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {menuOuvert ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Conteneur>

      {/* Panneau menu mobile */}
      {menuOuvert && (
        <div
          id="menu-mobile"
          className="border-t border-gris-clair bg-fond-clair md:hidden"
        >
          <Conteneur as="nav">
            <ul className="flex flex-col gap-2 py-4">
              {liens.map((lien) => (
                <li key={lien.href}>
                  <a
                    href={lien.href}
                    className="block rounded-champ px-4 py-3 text-corps text-texte-principal transition-colors duration-200 hover:bg-secondaire"
                    onClick={() => setMenuOuvert(false)}
                  >
                    {lien.label}
                  </a>
                </li>
              ))}
            </ul>
          </Conteneur>
        </div>
      )}
    </header>
  );
}
