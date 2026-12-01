import { Briefcase, GraduationCap, type LucideIcon } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";

// Élément de la frise chronologique (temporaire — branché sur la base plus tard)
type ElementChronologie = {
  intitule: string;
  organisation: string;
  dates: string;
  description?: string;
  type: "Expérience" | "Formation";
};

// Données provisoires (temporaire) — remplacées par le contenu de la base plus tard
const experiences: ElementChronologie[] = [
  {
    intitule: "Social media manager",
    organisation: "Kakatar Agency",
    dates: "2026",
    description:
      "Agence de communication créée avec un groupe de 5 personnes.",
    type: "Expérience",
  },
  {
    intitule: "Projet Welcome (JOJ Dakar 2026)",
    organisation: "Orange Digital Center",
    dates: "21 avril – 3 mai 2026",
    description:
      "Branding complet, facture proforma, application Dakar Connect, site web responsive et site web de notre entreprise Jambar Tech.",
    type: "Expérience",
  },
  {
    intitule: "Designer graphique",
    organisation: "Orange Digital Center",
    dates: "2026",
    description: "Conception du logo Tok Tok.",
    type: "Expérience",
  },
];

const formations: ElementChronologie[] = [
  {
    intitule: "Certificat de spécialisation en Référent Digital",
    organisation: "Orange Digital Center, Dakar",
    dates: "2026",
    type: "Formation",
  },
  {
    intitule: "Licence 2",
    organisation: "UNCHK",
    dates: "En cours",
    type: "Formation",
  },
];

// Groupe de la frise : titre avec icône décorative, puis liste chronologique
function GroupeChronologie({
  titre,
  icone: Icone,
  elements,
}: {
  titre: string;
  icone: LucideIcon;
  elements: ElementChronologie[];
}) {
  return (
    <div className="animate-fondu-vers-haut">
      {/* Titre du groupe avec icône décorative */}
      <div className="mb-6 flex items-center gap-3">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-champ bg-secondaire text-accent"
          aria-hidden="true"
        >
          <Icone size={20} />
        </span>
        <h3 className="text-titre-3 md:text-titre-3-md text-texte-principal">
          {titre}
        </h3>
      </div>

      {/* Frise chronologique verticale, du plus récent au plus ancien */}
      <ol className="relative flex flex-col gap-8 border-l-2 border-gris-clair pl-8">
        {elements.map((element) => (
          <li key={element.intitule} className="relative">
            {/* Point sur la frise */}
            <span
              className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-2 border-accent bg-fond-clair"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-2">
              {/* Pastille de type */}
              <span className="w-fit rounded-pilule bg-secondaire px-3 py-1 text-petit text-texte-principal">
                {element.type}
              </span>
              {/* Intitulé et organisation */}
              <h4 className="text-corps font-bold text-texte-principal">
                {element.intitule}
              </h4>
              <p className="text-petit text-texte-secondaire">
                {element.organisation} · {element.dates}
              </p>
              {/* Description courte (facultative) */}
              {element.description && (
                <p className="max-w-[65ch] text-corps text-texte-secondaire">
                  {element.description}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

// Section Expériences et formations (REGLES_DESIGN.md §4, §5 et §7)
// Mobile : une seule colonne, expériences puis formations
// Ordinateur : deux colonnes, Expériences à gauche, Formations à droite
export function Experiences() {
  return (
    <section
      id="experiences"
      className="py-16 md:py-24"
      aria-labelledby="experiences-titre"
    >
      <Conteneur>
        {/* Titre de section */}
        <h2
          id="experiences-titre"
          className="mb-8 text-titre-2 md:text-titre-2-md text-texte-principal animate-fondu-vers-haut"
        >
          Expériences et formations
        </h2>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <GroupeChronologie
            titre="Expériences"
            icone={Briefcase}
            elements={experiences}
          />
          <GroupeChronologie
            titre="Formations"
            icone={GraduationCap}
            elements={formations}
          />
        </div>
      </Conteneur>
    </section>
  );
}
