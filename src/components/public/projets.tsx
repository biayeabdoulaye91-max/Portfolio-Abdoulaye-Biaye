import { Conteneur } from "@/components/ui/conteneur";
import { CarteProjet } from "@/components/public/carte-projet";
import {
  trouverImageProjet,
  type MediaPortfolio,
  type ProjetPortfolio,
} from "@/lib/supabase/portfolio";

// Contenu de secours en attendant que les projets soient publiés dans Supabase.
type ProjetAvecImage = ProjetPortfolio & { imageSrc?: string };

const projetsDeSecours: ProjetAvecImage[] = [
  {
    slug: "welcome-joj-dakar-2026",
    imageSrc: "/images/projets/dakar-connect.jpg",
    titre: "Welcome – JOJ Dakar 2026",
    description_courte:
      "Dakar Connect : une application qui aide les visiteurs des JOJ Dakar 2026 à se repérer vite.",
    technologies: ["Scrum", "Branding", "UI/UX", "Site responsive"],
    url_demo: null,
    url_code: null,
    ordre: 1,
  },
  {
    slug: "ina-store-ui-design-challenge",
    imageSrc: "/images/projets/ina-store.jpg",
    titre: "INA Store – UI Design Challenge",
    description_courte:
      "Maquettes d'un site e-commerce de mode, en versions ordinateur et mobile.",
    technologies: ["Figma", "UI Design", "E-commerce"],
    url_demo: null,
    url_code: null,
    ordre: 2,
  },
  {
    slug: "trouve-ton-activite",
    imageSrc: "/images/projets/trouve-ton-activite.jpg",
    titre: "Trouve ton activité",
    description_courte:
      "Plateforme de loisirs à Dakar : arborescence du site et maquettes sur Balsamiq.",
    technologies: ["Balsamiq", "UX Design"],
    url_demo: null,
    url_code: null,
    ordre: 3,
  },
];

type ProjetsProps = {
  projets?: ProjetPortfolio[];
  medias?: MediaPortfolio[];
};

export function Projets({ projets = [], medias = [] }: ProjetsProps) {
  const projetsAffiches: ProjetAvecImage[] =
    projets.length > 0 ? projets : projetsDeSecours;

  return (
    <section
      id="projets"
      className="py-16 md:py-24"
      aria-labelledby="projets-titre"
    >
      <Conteneur>
        <h2
          id="projets-titre"
          className="mb-8 text-titre-2 md:text-titre-2-md text-texte-principal animate-fondu-vers-haut"
        >
          Projets
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projetsAffiches.map((projet) => {
            const media = medias.find(
              (element) =>
                trouverImageProjet([element], projet.slug) !== null,
            );

            return (
              <CarteProjet
                key={projet.slug}
                titre={projet.titre}
                description={projet.description_courte ?? ""}
                technologies={projet.technologies ?? []}
                lienDemo={projet.url_demo ?? undefined}
                lienCode={projet.url_code ?? undefined}
                imageSrc={trouverImageProjet(medias, projet.slug) ?? projet.imageSrc}
                imageAlt={
                  media?.texte_alternatif ??
                  `Capture d'écran du projet ${projet.titre}`
                }
              />
            );
          })}
        </div>
      </Conteneur>
    </section>
  );
}
