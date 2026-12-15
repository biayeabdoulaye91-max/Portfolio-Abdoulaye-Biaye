import { Award, ExternalLink } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import type { CertificationPubliee } from "@/lib/contenus-publics";
import type { Langue } from "@/lib/localisation";

export function Certifications({ elements, langue = "fr" }: { elements: CertificationPubliee[]; langue?: Langue }) {
  if (!elements.length) return null;
  return (
    <section id="certifications" data-scroll-reveal className="py-16 md:py-24" aria-labelledby="certifications-titre">
      <Conteneur>
        <h2 id="certifications-titre" className="mb-8 text-titre-2 md:text-titre-2-md text-texte-principal">
          {langue === "en" ? "Certifications" : "Certifications"}
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {elements.map((item) => {
            const date = new Date(item.date_obtention + "T00:00:00");
            const dateTexte = Number.isNaN(date.getTime()) ? item.date_obtention : date.toLocaleDateString(langue === "en" ? "en-US" : "fr-FR", { year: "numeric", month: "long" });
            return (
              <article key={item.id} className="rounded-carte border border-gris-clair bg-white p-6 shadow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-carte-survol motion-reduce:transform-none motion-reduce:transition-none">
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondaire text-accent" aria-hidden="true"><Award size={22} /></span>
                <h3 className="text-titre-3 text-texte-principal">{item.titre}</h3>
                <p className="mt-2 text-corps font-medium text-texte-principal">{item.organisme}</p>
                <p className="mt-1 text-petit text-texte-secondaire">{dateTexte}</p>
                {item.description && <p className="mt-3 text-corps text-texte-secondaire">{item.description}</p>}
                {item.url_verification && <a href={item.url_verification} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-champ bg-accent px-4 py-2 text-petit font-medium text-white transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-accent-survol active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none">
                  {/[.]pdf(?:[?#]|$)/i.test(item.url_verification)
                    ? langue === "en" ? "View certificate" : "Voir le certificat"
                    : langue === "en" ? "Verify certification" : "Vérifier la certification"}
                  <ExternalLink size={15} aria-hidden="true" />
                </a>}
              </article>
            );
          })}
        </div>
      </Conteneur>
    </section>
  );
}
