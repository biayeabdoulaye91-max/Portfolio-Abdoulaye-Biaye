import { Conteneur } from "@/components/ui/conteneur";
import type { ProfilPublie } from "@/lib/contenus-publics";
import type { Langue } from "@/lib/localisation";

// Section À propos (REGLES_DESIGN.md §3, §4 et §7)
// Mobile : une seule colonne
// Ordinateur : deux colonnes, Présentation et Parcours à gauche, Centres d'intérêt à droite
export function APropos({ profil, langue = "fr" }: { profil?: ProfilPublie | null; langue?: Langue }) {
  return (
    <section
      id="a-propos"
      data-scroll-reveal
      className="py-16 md:py-24"
      aria-labelledby="a-propos-titre"
    >
      <Conteneur>
        {/* Titre de section */}
        <h2
          id="a-propos-titre"
          className="mb-8 text-titre-2 md:text-titre-2-md text-texte-principal animate-fondu-vers-haut"
        >
          {langue === "en" ? "About" : "À propos"}
        </h2>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Colonne gauche : Présentation + Parcours */}
          <div className="flex flex-col gap-8 animate-fondu-vers-haut">
            {/* Bloc Présentation */}
            <div>
              <h3 className="mb-4 text-titre-3 md:text-titre-3-md text-texte-principal">
                {langue === "en" ? "Introduction" : "Présentation"}
              </h3>
              <p className="max-w-[65ch] text-corps md:text-corps-md text-texte-secondaire">
                {profil ? (profil.presentation ?? "") : langue === "en" ? (
                  <>
                    I&apos;m Abdoulaye Biaye, a community manager and digital
                    project manager based in Dakar. I hold a specialist
                    certificate in Digital Referent from Orange Digital Center,
                    and combine Scrum project management, graphic design and
                    UI/UX.
                  </>
                ) : (
                  <>
                Je suis <strong>Abdoulaye Biaye</strong>, Référent Digital, j&apos;accompagne les entreprises dans le développement de leur présence en ligne : stratégie sur les réseaux sociaux, gestion de projet Scrum, conception de sites web, design UX/UI et identité de marque. Je conçois des solutions digitales claires et utiles, de l&apos;idée jusqu&apos;à la réalisation. Découvrez mes réalisations ci-dessous.
                  </>
                )}
              </p>
            </div>

            {/* Bloc Parcours */}
            {!profil && <div>
              <h3 className="mb-4 text-titre-3 md:text-titre-3-md text-texte-principal">
                {langue === "en" ? "Background" : "Parcours"}
              </h3>
              <p className="max-w-[65ch] text-corps md:text-corps-md text-texte-secondaire">
                {langue === "en" ? (
                  <>
                    I designed the Tok Tok logo for Orange Digital Center. I
                    also led the Welcome project (Sonatel Academy) using Scrum
                    with a team of five: an app, Dakar Connect, and a
                    responsive website, presented to a jury.
                  </>
                ) : (
                  <>
                J&apos;ai conçu le logo Tok Tok pour Orange Digital Center.
                J&apos;ai aussi piloté en Scrum le projet « Welcome » (Sonatel
                Academy) avec une équipe de 5 : une application, Dakar Connect,
                et un site web responsive, présentés devant un jury.
                  </>
                )}
              </p>
            </div>}
          </div>

          {/* Colonne droite : Centres d'intérêt */}
          {!profil && <div className="animate-fondu-vers-haut">
            <h3 className="mb-4 text-titre-3 md:text-titre-3-md text-texte-principal">
              {langue === "en" ? "Interests" : "Centres d'intérêt"}
            </h3>
            {/* Pastilles : même style que les technologies des cartes de projet */}
            <ul className="flex flex-wrap gap-3">
              {(langue === "en" ? ["Content creation", "Design", "Photography"] : ["Création de contenu", "Design", "Photographie"]).map((interet) => (
                <li
                  key={interet}
                  className="rounded-pilule bg-secondaire px-4 py-2 text-corps text-texte-principal"
                >
                  {interet}
                </li>
              ))}
            </ul>
          </div>}
        </div>
      </Conteneur>
    </section>
  );
}
