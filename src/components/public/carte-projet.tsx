import { ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";

type CarteProjetProps = {
  titre: string;
  description: string;
  technologies: string[];
  lienDemo?: string;
  lienCode?: string;
  imageSrc?: string;
  imageAlt: string;
  className?: string;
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
  imageSrc,
  imageAlt,
  className,
}: CarteProjetProps) {
  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-carte bg-white shadow-carte transition-shadow duration-200 hover:shadow-carte-survol",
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
            className="h-full w-full object-cover"
          />
        ) : (
          // Emplacement provisoire (temporaire) — remplacé par la vraie capture plus tard
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-petit text-texte-secondaire">
              Capture du projet (à venir)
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
        {(lienDemo || lienCode) && (
          <div className="mt-auto flex gap-4 pt-2">
            {lienDemo && (
              <a
                href={lienDemo}
                className="inline-flex items-center gap-2 text-petit text-accent transition-colors duration-200 hover:text-accent-survol"
                aria-label={`Voir la démo de ${titre}`}
              >
                <ExternalLink size={16} />
                Démo
              </a>
            )}
            {lienCode && (
              <a
                href={lienCode}
                className="inline-flex items-center gap-2 text-petit text-accent transition-colors duration-200 hover:text-accent-survol"
                aria-label={`Voir le code de ${titre}`}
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
