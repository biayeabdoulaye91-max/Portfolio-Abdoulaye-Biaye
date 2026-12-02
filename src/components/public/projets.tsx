import { Conteneur } from "@/components/ui/conteneur";
import { CarteProjet } from "@/components/public/carte-projet";
import type { ImagesPortfolio } from "@/lib/medias-publics";
import type { ProjetPublie } from "@/lib/contenus-publics";
import type { Langue } from "@/lib/localisation";

// Projets (temporaire — branchés sur la base plus tard)
const projetsParDefaut: Array<{
  slug: string;
  titre: string;
  description: string;
  technologies: string[];
  lienDemo?: string;
  lienEtude?: string;
}> = [
  {
    slug: "welcome",
    titre: "Welcome – JOJ Dakar 2026",
    description:
      "Dakar Connect : une application mobile et un bracelet intelligent pour accompagner les participants aux JOJ Dakar 2026.",
    technologies: ["Scrum", "Branding", "UI/UX", "Site responsive"],
    lienDemo: "https://dakar-connect-joj2026app.lovable.app",
    lienEtude: "/projets/welcome",
  },
  {
    slug: "ina-store",
    titre: "INA Store – UI Design Challenge",
    description:
      "Maquette desktop d'un site e-commerce de mode. Version mobile à venir.",
    technologies: ["Figma", "UI Design", "E-commerce"],
    lienEtude: "/projets/ina-store",
  },
  {
    slug: "trouve-ton-activite",
    titre: "Trouve ton activité",
    description:
      "Yengu, application de loisirs : maquette UI et prototype réalisés sur Figma.",
    technologies: ["Figma", "UI/UX", "Prototypage"],
    lienEtude: "/projets/trouve-ton-activite",
  },
];

const projetsParDefautEn: typeof projetsParDefaut = [
  {
    slug: "welcome",
    titre: "Welcome – Dakar 2026 YOG",
    description:
      "Dakar Connect: a mobile app and smart wristband to support participants at the Dakar 2026 Youth Olympic Games.",
    technologies: ["Scrum", "Branding", "UI/UX", "Responsive website"],
    lienDemo: "https://dakar-connect-joj2026app.lovable.app",
    lienEtude: "/en/projects/welcome",
  },
  {
    slug: "ina-store",
    titre: "INA Store – UI Design Challenge",
    description:
      "Desktop mockup of a fashion e-commerce website. Mobile version coming soon.",
    technologies: ["Figma", "UI Design", "E-commerce"],
    lienEtude: "/en/projects/ina-store",
  },
  {
    slug: "trouve-ton-activite",
    titre: "Find an activity",
    description:
      "Yengu, a leisure app: UI mockup and prototype created in Figma.",
    technologies: ["Figma", "UI/UX", "Prototyping"],
    lienEtude: "/en/projects/trouve-ton-activite",
  },
];

// Section Projets (REGLES_DESIGN.md §4 et §7)
// Mobile : une carte par ligne — Tablette : deux cartes — Ordinateur : trois cartes
export function Projets({ images = {}, projets, langue = "fr" }: { images?: ImagesPortfolio; projets?: ProjetPublie[]; langue?: Langue }) {
  const donnees = projets === undefined ? (langue === "en" ? projetsParDefautEn : projetsParDefaut) : projets;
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
          {langue === "en" ? "Projects" : "Projets"}
        </h2>

        {/* Grille responsive : 1 / 2 / 3 colonnes (REGLES_DESIGN.md §4) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {donnees.map((projet) => {
            const estWelcome = projet.slug === "welcome";
            const estInaStore = projet.slug === "ina-store";
            const estYengu = projet.slug === "trouve-ton-activite";
            const emplacement = estWelcome
              ? "welcome"
              : estInaStore
                ? "ina-store"
                : estYengu ? "trouve-ton-activite" : undefined;
            const imagePubliee = images.projets?.[projet.slug] ?? (emplacement ? images[emplacement] : undefined);
            const lienEtude = "id" in projet
              ? estWelcome ? (langue === "en" ? "/en/projects/welcome" : "/projets/welcome")
                : estInaStore ? (langue === "en" ? "/en/projects/ina-store" : "/projets/ina-store")
                  : estYengu ? (langue === "en" ? "/en/projects/trouve-ton-activite" : "/projets/trouve-ton-activite")
                    : undefined
              : projet.lienEtude;

            return (
              <CarteProjet
                key={"id" in projet ? projet.id : projet.slug}
                titre={projet.titre}
                description={"description_courte" in projet ? projet.description_courte : projet.description}
                technologies={projet.technologies}
                lienDemo={"url_demo" in projet ? projet.url_demo ?? undefined : projet.lienDemo}
                lienCode={"url_code" in projet ? projet.url_code ?? undefined : undefined}
                lienEtude={lienEtude}
                imageSrc={
                  imagePubliee?.src ??
                  (estWelcome
                    ? "/images/projects/welcome/icon-preview-android.png"
                    : estInaStore
                      ? "/images/projects/ina-store/desktop-cover.webp"
                      : estYengu
                        ? "/images/projects/trouve-ton-activite/apercu-yengu.webp"
                        : undefined)
                }
                imageAlt={
                  imagePubliee?.alt ??
                  (langue === "en"
                    ? estWelcome
                      ? "Dakar Connect official logo, with a green, yellow and red symbol above its name"
                      : estInaStore
                        ? "Desktop mockup of the INA Store homepage"
                        : estYengu
                          ? "Yengu prototype screens: home, search and booking"
                          : `Project screenshot for ${projet.titre} (coming soon)`
                    : estWelcome
                    ? "Logo officiel Dakar Connect, symbole vert, jaune et rouge au-dessus du nom"
                    : estInaStore
                      ? "Maquette desktop de la page d’accueil INA Store"
                      : estYengu
                        ? "Écrans du prototype Yengu : accueil, recherche et réservation"
                        : `Capture d'écran du projet ${projet.titre} (à venir)`)
                }
                imageFit={estWelcome && !imagePubliee ? "contain" : "cover"}
                langue={langue}
              />
            );
          })}
        </div>
      </Conteneur>
    </section>
  );
}
