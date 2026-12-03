"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap"; import { Briefcase, GraduationCap, Laptop, Search } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Bouton } from "@/components/ui/bouton";
import type { ImagePortfolio } from "@/lib/medias-publics";
import type { ProfilPublie } from "@/lib/contenus-publics";
import type { Langue } from "@/lib/localisation";

// Section Hero (REGLES_DESIGN.md §5 et §7)
function libelleDisponibilite(statut: string | null | undefined, langue: Langue) {
  const libelles: Record<string, { fr: string; en: string }> = {
    en_poste: { fr: "En poste", en: "Employed" },
    en_stage: { fr: "En stage", en: "Internship" },
    disponible: { fr: "Disponible", en: "Available" },
    freelance: { fr: "Disponible en freelance", en: "Available for freelance" },
  };
  const item = statut ? libelles[statut] : undefined;
  return item ? (langue === "en" ? item.en : item.fr) : null;
}
// Mobile : une colonne, photo au-dessus du texte
// Ordinateur : deux colonnes, texte à gauche, photo à droite
export function Hero({ photo, profil, statutProfessionnel, langue = "fr" }: { photo?: ImagePortfolio; profil?: ProfilPublie | null; statutProfessionnel?: ProfilPublie["statut_professionnel"]; langue?: Langue }) {
  const statut = statutProfessionnel ?? profil?.statut_professionnel; const badge = libelleDisponibilite(statut, langue); const IconeBadge = statut === "en_poste" ? Briefcase : statut === "en_stage" ? GraduationCap : statut === "freelance" ? Laptop : statut === "disponible" ? Search : null;
  const introRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const racine = introRef.current;
    if (!racine || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = [
      racine.querySelector("[data-hero-photo]"),
      racine.querySelector("[data-hero-name]"),
      racine.querySelector("[data-hero-title]"),
      ...racine.querySelectorAll("[data-hero-stat]"),
    ].filter((element): element is Element => element !== null);

    const contexte = gsap.context(() => {
      gsap.from(elements, {
        autoAlpha: 0,
        y: 18,
        duration: 0.3,
        stagger: 0.12,
        ease: "power2.out",
      });
    }, racine);

    return () => contexte.revert();
  }, []);

  return (
    <section className="py-16 md:py-24" aria-labelledby="hero-titre">
      <Conteneur>
        <div ref={introRef} className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          {/* Colonne texte (à gauche sur ordinateur, en bas sur mobile) */}
          <div className="order-2 flex w-full flex-col gap-6 lg:order-1 lg:max-w-none lg:flex-[2]">
            <p data-hero-title className="text-petit font-medium text-accent">
              {profil?.titre ?? (langue === "en" ? "Community Manager & Digital Project Manager" : "Référent digital")}
            </p>
            {badge && IconeBadge && <p className="inline-flex w-fit items-center gap-2 rounded-pilule border border-gris-clair bg-secondaire px-4 py-2 text-petit font-medium text-accent" role="status"><IconeBadge aria-hidden="true" size={16} strokeWidth={2} />{badge}</p>}

            {/* Titre principal (h1) */}
            <h1
              id="hero-titre"
              data-hero-name
              className="text-5xl leading-[1.05] text-texte-principal sm:text-7xl md:text-[clamp(72px,9.4vw,94px)] lg:text-7xl xl:text-[94px]"
            >
              {profil?.nom ?? "Abdoulaye Biaye"}
            </h1>

            {/* Accroche */}
            <p className="text-corps md:text-corps-md text-texte-secondaire">
              {profil?.accroche ?? (langue === "en" ? "I bring project management, design and social media together to support your brand." : <>Je suis <strong>Abdoulaye Biaye</strong>, Référent Digital, j&apos;accompagne les entreprises dans le développement de leur présence en ligne : stratégie sur les réseaux sociaux, gestion de projet Scrum, conception de sites web, design UX/UI et identité de marque. Je conçois des solutions digitales claires et utiles, de l&apos;idée jusqu&apos;à la réalisation. Découvrez mes réalisations ci-dessous.</>)}
            </p>

            {/* Boutons d'action */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Bouton variante="principal" href="#projets">
                {langue === "en" ? "View my projects" : "Voir mes projets"}
              </Bouton>
              <Bouton variante="secondaire" href="#contact">
                {langue === "en" ? "Contact me" : "Me contacter"}
              </Bouton>
              {profil?.cv_chemin && <Bouton variante="texte" href="/api/cv">{langue === "en" ? "Download my CV" : "Télécharger mon CV"}</Bouton>}
            </div>
          </div>

          {/* Colonne photo (à droite sur ordinateur, au-dessus sur mobile) */}
          <div data-hero-photo className="order-1 lg:order-2 lg:flex-1">
            {/* Emplacement provisoire (temporaire) — la vraie photo viendra depuis l'admin */}
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photo.src}
                alt={photo.alt}
                className="mx-auto h-48 w-48 rounded-full object-cover md:h-64 md:w-64 lg:h-80 lg:w-80"
              />
            ) : (
              <div
                role="img"
                aria-label={langue === "en" ? "Profile photo of Abdoulaye Biaye (coming soon)" : "Photo de profil d'Abdoulaye Biaye (à venir)"}
                className="mx-auto flex h-48 w-48 items-center justify-center rounded-full bg-secondaire md:h-64 md:w-64 lg:h-80 lg:w-80"
              >
                <span className="text-petit text-texte-secondaire">
                  {langue === "en" ? "Photo coming soon" : "Photo à venir"}
                </span>
              </div>
            )}
          </div>
        </div>
      </Conteneur>
    </section>
  );
}
