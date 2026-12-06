import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";

const logos = [
  { nom: "Airbnb", fichier: "airbnb.png" },
  { nom: "Mastercard", fichier: "mastercard.png" },
  { nom: "Adidas", fichier: "adidas.png" },
  { nom: "Twitter", fichier: "twitter.svg" },
];

export const metadata: Metadata = {
  title: "Reproduction de logo | Abdoulaye Biaye",
  description: "Études personnelles de reproduction graphique de logos.",
};

export default function ReproductionDeLogoPage() {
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
          <h1 className="text-titre-1 md:text-titre-1-md">Reproduction de logo</h1>
          <p className="mt-4 text-corps text-texte-secondaire md:text-corps-md">
            Une sélection d’études graphiques personnelles autour de logos de marques connues. Ces exercices ne sont pas des travaux officiels ni des partenariats avec les marques représentées.
          </p>
        </section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {logos.map((logo) => (
            <figure key={logo.nom} className="overflow-hidden rounded-carte bg-white shadow-carte">
              <div className="relative aspect-square w-full bg-white">
                <Image
                  src={`/images/creations-personnelles/${logo.fichier}`}
                  alt={`Étude personnelle du logo ${logo.nom}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-contain p-8"
                />
              </div>
              <figcaption className="border-t border-gris-clair px-5 py-4">
                <p className="font-medium text-texte-principal">{logo.nom}</p>
                <p className="mt-1 text-petit text-texte-secondaire">Étude graphique personnelle</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Conteneur>
    </main>
  );
}
