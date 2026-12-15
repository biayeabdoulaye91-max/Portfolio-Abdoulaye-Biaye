import { ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Langue } from "@/lib/localisation";

type CarteProjetProps = {
  titre: string;
  description: string;
  technologies: string[];
  lienDemo?: string;
  lienCode?: string;
  lienEtude?: string;
  imageSrc?: string;
  videoSrc?: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  className?: string;
  langue?: Langue;
};

// Carte de projet (REGLES_DESIGN.md §5) : fond blanc, bords arrondis 16px, ombre légère
// Structure : image 16:9 en haut, titre, description (2 lignes max), technologies, liens démo et code
// Au survol : ombre plus marquée (200ms)
export function CarteProjet({
  titre,
  description,
  technologies,
  lienDemo,
  lienCode,
  lienEtude,
  imageSrc,
  videoSrc,
  imageAlt,
  imageFit = "cover",
  className,
  langue = "fr",
}: CarteProjetProps) {
  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-carte bg-white shadow-carte transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-carte-survol motion-reduce:transform-none motion-reduce:transition-none",
        className,
      )}
    >
      {/* Image 16:9 en haut — emplacement provisoire si pas d'image */}
      <div className="relative aspect-video w-full overflow-hidden bg-secondaire">
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={imageAlt}
            className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none ${imageFit === "contain" ? "object-contain" : "object-cover"}`}
          />
        ) : videoSrc ? (
          <video src={videoSrc} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none" muted playsInline preload="metadata" aria-hidden="true" />
        ) : (
          // Emplacement provisoire (temporaire) — remplacé par la vraie capture plus tard
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-petit text-texte-secondaire">
              {langue === "en" ? "Project image coming soon" : "Capture du projet (à venir)"}
            </span>
          </div>
        )}
      </div>

      {/* Contenu : titre, description, technologies, liens */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        {/* Titre */}
        <h3 className="text-titre-3 md:text-titre-3-md text-texte-principal">
          {titre}
        </h3>

        {/* Description courte : 2 lignes maximum (line-clamp-2) */}
        <p className="line-clamp-2 text-corps text-texte-secondaire">
          {description}
        </p>

        {/* Technologies */}
        {technologies.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-pilule bg-secondaire px-3 py-1 text-petit text-texte-principal"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        {/* Liens démo et code */}
        {(lienDemo || lienCode || lienEtude) && (
          <div className="mt-auto flex gap-4 pt-2">
            {lienEtude && (
              <a
                href={lienEtude}
                className="inline-flex items-center gap-2 text-petit text-accent transition-colors duration-200 hover:text-accent-survol"
              >
                {langue === "en" ? "View project" : "Découvrir le projet"}
              </a>
            )}
            {lienDemo && (
              <a
                href={lienDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-petit text-accent transition-colors duration-200 hover:text-accent-survol"
                aria-label={langue === "en" ? `View the ${titre} demo` : `Voir la démo de ${titre}`}
              >
                <ExternalLink size={16} />
                {langue === "en" ? "Demo" : "Démo"}
              </a>
            )}
            {lienCode && (
              <a
                href={lienCode}
                className="inline-flex items-center gap-2 text-petit text-accent transition-colors duration-200 hover:text-accent-survol"
                aria-label={langue === "en" ? `View the ${titre} source code` : `Voir le code de ${titre}`}
              >
                <Github size={16} />
                Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
