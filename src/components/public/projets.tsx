import { Conteneur } from "@/components/ui/conteneur";
import { CarteProjet } from "@/components/public/carte-projet";
import { RailProjets } from "@/components/public/rail-projets";
import type { ImagesPortfolio } from "@/lib/medias-publics";
import type { ProjetPublie } from "@/lib/contenus-publics";
import type { Langue } from "@/lib/localisation";

const prototypeInaUrl =
  "https://www.figma.com/proto/E1ZjLtpeMUsmXpre1SKBNG/INA-Store-%E2%80%93-UI-Design-Challenge--copie-?node-id=2021-246&p=f&t=iOslC3mhaWKKxLaC-1&scaling=min-zoom&content-scaling=fixed&page-id=1%3A3&starting-point-node-id=2021%3A246&show-proto-sidebar=1";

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
      "Maquettes desktop et mobile d’un site e-commerce de mode.",
    technologies: ["Figma", "UI Design", "E-commerce"],
    lienDemo: prototypeInaUrl,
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
  {
    slug: "clip-factory-belle",
    titre: "Clip Factory — Belle",
    description: "Clip musical de Belle : interprétation à l’écran et direction artistique.",
    technologies: ["Clip musical", "Direction artistique", "Interprétation"],
    lienEtude: "/projets/clip-factory-belle",
  },
  {
    slug: "pub-lab-dolima",
    titre: "Pub Lab — Dolima",
    description: "Publicité Dolima : direction artistique.",
    technologies: ["Publicité", "Direction artistique"],
    lienEtude: "/projets/pub-lab-dolima",
  },
  {
    slug: "reproduction-de-logo",
    titre: "Reproduction de logo",
    description: "Études personnelles autour de logos de marques connues.",
    technologies: ["Illustrator", "Reproduction graphique"],
    lienEtude: "/projets/reproduction-de-logo",
  },
  {
    slug: "creation-affiches",
    titre: "Création d’affiches",
    description: "Sélection de créations personnelles : affiches publicitaires, événementielles et de sensibilisation.",
    technologies: ["Photoshop", "Design graphique", "Création publicitaire"],
    lienEtude: "/projets/creation-affiches",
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
      "Desktop and mobile mockups for a fashion e-commerce website.",
    technologies: ["Figma", "UI Design", "E-commerce"],
    lienDemo: prototypeInaUrl,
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
  {
    slug: "clip-factory-belle",
    titre: "Clip Factory — Belle",
    description: "Music video for Belle: on-screen performance and art direction.",
    technologies: ["Music video", "Art direction", "Performance"],
    lienEtude: "/en/projects/clip-factory-belle",
  },
  {
    slug: "pub-lab-dolima",
    titre: "Pub Lab — Dolima",
    description: "Dolima advertisement: art direction.",
    technologies: ["Advertisement", "Art direction"],
    lienEtude: "/en/projects/pub-lab-dolima",
  },
  {
    slug: "reproduction-de-logo",
    titre: "Logo reproduction",
    description: "Personal studies of well-known brand logos.",
    technologies: ["Illustrator", "Graphic reproduction"],
    lienEtude: "/en/projects/reproduction-de-logo",
  },
  {
    slug: "creation-affiches",
    titre: "Poster design",
    description: "A selection of personal advertising, event and awareness poster designs.",
    technologies: ["Photoshop", "Graphic design", "Advertising design"],
    lienEtude: "/en/projects/creation-affiches",
  },
];

// Section Projets (REGLES_DESIGN.md §4 et §7)
// Mobile : une carte par ligne — Tablette : deux cartes — Ordinateur : trois cartes
export function Projets({ images = {}, projets, langue = "fr" }: { images?: ImagesPortfolio; projets?: ProjetPublie[]; langue?: Langue }) {
  const projetsParDefautLangue = langue === "en" ? projetsParDefautEn : projetsParDefaut;
  const donnees = projets === undefined
    ? projetsParDefautLangue
    : [...projets, ...projetsParDefautLangue.filter((projet) => !projets.some((publie) => publie.slug === projet.slug))];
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
          data-scroll-reveal
          className="mb-8 text-titre-2 md:text-titre-2-md text-texte-principal"
        >
          {langue === "en" ? "Projects" : "Projets"}
        </h2>

        {/* Grille responsive : 1 / 2 / 3 colonnes (REGLES_DESIGN.md §4) */}
        <RailProjets langue={langue}>
          {donnees.map((projet) => {
            const estWelcome = projet.slug === "welcome";
            const estInaStore = projet.slug === "ina-store";
            const estYengu = projet.slug === "trouve-ton-activite";
            const estBelle = projet.slug === "clip-factory-belle";
            const estDolima = projet.slug === "pub-lab-dolima";
            const estReproductionLogo = projet.slug === "reproduction-de-logo";
            const estCreationAffiches = projet.slug === "creation-affiches";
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
                    : estReproductionLogo ? (langue === "en" ? "/en/projects/reproduction-de-logo" : "/projets/reproduction-de-logo")
                    : estCreationAffiches ? (langue === "en" ? "/en/projects/creation-affiches" : "/projets/creation-affiches")
                    : (langue === "en" ? `/en/projects/${projet.slug}` : `/projets/${projet.slug}`)
              : projet.lienEtude;

            return (
              <CarteProjet
                key={"id" in projet ? projet.id : projet.slug}
                titre={projet.titre}
                description={
                  estInaStore
                    ? langue === "en"
                      ? "Desktop and mobile mockups for a fashion e-commerce website."
                      : "Maquettes desktop et mobile d’un site e-commerce de mode."
                    : "description_courte" in projet ? projet.description_courte : projet.description
                }
                technologies={projet.technologies}
                lienDemo={
                  "url_demo" in projet
                    ? projet.url_demo ?? (estInaStore ? prototypeInaUrl : undefined)
                    : projet.lienDemo ?? (estInaStore ? prototypeInaUrl : undefined)
                }
                lienCode={"url_code" in projet ? projet.url_code ?? undefined : undefined}
                lienEtude={lienEtude}
                imageSrc={
                  estWelcome
                    ? "/images/projects/welcome/dakar-connect-cover.jpg"
                    : estBelle
                      ? "/images/projects/clip-factory-belle/miniature.jpg"
                      : estDolima
                        ? "/images/projects/pub-lab-dolima-cover.jpg"
                      : estReproductionLogo
                        ? "/images/creations-personnelles/airbnb.png"
                        : estCreationAffiches
                          ? "/images/affiches/octobre-rose-pink.jpg"
                    : imagePubliee?.src ??
                      (estInaStore
                      ? "/images/projects/ina-store/desktop-cover.webp"
                      : estYengu
                        ? "/images/projects/trouve-ton-activite/apercu-yengu.webp"
                        : undefined)
                }
                videoSrc={estDolima ? "/videos/dolima.mp4" : undefined}
                imageAlt={
                  estWelcome
                    ? langue === "en"
                      ? "Dakar Connect logo, enlarged to fill the project card without a circle"
                      : "Logo Dakar Connect agrandi dans le cadre du projet, sans cercle"
                    : estBelle
                      ? langue === "en" ? "Belle music video thumbnail at sunset" : "Miniature du clip Belle au coucher du soleil"
                      : estDolima
                        ? langue === "en" ? "Preview frame from the Dolima advertisement" : "Aperçu vidéo de la publicité Dolima"
                      : estReproductionLogo
                        ? langue === "en" ? "Four personal logo studies: Airbnb, Mastercard, Adidas and Twitter" : "Quatre études personnelles de logos : Airbnb, Mastercard, Adidas et Twitter"
                        : estCreationAffiches
                          ? langue === "en" ? "A selection of personal poster designs" : "Sélection de créations personnelles d’affiches"
                        : imagePubliee?.alt ?? (langue === "en"
                          ? estInaStore
                            ? "Desktop mockup of the INA Store homepage"
                            : estYengu
                              ? "Yengu prototype screens: home, search and booking"
                              : `Project screenshot for ${projet.titre} (coming soon)`
                          : estInaStore
                            ? "Maquette desktop de la page d’accueil INA Store"
                            : estYengu
                              ? "Écrans du prototype Yengu : accueil, recherche et réservation"
                              : `Capture d'écran du projet ${projet.titre} (à venir)`)
                }
                imageFit={estReproductionLogo ? "contain" : "cover"}
                langue={langue}
              />
            );
          })}
        </RailProjets>

      </Conteneur>
    </section>
  );
}
