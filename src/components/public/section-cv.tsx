import { Download, FileText } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import type { Langue } from "@/lib/localisation";

export function SectionCv({ disponible, langue = "fr" }: { disponible: boolean; langue?: Langue }) {
  const anglais = langue === "en";
  return (
    <section id="cv" className="scroll-mt-16 py-12 md:py-16" aria-labelledby="cv-titre">
      <Conteneur>
        <div data-scroll-reveal className="flex flex-col items-start justify-between gap-6 rounded-carte border border-accent/40 bg-white p-6 shadow-carte md:flex-row md:items-center md:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondaire text-accent" aria-hidden="true">
              <FileText size={24} />
            </span>
            <div>
              <h2 id="cv-titre" className="text-titre-2 text-texte-principal">{anglais ? "My CV" : "Mon CV"}</h2>
              <p className="mt-2 text-corps text-texte-secondaire">{anglais ? "Explore my experience, education and skills in one document." : "Retrouvez mon parcours, mes formations et mes compétences dans un seul document."}</p>
            </div>
          </div>
          {disponible ? (
            <a href="/api/cv" download="CV-Abdoulaye-Biaye.pdf" className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-pilule bg-accent px-6 font-medium text-white transition-colors hover:bg-accent-survol">
              <Download size={19} aria-hidden="true" />{anglais ? "Download my CV" : "Télécharger mon CV"}
            </a>
          ) : <p className="text-petit text-texte-secondaire">{anglais ? "CV currently unavailable." : "CV indisponible pour le moment."}</p>}
        </div>
      </Conteneur>
    </section>
  );
}
