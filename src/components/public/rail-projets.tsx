"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Langue } from "@/lib/localisation";

export function RailProjets({ children, langue = "fr" }: { children: ReactNode; langue?: Langue }) {
  const rail = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [defilementPossible, setDefilementPossible] = useState(false);

  function actualiser() {
    const element = rail.current;
    if (!element) return;
    const maximum = element.scrollWidth - element.clientWidth;
    setDefilementPossible(maximum > 1);
    setPosition(maximum > 0 ? Math.min(1, Math.max(0, element.scrollLeft / maximum)) : 0);
  }

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    actualiser();
    const observation = new ResizeObserver(actualiser);
    observation.observe(element);
    return () => observation.disconnect();
  }, []);

  function avancer(direction: number) {
    const element = rail.current;
    const carte = element?.firstElementChild as HTMLElement | null;
    if (!element || !carte) return;
    const espacement = Number.parseFloat(getComputedStyle(element).columnGap) || 0;
    const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({ left: direction * (carte.offsetWidth + espacement), behavior: mouvementReduit ? "auto" : "smooth" });
  }

  return (
    <div aria-label={langue === "en" ? "Project gallery" : "Galerie des projets"} role="region">
      <div ref={rail} onScroll={actualiser} tabIndex={0} aria-label={langue === "en" ? "Scroll through projects" : "Parcourir les projets"} className="rail-projets flex snap-x snap-mandatory gap-6 overflow-x-auto py-3">
        {Children.toArray(children).map((enfant, index) => (
          <div key={index} data-scroll-reveal data-scroll-delay={index % 3} className="w-[86%] shrink-0 snap-start sm:w-[68%] lg:w-[48%] [&>article]:h-full">
            {enfant}
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-4">
        <div className="h-1 flex-1 overflow-hidden rounded-pilule bg-gris-clair" aria-hidden="true">
          <div className="h-full rounded-pilule bg-accent transition-[width] duration-200 motion-reduce:transition-none" style={{ width: `${Math.max(12, position * 100)}%` }} />
        </div>
        <button type="button" onClick={() => avancer(-1)} disabled={position <= 0.01} aria-label={langue === "en" ? "Previous projects" : "Projets précédents"} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gris-moyen text-texte-principal transition-colors enabled:hover:border-accent enabled:hover:bg-accent enabled:hover:text-white disabled:opacity-40">
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => avancer(1)} disabled={!defilementPossible || position >= 0.99} aria-label={langue === "en" ? "Next projects" : "Projets suivants"} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gris-moyen text-texte-principal transition-colors enabled:hover:border-accent enabled:hover:bg-accent enabled:hover:text-white disabled:opacity-40">
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
