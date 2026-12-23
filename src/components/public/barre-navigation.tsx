"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";
import type { Langue } from "@/lib/localisation";

type ThemeInitial = "clair" | "sombre";

type LienNavigation = {
  label: string;
  href: string;
};

// Liens provisoires (temporaire) — remplacés par le vrai contenu plus tard
const liensParDefaut: LienNavigation[] = [
  { label: "Projets", href: "#projets" },
  { label: "À propos", href: "#a-propos" },
  { label: "CV", href: "/#cv" },
  { label: "Contact", href: "#contact" },
];

const liensParDefautEn: LienNavigation[] = [
  { label: "Projects", href: "#projets" },
  { label: "About", href: "#a-propos" },
  { label: "CV", href: "/en#cv" },
  { label: "Contact", href: "#contact" },
];

type BarreNavigationProps = {
  liens?: LienNavigation[];
  langue?: Langue;
};

// Barre de navigation fixe en haut (REGLES_DESIGN.md §5) : logo à gauche, liens à droite
// Sur mobile : bouton burger qui ouvre un panneau simple
export function BarreNavigation({ liens, langue = "fr" }: BarreNavigationProps) {
  const liensAffiches = liens ?? (langue === "en" ? liensParDefautEn : liensParDefaut);
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [theme, setTheme] = useState<ThemeInitial>("clair");

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    const initial: ThemeInitial = saved === "clair" || saved === "sombre"
      ? saved
      : document.documentElement.classList.contains("dark") ? "sombre" : "clair";
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "sombre");
  }, []);

  function basculerTheme() {
    const suivant: ThemeInitial = theme === "sombre" ? "clair" : "sombre";
    setTheme(suivant);
    document.documentElement.classList.toggle("dark", suivant === "sombre");
    window.localStorage.setItem("portfolio-theme", suivant);
  }

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-gris-clair bg-fond-clair/95 backdrop-blur-sm">
      <Conteneur as="nav" className="flex h-16 items-center justify-between">
        {/* Logo à gauche */}
        <a
          href={langue === "en" ? "/en" : "/"}
          className="flex items-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          aria-label={langue === "en" ? "Abdoulaye Biaye homepage" : "Accueil — Abdoulaye Biaye"}
        >
          <Logo langue={langue} />
        </a>

        <div className="flex items-center gap-2 md:gap-6">
          {/* Liens de navigation (ordinateur) */}
          <ul className="hidden items-center gap-8 md:flex">
            {liensAffiches.map((lien) => (
              <li key={lien.href}>
                <a href={lien.href} className="rounded-sm text-corps text-texte-principal transition-colors duration-200 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">{lien.label}</a>
              </li>
            ))}
          </ul>
          <SelecteurLangue langue={langue} />
          <button type="button" onClick={basculerTheme} aria-pressed={theme === "sombre"} aria-label={theme === "sombre"
            ? (langue === "en" ? "Switch to light mode" : "Activer le mode clair")
            : (langue === "en" ? "Switch to dark mode" : "Activer le mode sombre")} className="inline-flex h-12 w-12 items-center justify-center rounded-pilule border border-gris-moyen text-texte-principal transition-colors duration-200 hover:bg-secondaire">
            {theme === "sombre" ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
          </button>
          {/* Bouton menu burger (mobile) */}
          <button type="button" className="inline-flex h-12 w-12 items-center justify-center rounded-pilule text-texte-principal md:hidden" onClick={() => setMenuOuvert((ouvert) => !ouvert)} aria-expanded={menuOuvert} aria-controls="menu-mobile" aria-label={menuOuvert ? (langue === "en" ? "Close menu" : "Fermer le menu") : (langue === "en" ? "Open menu" : "Ouvrir le menu")}>
            {menuOuvert ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Conteneur>

      {/* Panneau menu mobile */}
      {menuOuvert && (
        <div
          id="menu-mobile"
          className="border-t border-gris-clair bg-fond-clair md:hidden"
        >
          <Conteneur as="nav" aria-label={langue === "en" ? "Mobile navigation" : "Navigation mobile"}>
            <ul className="flex flex-col gap-2 py-4">
              {liensAffiches.map((lien) => (
                <li key={lien.href}>
                  <a
                    href={lien.href}
                    className="block rounded-champ px-4 py-3 text-corps text-texte-principal transition-colors duration-200 hover:bg-secondaire focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
