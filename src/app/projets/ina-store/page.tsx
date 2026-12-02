import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";
import { chargerImagesPubliees } from "@/lib/medias-publics";

export const metadata: Metadata = {
  title: "INA Store — Maquette desktop | Abdoulaye Biaye",
  description:
    "Maquette desktop d’un site e-commerce de mode INA Store. La version mobile est à venir.",
};

export default async function InaStorePage() {
  const images = await chargerImagesPubliees();
  const couverture = images.projets?.["ina-store"] ?? images["ina-store"];
  return (
    <main className="min-h-screen bg-fond-clair pb-20">
      <header className="border-b border-gris-clair bg-fond-clair">
        <Conteneur className="flex h-16 items-center justify-between gap-3">
          <Link href="/" aria-label="Retour à l’accueil du portfolio" className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <Logo />
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <SelecteurLangue langue="fr" />
            <Link
              href="/#projets"
              className="inline-flex items-center gap-2 text-petit text-texte-principal hover:text-accent"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Tous les projets
            </Link>
          </div>
        </Conteneur>
      </header>

      <Conteneur className="py-12 md:py-16">
        <section className="mb-10 grid gap-6 md:grid-cols-[1fr_2fr] md:items-end">
          <div>
            <p className="mb-3 text-petit font-medium text-accent">UI Design Challenge</p>
            <h1 className="text-titre-1 md:text-titre-1-md">INA Store</h1>
          </div>
          <div className="max-w-2xl text-corps text-texte-secondaire md:text-corps-md">
            <p>
              Maquette desktop d’un site e-commerce de mode, avec une direction
              visuelle éditoriale et une présentation des collections.
            </p>
            <p className="mt-3 font-medium text-texte-principal">
              La maquette mobile n’est pas encore prête.
            </p>
          </div>
        </section>

        <figure className="overflow-hidden rounded-carte bg-white shadow-carte">
          <Image
            src={couverture?.src ?? "/images/projects/ina-store/desktop-full.webp"}
            alt={couverture?.alt ?? "Maquette desktop complète de la page d’accueil INA Store, boutique de mode en ligne"}
            width={1050}
            height={4284}
            unoptimized={Boolean(couverture)}
            sizes="(max-width: 768px) 100vw, 1050px"
            priority
            className="h-auto w-full"
          />
          <figcaption className="border-t border-gris-clair px-5 py-3 text-petit text-texte-secondaire">
            Maquette desktop — page d’accueil complète
          </figcaption>
        </figure>
      </Conteneur>
    </main>
  );
}
