import { Conteneur } from "@/components/ui/conteneur";
import { Bouton } from "@/components/ui/bouton";
import { trouverPhotoProfil, type MediaPortfolio, type ProfilPortfolio } from "@/lib/supabase/portfolio";

type HeroProps = {
  profil?: ProfilPortfolio | null;
  medias?: MediaPortfolio[];
};

export function Hero({ profil, medias = [] }: HeroProps) {
  const photoSrc =
    profil?.photo_confirmee === true ? trouverPhotoProfil(medias) : null;

  return (
    <section className="py-16 md:py-24" aria-labelledby="hero-titre">
      <Conteneur>
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="order-2 flex max-w-[65ch] flex-col gap-6 animate-fondu-vers-haut lg:order-1 lg:flex-1">
            <p className="text-petit font-medium text-accent">
              {profil?.titre || "Community Manager & Chef de projet digital"}
            </p>

            <h1
              id="hero-titre"
              className="text-titre-1 md:text-titre-1-md text-texte-principal"
            >
              {profil?.nom || "Abdoulaye Biaye"}
            </h1>

            <p className="text-corps md:text-corps-md text-texte-secondaire">
              {profil?.accroche ||
                "Je mets la gestion de projet, le design et les réseaux sociaux au service de votre marque."}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Bouton variante="principal" href="#projets">
                Voir mes projets
              </Bouton>
              <Bouton variante="secondaire" href="#contact">
                Me contacter
              </Bouton>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:flex-1">
            {photoSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photoSrc}
                alt={medias.find((media) => trouverPhotoProfil([media]) === photoSrc)?.texte_alternatif || `Photo de profil de ${profil?.nom || "Abdoulaye Biaye"}`}
                className="mx-auto h-48 w-48 rounded-full object-cover md:h-64 md:w-64 lg:h-80 lg:w-80"
              />
            ) : (
              <div
                role="img"
                aria-label="Photo de profil d'Abdoulaye Biaye"
                className="mx-auto flex h-48 w-48 items-center justify-center rounded-full bg-secondaire md:h-64 md:w-64 lg:h-80 lg:w-80"
              >
                <span className="text-petit text-texte-secondaire">
                  Photo à ajouter dans Supabase
                </span>
              </div>
            )}
          </div>
        </div>
      </Conteneur>
    </section>
  );
}
