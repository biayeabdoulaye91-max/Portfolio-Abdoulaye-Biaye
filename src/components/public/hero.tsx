import { Conteneur } from "@/components/ui/conteneur";
import { Bouton } from "@/components/ui/bouton";
import type { ImagePortfolio } from "@/lib/medias-publics";
import type { ProfilPublie } from "@/lib/contenus-publics";
import type { Langue } from "@/lib/localisation";

// Section Hero (REGLES_DESIGN.md §5 et §7)
// Mobile : une colonne, photo au-dessus du texte
// Ordinateur : deux colonnes, texte à gauche, photo à droite
export function Hero({ photo, profil, langue = "fr" }: { photo?: ImagePortfolio; profil?: ProfilPublie | null; langue?: Langue }) {
  return (
    <section className="py-16 md:py-24" aria-labelledby="hero-titre">
      <Conteneur>
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          {/* Colonne texte (à gauche sur ordinateur, en bas sur mobile) */}
          <div className="order-2 flex max-w-[65ch] flex-col gap-6 animate-fondu-vers-haut lg:order-1 lg:flex-1">
            <p className="text-petit font-medium text-accent">
              {profil?.titre ?? (langue === "en" ? "Community Manager & Digital Project Manager" : "Community Manager & Chef de projet digital")}
            </p>

            {/* Titre principal (h1) */}
            <h1
              id="hero-titre"
              className="text-titre-1 md:text-titre-1-md text-texte-principal"
            >
              {profil?.nom ?? "Abdoulaye Biaye"}
            </h1>

            {/* Accroche */}
            <p className="text-corps md:text-corps-md text-texte-secondaire">
              {profil?.accroche ?? (langue === "en"
                ? "I bring project management, design and social media together to support your brand."
                : "Je mets la gestion de projet, le design et les réseaux sociaux au service de votre marque.")}
            </p>

            {/* Boutons d'action */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Bouton variante="principal" href="#projets">
                {langue === "en" ? "View my projects" : "Voir mes projets"}
              </Bouton>
              <Bouton variante="secondaire" href="#contact">
                {langue === "en" ? "Contact me" : "Me contacter"}
              </Bouton>
              {profil?.cv_chemin && <Bouton variante="texte" href="/api/cv">{langue === "en" ? "Download my CV" : "Télécharger mon CV"}</Bouton>}
            </div>
          </div>

          {/* Colonne photo (à droite sur ordinateur, au-dessus sur mobile) */}
          <div className="order-1 lg:order-2 lg:flex-1">
            {/* Emplacement provisoire (temporaire) — la vraie photo viendra depuis l'admin */}
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photo.src}
                alt={photo.alt}
                className="mx-auto h-48 w-48 rounded-full object-cover md:h-64 md:w-64 lg:h-80 lg:w-80"
              />
            ) : (
              <div
                role="img"
                aria-label={langue === "en" ? "Profile photo of Abdoulaye Biaye (coming soon)" : "Photo de profil d'Abdoulaye Biaye (à venir)"}
                className="mx-auto flex h-48 w-48 items-center justify-center rounded-full bg-secondaire md:h-64 md:w-64 lg:h-80 lg:w-80"
              >
                <span className="text-petit text-texte-secondaire">
                  {langue === "en" ? "Photo coming soon" : "Photo à venir"}
                </span>
              </div>
            )}
          </div>
        </div>
      </Conteneur>
    </section>
  );
}
