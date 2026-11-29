import { BarreNavigation } from "@/components/public/barre-navigation";
import { PiedPage } from "@/components/public/pied-page";
import { CarteProjet } from "@/components/public/carte-projet";
import { Conteneur } from "@/components/ui/conteneur";
import { Bouton } from "@/components/ui/bouton";

// Page de vérification des composants de base (Étape 5)
// Tout le contenu ci-dessous est TEMPORAIRE — il sera remplacé par les vraies sections
export default function Page() {
  return (
    <>
      {/* Barre de navigation fixe */}
      <BarreNavigation />

      {/* Contenu principal avec espace pour la barre fixe (h-16 = 64px) */}
      <main className="min-h-screen pt-16">
        <Conteneur className="py-16">
          {/* Titre de la page de vérification (temporaire) */}
          <div className="mb-12">
            <p className="mb-2 text-petit text-accent">
              TEMPORAIRE — Page de vérification des composants
            </p>
            <h1 className="text-titre-1 md:text-titre-1-md text-texte-principal">
              Composants de base
            </h1>
          </div>

          {/* Section boutons (temporaire) */}
          <section className="mb-16" aria-labelledby="titre-boutons">
            <h2
              id="titre-boutons"
              className="mb-6 text-titre-2 md:text-titre-2-md text-texte-principal"
            >
              Boutons
            </h2>
            <div className="flex flex-wrap gap-4">
              <Bouton variante="principal">Bouton principal</Bouton>
              <Bouton variante="secondaire">Bouton secondaire</Bouton>
              <Bouton variante="texte">Bouton texte</Bouton>
              <Bouton variante="principal" disabled>
                Désactivé
              </Bouton>
            </div>
          </section>

          {/* Section cartes de projet (temporaire) */}
          <section aria-labelledby="titre-cartes">
            <h2
              id="titre-cartes"
              className="mb-6 text-titre-2 md:text-titre-2-md text-texte-principal"
            >
              Cartes de projet
            </h2>
            {/* Grille responsive : 1 colonne mobile, 2 tablette, 3 ordinateur (REGLES_DESIGN.md §4) */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              <CarteProjet
                titre="Projet exemple (temporaire)"
                description="Description courte du projet sur deux lignes maximum, pour vérifier l'affichage de la carte."
                technologies={["React", "TypeScript", "Tailwind"]}
                lienDemo="#"
                lienCode="#"
                imageAlt="Capture d'écran du projet exemple (temporaire)"
              />
              <CarteProjet
                titre="Autre projet (temporaire)"
                description="Une autre description de projet pour vérifier le comportement de la grille sur plusieurs colonnes."
                technologies={["Next.js", "Supabase"]}
                lienDemo="#"
                imageAlt="Capture d'écran de l'autre projet (temporaire)"
              />
              <CarteProjet
                titre="Troisième projet (temporaire)"
                description="Troisième projet de test pour remplir la grille à trois colonnes sur ordinateur."
                technologies={["Node.js", "PostgreSQL"]}
                lienCode="#"
                imageAlt="Capture d'écran du troisième projet (temporaire)"
              />
            </div>
          </section>
        </Conteneur>
      </main>

      {/* Pied de page */}
      <PiedPage />
    </>
  );
}
