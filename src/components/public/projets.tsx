import { Conteneur } from "@/components/ui/conteneur";
import { CarteProjet } from "@/components/public/carte-projet";

// Projets (temporaire — branchés sur la base plus tard)
const projets = [
  {
    titre: "Welcome – JOJ Dakar 2026",
    description:
      "Dakar Connect : une application qui aide les visiteurs des JOJ Dakar 2026 à se repérer vite.",
    technologies: ["Scrum", "Branding", "UI/UX", "Site responsive"],
  },
  {
    titre: "INA Store – UI Design Challenge",
    description:
      "Maquettes d'un site e-commerce de mode, en versions ordinateur et mobile.",
    technologies: ["Figma", "UI Design", "E-commerce"],
  },
  {
    titre: "Trouve ton activité",
    description:
      "Plateforme de loisirs à Dakar : arborescence du site et maquettes sur Balsamiq.",
    technologies: ["Balsamiq", "UX Design"],
  },
];

// Section Projets (REGLES_DESIGN.md §4 et §7)
// Mobile : une carte par ligne — Tablette : deux cartes — Ordinateur : trois cartes
export function Projets() {
  return (
    <section
      id="projets"
      className="py-16 md:py-24"
      aria-labelledby="projets-titre"
    >
      <Conteneur>
        {/* Titre de section */}
        <h2
          id="projets-titre"
          className="mb-8 text-titre-2 md:text-titre-2-md text-texte-principal animate-fondu-vers-haut"
        >
          Projets
        </h2>

        {/* Grille responsive : 1 / 2 / 3 colonnes (REGLES_DESIGN.md §4) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projets.map((projet) => (
            <CarteProjet
              key={projet.titre}
              titre={projet.titre}
              description={projet.description}
              technologies={projet.technologies}
              imageAlt={`Capture d'écran du projet ${projet.titre} (à venir)`}
            />
          ))}
        </div>
      </Conteneur>
    </section>
  );
}
