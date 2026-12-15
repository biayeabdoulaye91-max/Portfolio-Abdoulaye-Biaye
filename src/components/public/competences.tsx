import {
  BarChart3,
  BookOpenText,
  CalendarDays,
  Camera,
  CheckSquare,
  Clapperboard,
  FileSpreadsheet,
  FileText,
  Film,
  KanbanSquare,
  LayoutGrid,
  Megaphone,
  MonitorPlay,
  Palette,
  PenTool,
  Presentation,
  Scissors,
  Share2,
  type LucideIcon,
} from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import type { Langue } from "@/lib/localisation";

type Outil = { nom: string; icone: LucideIcon };
type Domaine = { nom: string; icone: LucideIcon; outils: Outil[] };

const domaines: Domaine[] = [
  {
    nom: "Design graphique",
    icone: Palette,
    outils: [
      { nom: "Adobe Illustrator", icone: PenTool },
      { nom: "Adobe Photoshop", icone: Camera },
      { nom: "Figma", icone: LayoutGrid },
    ],
  },
  {
    nom: "Montage vidéo",
    icone: Clapperboard,
    outils: [
      { nom: "Adobe Premiere Pro", icone: Film },
      { nom: "DaVinci Resolve", icone: MonitorPlay },
      { nom: "Wondershare Filmora", icone: Scissors },
    ],
  },
  {
    nom: "Community Management & Marketing digital",
    icone: Megaphone,
    outils: [
      { nom: "Meta Business Suite", icone: Share2 },
      { nom: "Meta Ads Manager", icone: BarChart3 },
      { nom: "Google Analytics", icone: BarChart3 },
      { nom: "Canva", icone: Palette },
      { nom: "Agorapulse", icone: CalendarDays },
      { nom: "ContentStudio", icone: BookOpenText },
    ],
  },
  {
    nom: "Gestion de projet agile",
    icone: KanbanSquare,
    outils: [
      { nom: "Trello", icone: KanbanSquare },
      { nom: "Notion", icone: FileText },
      { nom: "Monday", icone: CalendarDays },
      { nom: "ClickUp", icone: CheckSquare },
    ],
  },
  {
    nom: "Bureautique",
    icone: FileText,
    outils: [
      { nom: "Word", icone: FileText },
      { nom: "Excel", icone: FileSpreadsheet },
      { nom: "PowerPoint", icone: Presentation },
    ],
  },
];

const domainesEn: Domaine[] = [
  {
    nom: "Graphic design",
    icone: Palette,
    outils: [
      { nom: "Adobe Illustrator", icone: PenTool },
      { nom: "Adobe Photoshop", icone: Camera },
      { nom: "Figma", icone: LayoutGrid },
    ],
  },
  {
    nom: "Video editing",
    icone: Clapperboard,
    outils: [
      { nom: "Adobe Premiere Pro", icone: Film },
      { nom: "DaVinci Resolve", icone: MonitorPlay },
      { nom: "Wondershare Filmora", icone: Scissors },
    ],
  },
  {
    nom: "Community Management & Digital Marketing",
    icone: Megaphone,
    outils: [
      { nom: "Meta Business Suite", icone: Share2 },
      { nom: "Meta Ads Manager", icone: BarChart3 },
      { nom: "Google Analytics", icone: BarChart3 },
      { nom: "Canva", icone: Palette },
      { nom: "Agorapulse", icone: CalendarDays },
      { nom: "ContentStudio", icone: BookOpenText },
    ],
  },
  {
    nom: "Agile project management",
    icone: KanbanSquare,
    outils: [
      { nom: "Trello", icone: KanbanSquare },
      { nom: "Notion", icone: FileText },
      { nom: "Monday", icone: CalendarDays },
      { nom: "ClickUp", icone: CheckSquare },
    ],
  },
  {
    nom: "Office software",
    icone: FileText,
    outils: [
      { nom: "Word", icone: FileText },
      { nom: "Excel", icone: FileSpreadsheet },
      { nom: "PowerPoint", icone: Presentation },
    ],
  },
];

export function Competences({ langue = "fr" }: { competences?: unknown[]; langue?: Langue }) {
  const domainesAffiches = langue === "en" ? domainesEn : domaines;

  return (
    <section
      id="competences"
      data-scroll-reveal
      className="py-16 md:py-24"
      aria-labelledby="competences-titre"
    >
      <Conteneur>
        <h2
          id="competences-titre"
          className="mb-8 text-titre-2 md:text-titre-2-md text-texte-principal animate-fondu-vers-haut"
        >
          {langue === "en" ? "Skills" : "Compétences"}
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {domainesAffiches.map((domaine) => {
            const IconeDomaine = domaine.icone;
            return (
              <article
                key={domaine.nom}
                className="flex flex-col gap-5 rounded-carte bg-white p-6 shadow-carte transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-carte-survol motion-reduce:transform-none motion-reduce:transition-none animate-fondu-vers-haut"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-champ bg-secondaire text-accent"
                    aria-hidden="true"
                  >
                    <IconeDomaine size={21} />
                  </span>
                  <div>
                    <h3 className="font-bold text-titre-3 md:text-titre-3-md text-texte-principal">
                      {domaine.nom}
                    </h3>
                    <p className="mt-1 text-petit text-texte-secondaire">
                      {langue === "en" ? "Intermediate" : "Intermédiaire"}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {domaine.outils.map((outil) => {
                    const IconeOutil = outil.icone;
                    return (
                      <li
                        key={outil.nom}
                        className="inline-flex items-center gap-2 rounded-pilule bg-secondaire/60 px-3 py-2 text-petit text-texte-secondaire"
                      >
                        <IconeOutil size={16} className="shrink-0 text-accent" aria-hidden="true" />
                        {outil.nom}
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </Conteneur>
    </section>
  );
}
