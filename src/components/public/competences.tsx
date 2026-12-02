import { Share2, KanbanSquare, Palette, Languages, type LucideIcon } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import type { CompetencePubliee } from "@/lib/contenus-publics";
import type { Langue } from "@/lib/localisation";

// Catégorie de compétences (temporaire — branchée sur la base plus tard)
type CategorieCompetences = {
  nom: string;
  icone: LucideIcon;
  competences: string[];
};

// Données provisoires (temporaire) — remplacées par le contenu de la base plus tard
const categories: CategorieCompetences[] = [
  {
    nom: "Social media",
    icone: Share2,
    competences: [
      "Stratégie social media complète d'une entreprise",
      "Gestion des réseaux sociaux",
      "Reporting",
      "Community management",
    ],
  },
  {
    nom: "Gestion de projet",
    icone: KanbanSquare,
    competences: ["Méthode agile Scrum"],
  },
  {
    nom: "Design",
    icone: Palette,
    competences: ["Design graphique", "UI/UX", "Branding", "Figma", "Balsamiq"],
  },
  {
    nom: "Langues",
    icone: Languages,
    competences: ["Français", "Anglais"],
  },
];

const categoriesEn: CategorieCompetences[] = [
  {
    nom: "Social media",
    icone: Share2,
    competences: [
      "End-to-end social media strategy",
      "Social media management",
      "Reporting",
      "Community management",
    ],
  },
  {
    nom: "Project management",
    icone: KanbanSquare,
    competences: ["Scrum agile methodology"],
  },
  {
    nom: "Design",
    icone: Palette,
    competences: ["Graphic design", "UI/UX", "Branding", "Figma", "Balsamiq"],
  },
  {
    nom: "Languages",
    icone: Languages,
    competences: ["French", "English"],
  },
];

// Section Compétences (REGLES_DESIGN.md §4, §5 et §7)
// Mobile : une catégorie par ligne
// Tablette et ordinateur : deux colonnes
export function Competences({ competences, langue = "fr" }: { competences?: CompetencePubliee[]; langue?: Langue }) {
  const categoriesActives: CategorieCompetences[] | undefined = competences?.length
    ? Array.from(competences.reduce((groupes, competence) => {
        const cle = competence.categorie.trim();
        const groupe = groupes.get(cle) ?? { nom: cle, icone: iconeCategorie(cle), competences: [] };
        groupe.competences.push(competence.nom);
        groupes.set(cle, groupe);
        return groupes;
      }, new Map<string, CategorieCompetences>()).values())
    : competences ? [] : undefined;
  const categoriesAffichees = categoriesActives ?? (langue === "en" ? categoriesEn : categories);
  return (
    <section
      id="competences"
      className="py-16 md:py-24"
      aria-labelledby="competences-titre"
    >
      <Conteneur>
        {/* Titre de section */}
        <h2
          id="competences-titre"
          className="mb-8 text-titre-2 md:text-titre-2-md text-texte-principal animate-fondu-vers-haut"
        >
          {langue === "en" ? "Skills" : "Compétences"}
        </h2>

        {/* Grille : 1 colonne mobile, 2 colonnes à partir de la tablette */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {categoriesAffichees.map((categorie) => {
            const Icone = categorie.icone;
            return (
              <div
                key={categorie.nom}
                className="flex flex-col gap-4 rounded-carte bg-white p-6 shadow-carte animate-fondu-vers-haut"
              >
                {/* En-tête de catégorie : icône décorative + nom */}
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-champ bg-secondaire text-accent"
                    aria-hidden="true"
                  >
                    <Icone size={20} />
                  </span>
                  <h3 className="text-titre-3 md:text-titre-3-md text-texte-principal">
                    {categorie.nom}
                  </h3>
                </div>

                {/* Liste des compétences */}
                <ul className="flex flex-col gap-2">
                  {categorie.competences.map((competence) => (
                    <li
                      key={competence}
                      className="text-corps text-texte-secondaire"
                    >
                      {competence}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Conteneur>
    </section>
  );
}

function iconeCategorie(categorie: string): LucideIcon {
  const nom = categorie.toLocaleLowerCase("fr");
  if (nom.includes("design") || nom.includes("graph")) return Palette;
  if (nom.includes("projet") || nom.includes("project") || nom.includes("scrum")) return KanbanSquare;
  if (nom.includes("langue") || nom.includes("language")) return Languages;
  return Share2;
}
