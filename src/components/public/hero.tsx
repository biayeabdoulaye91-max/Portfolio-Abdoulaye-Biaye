"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Briefcase, GraduationCap, Laptop, Search, Sparkles } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Bouton } from "@/components/ui/bouton";
import type { ImagePortfolio } from "@/lib/medias-publics";
import type { ProfilPublie } from "@/lib/contenus-publics";
import type { Langue } from "@/lib/localisation";

const competencesHero = {
  fr: ["Design graphique", "Montage vidéo", "Community Management & Marketing digital", "Gestion de projet agile", "Bureautique"],
  en: ["Graphic design", "Video editing", "Community Management & Digital Marketing", "Agile project management", "Office software"],
} as const;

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

// Le portrait détouré laisse apparaître le halo sans masquer le fond du site.
export function Hero({ photo, profil, statutProfessionnel, langue = "fr" }: { photo?: ImagePortfolio; profil?: ProfilPublie | null; statutProfessionnel?: ProfilPublie["statut_professionnel"]; langue?: Langue }) {
  const statut = statutProfessionnel ?? profil?.statut_professionnel;
  const badge = libelleDisponibilite(statut, langue);
  const IconeBadge = iconeDisponibilite(statut);
  const listeCompetences = langue === "en" ? competencesHero.en : competencesHero.fr;
  const heroRef = useRef<HTMLElement>(null);
  const [optimisationDisponible, setOptimisationDisponible] = useState(true);
  const [competenceActive, setCompetenceActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const intervalle = window.setInterval(() => {
      setCompetenceActive((index) => (index + 1) % competencesHero[langue].length);
    }, 3600);

    return () => window.clearInterval(intervalle);
  }, [langue]);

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
      className="relative isolate overflow-hidden bg-fond-clair dark:bg-fond-sombre lg:min-h-[680px]"
      aria-labelledby="hero-titre"
    >
      <div
        data-hero-photo
        className="relative ml-auto h-[50vh] min-h-[360px] max-h-[520px] overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:max-h-none lg:w-[56%] xl:w-[54%]"
      >
        {photo ? (
          <Image
            src={photo.src}
            loader={photo.src.includes("/storage/v1/object/public/") && optimisationDisponible ? chargerImageHero : undefined}
            unoptimized={photo.src.includes("/storage/v1/object/public/") && !optimisationDisponible}
            alt={photo.alt}
            fill
            priority
            quality={65}
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-contain object-bottom lg:object-right-bottom"
            onError={photo.src.includes("/storage/v1/object/public/") ? () => setOptimisationDisponible(false) : undefined}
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

        <div
          role="group"
          aria-label={`${langue === "en" ? "My skills" : "Mes compétences"} : ${listeCompetences.join(", ")}`}
          className="absolute bottom-[7%] left-[5%] z-20 flex max-w-[86%] items-center gap-3 rounded-pilule border border-accent/70 bg-fond-clair/90 px-4 py-3 text-texte-principal shadow-sm backdrop-blur dark:bg-fond-sombre/90 lg:bottom-auto lg:left-auto lg:right-[2%] lg:top-[28%] lg:max-w-[43%]"
        >
          <Sparkles size={18} className="shrink-0 text-accent" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-petit text-texte-secondaire">{langue === "en" ? "My skills" : "Mes compétences"}</p>
            <p aria-hidden="true" className="text-corps font-medium leading-tight">
              <span key={competenceActive} className="block animate-fondu-vers-haut">{listeCompetences[competenceActive]}</span>
            </p>
          </div>
        </div>

        {/* Halo lumineux dans le bleu déjà présent dans la palette du site. */}
        <div data-hero-decor className="pointer-events-none absolute inset-0">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 54% 62%, rgb(66 169 245 / 24%) 0%, rgb(66 169 245 / 8%) 38%, rgb(66 169 245 / 0%) 72%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[13%] aspect-square w-[72%] -translate-x-1/2 rounded-full border border-accent/30 lg:left-[56%] lg:top-[9%] lg:w-[80%]"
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
        <div className="flex w-full flex-col gap-6 py-12 md:py-16 lg:py-24 lg:pr-8">
          <p className="-rotate-2 text-[40px] font-bold leading-[1.2] text-texte-principal sm:text-5xl md:text-[56px]">
            {langue === "en" ? "Hello" : "Bonjour"}
          </p>
          <p data-hero-title className="text-petit font-medium text-accent">
            {profil?.titre ?? (langue === "en" ? "Community Manager & Digital Project Manager" : "Référent digital")}
          </p>
          {badge && IconeBadge && <p className="inline-flex w-fit items-center gap-2 rounded-pilule border border-gris-clair bg-secondaire px-4 py-2 text-petit font-medium text-accent" role="status"><IconeBadge aria-hidden="true" size={16} strokeWidth={2} />{badge}</p>}

          <h1
            id="hero-titre"
            className="text-[40px] font-bold leading-[1.2] text-texte-principal sm:text-5xl md:text-[56px] lg:leading-[1.2]"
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
