"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Briefcase, GraduationCap, Laptop, Search } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Bouton } from "@/components/ui/bouton";
import type { ImagePortfolio } from "@/lib/medias-publics";
import type { ProfilPublie } from "@/lib/contenus-publics";
import type { Langue } from "@/lib/localisation";

// Demande une version WebP optimisée à la médiathèque Supabase.
function chargerImageHero({ src, width, quality }: ImageLoaderProps) {
  const cheminPublic = "/storage/v1/object/public/";
  if (!src.includes(cheminPublic)) return src;

  const srcOptimisee = src.replace(cheminPublic, "/storage/v1/render/image/public/");
  const parametres = new URLSearchParams({
    width: String(Math.min(width, 1200)),
    quality: String(Math.min(quality ?? 65, 65)),
    format: "webp",
  });
  return srcOptimisee + (src.includes("?") ? "&" : "?") + parametres.toString();
}

// Libellé du statut professionnel selon la langue.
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

function iconeDisponibilite(statut: string | null | undefined) {
  const icones = {
    en_poste: Briefcase,
    en_stage: GraduationCap,
    disponible: Search,
    freelance: Laptop,
  };
  return statut ? icones[statut as keyof typeof icones] : undefined;
}

// Mobile : photo en pleine largeur au-dessus du texte.
// Ordinateur : photo pleine hauteur à droite, texte à gauche.
export function Hero({ photo, profil, statutProfessionnel, langue = "fr" }: { photo?: ImagePortfolio; profil?: ProfilPublie | null; statutProfessionnel?: ProfilPublie["statut_professionnel"]; langue?: Langue }) {
  const statut = statutProfessionnel ?? profil?.statut_professionnel;
  const badge = libelleDisponibilite(statut, langue);
  const IconeBadge = iconeDisponibilite(statut);
  const heroRef = useRef<HTMLElement>(null);
  const [optimisationDisponible, setOptimisationDisponible] = useState(true);

  useEffect(() => {
    const racine = heroRef.current;
    if (!racine || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const photoHero = racine.querySelector("[data-hero-photo]");
    const decorHero = racine.querySelector("[data-hero-decor]");
    const contexte = gsap.context(() => {
      if (photoHero) {
        gsap.fromTo(
          photoHero,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" },
        );
      }
      if (decorHero) {
        gsap.fromTo(
          decorHero,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.3, delay: 0.1, ease: "power2.out" },
        );
      }
    }, racine);

    return () => contexte.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative isolate overflow-hidden lg:min-h-[680px]"
      aria-labelledby="hero-titre"
    >
      <div
        data-hero-photo
        className="relative h-[60vh] min-h-[360px] max-h-[640px] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:max-h-none lg:w-1/2"
      >
        {photo ? (
          <Image
            src={photo.src}
            loader={optimisationDisponible ? chargerImageHero : undefined}
            unoptimized={!optimisationDisponible}
            alt="Portrait d'Abdoulaye Biaye, Référent Digital"
            fill
            priority
            quality={65}
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover object-top"
            onError={() => setOptimisationDisponible(false)}
          />
        ) : (
          <div
            role="img"
            aria-label={langue === "en" ? "Profile photo of Abdoulaye Biaye (coming soon)" : "Photo de profil d'Abdoulaye Biaye (à venir)"}
            className="absolute inset-0 flex items-center justify-center bg-secondaire"
          >
            <span className="text-petit text-texte-secondaire">
              {langue === "en" ? "Photo coming soon" : "Photo à venir"}
            </span>
          </div>
        )}

        {/* Halo et cercles décoratifs statiques dans la palette du site. */}
        <div data-hero-decor className="pointer-events-none absolute inset-0">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 52% 58%, rgb(66 169 245 / 18%) 0%, rgb(66 169 245 / 0%) 55%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[18%] aspect-square w-[72%] -translate-x-1/2 rounded-full border border-[#42A9F5]/20"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[18%] aspect-square w-[88%] -translate-x-1/2 rounded-full border border-[#42A9F5]/20"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[18%] aspect-square w-[104%] -translate-x-1/2 rounded-full border border-[#42A9F5]/20"
          />
        </div>

        {/* Dégradés vers le fond du site, selon le thème actif. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-t from-fond-clair to-transparent dark:from-fond-sombre lg:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden w-[120px] bg-gradient-to-r from-fond-clair to-transparent dark:from-fond-sombre lg:block"
        />
      </div>

      <Conteneur className="relative z-10 lg:grid lg:min-h-[680px] lg:grid-cols-2 lg:items-center">
        <div className="flex w-full flex-col gap-6 py-16 md:py-24 lg:py-24 lg:pr-8">
          <p data-hero-title className="text-petit font-medium text-accent">
            {profil?.titre ?? (langue === "en" ? "Community Manager & Digital Project Manager" : "Référent digital")}
          </p>
          {badge && IconeBadge && <p className="inline-flex w-fit items-center gap-2 rounded-pilule border border-gris-clair bg-secondaire px-4 py-2 text-petit font-medium text-accent" role="status"><IconeBadge aria-hidden="true" size={16} strokeWidth={2} />{badge}</p>}

          <h1
            id="hero-titre"
            className="text-5xl leading-[1.05] text-texte-principal sm:text-7xl md:text-[clamp(72px,9.4vw,94px)] lg:text-7xl xl:text-[94px]"
          >
            {profil?.nom ?? "Abdoulaye Biaye"}
          </h1>

          <p className="text-corps md:text-corps-md text-texte-secondaire">
            {profil?.accroche ?? (langue === "en"
              ? "I bring project management, design and social media together to support your brand."
              : "Je transforme vos idées en expériences digitales.")}
          </p>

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
      </Conteneur>
    </section>
  );
}
