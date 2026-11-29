import { Conteneur } from "@/components/ui/conteneur";

// Section À propos (REGLES_DESIGN.md §3, §4 et §7)
// Mobile : une seule colonne
// Ordinateur : deux colonnes, Présentation et Parcours à gauche, Centres d'intérêt à droite
export function APropos() {
  return (
    <section
      id="a-propos"
      className="py-16 md:py-24"
      aria-labelledby="a-propos-titre"
    >
      <Conteneur>
        {/* Titre de section */}
        <h2
          id="a-propos-titre"
          className="mb-8 text-titre-2 md:text-titre-2-md text-texte-principal animate-fondu-vers-haut"
        >
          À propos
        </h2>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Colonne gauche : Présentation + Parcours */}
          <div className="flex flex-col gap-8 animate-fondu-vers-haut">
            {/* Bloc Présentation */}
            <div>
              <h3 className="mb-4 text-titre-3 md:text-titre-3-md text-texte-principal">
                Présentation
              </h3>
              <p className="max-w-[65ch] text-corps md:text-corps-md text-texte-secondaire">
                Je suis Abdoulaye Biaye, community manager et chef de projet
                digital à Dakar. Titulaire d&apos;un certificat de spécialisation
                en Référent Digital (Orange Digital Center), j&apos;associe
                gestion de projet en méthode Scrum, design graphique et UI/UX.
              </p>
            </div>

            {/* Bloc Parcours */}
            <div>
              <h3 className="mb-4 text-titre-3 md:text-titre-3-md text-texte-principal">
                Parcours
              </h3>
              <p className="max-w-[65ch] text-corps md:text-corps-md text-texte-secondaire">
                J&apos;ai conçu le logo Tok Tok pour Orange Digital Center.
                J&apos;ai aussi piloté en Scrum le projet « Welcome » (Sonatel
                Academy) avec une équipe de 5 : une application, Dakar Connect,
                et un site web responsive, présentés devant un jury.
              </p>
            </div>
          </div>

          {/* Colonne droite : Centres d'intérêt */}
          <div className="animate-fondu-vers-haut">
            <h3 className="mb-4 text-titre-3 md:text-titre-3-md text-texte-principal">
              Centres d&apos;intérêt
            </h3>
            {/* Pastilles : même style que les technologies des cartes de projet */}
            <ul className="flex flex-wrap gap-3">
              {["Création de contenu", "Design", "Photographie"].map((interet) => (
                <li
                  key={interet}
                  className="rounded-pilule bg-secondaire px-4 py-2 text-corps text-texte-principal"
                >
                  {interet}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Conteneur>
    </section>
  );
}
