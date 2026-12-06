import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";

const affiches = [
  { nom: "Octobre Rose — sensibilisation", fichier: "octobre-rose.jpg" },
  { nom: "Octobre Rose — campagne rose", fichier: "octobre-rose-pink.jpg" },
  { nom: "Nike Air — affiche promotionnelle", fichier: "nike-air.jpg" },
  { nom: "Pepsi — création publicitaire", fichier: "pepsi.jpg" },
  { nom: "Sprite — création publicitaire", fichier: "sprite.jpg" },
  { nom: "Anniversaire de Racheal", fichier: "anniversaire-racheal.jpg" },
  { nom: "Chef Kay — ouverture", fichier: "grand-ouverture.jpg" },
  { nom: "HB Safari — affiche de voyage", fichier: "hb-safari.jpg" },
];

export const metadata: Metadata = {
  title: "Création d’affiches | Abdoulaye Biaye",
  description: "Sélection de créations personnelles d’affiches publicitaires, événementielles et de sensibilisation.",
};

export default function CreationAffichesPage() {
  return (
    <main className="min-h-screen bg-fond-clair pb-20">
      <header className="border-b border-gris-clair bg-fond-clair">
        <Conteneur className="flex h-16 items-center justify-between gap-3">
          <Link href="/" aria-label="Retour à l’accueil du portfolio" className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><Logo /></Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <SelecteurLangue langue="fr" />
            <Link href="/#projets" className="inline-flex items-center gap-2 text-petit text-texte-principal hover:text-accent"><ArrowLeft size={16} aria-hidden="true" />Tous les projets</Link>
          </div>
        </Conteneur>
      </header>
      <Conteneur className="py-12 md:py-16">
        <section className="mb-10 max-w-3xl">
          <p className="mb-3 text-petit font-medium text-accent">Création personnelle</p>
          <h1 className="text-titre-1 md:text-titre-1-md">Création d’affiches</h1>
          <p className="mt-4 text-corps text-texte-secondaire md:text-corps-md">
            Une sélection de créations graphiques personnelles : affiches publicitaires, événementielles et de sensibilisation.
          </p>
        </section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {affiches.map((affiche) => (
            <figure key={affiche.fichier} className="overflow-hidden rounded-carte bg-white shadow-carte">
              <div className="relative aspect-[3/4] w-full bg-white">
                <Image
                  src={`/images/affiches/${affiche.fichier}`}
                  alt={affiche.nom}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="border-t border-gris-clair px-5 py-4">
                <p className="font-medium text-texte-principal">{affiche.nom}</p>
                <p className="mt-1 text-petit text-texte-secondaire">Création graphique personnelle</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Conteneur>
    </main>
  );
}
