import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";
import { chargerImagesPubliees } from "@/lib/medias-publics";

const prototypeInaUrl =
  "https://www.figma.com/proto/E1ZjLtpeMUsmXpre1SKBNG/INA-Store-%E2%80%93-UI-Design-Challenge--copie-?node-id=2021-246&p=f&t=iOslC3mhaWKKxLaC-1&scaling=min-zoom&content-scaling=fixed&page-id=1%3A3&starting-point-node-id=2021%3A246&show-proto-sidebar=1";

export const metadata: Metadata = {
  title: "INA Store — Maquette desktop | Abdoulaye Biaye",
  description:
    "Maquettes desktop et mobile du projet e-commerce de mode INA Store.",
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
              Maquette desktop et mobile d’un site e-commerce de mode, avec une
              direction visuelle éditoriale et une présentation des collections.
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

        <section className="mt-16 space-y-8" aria-labelledby="ina-mobile-title">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="ina-mobile-title" className="text-titre-2 md:text-titre-2-md">
                Parcours mobile
              </h2>
              <p className="mt-2 text-corps text-texte-secondaire">
                Fais défiler la maquette complète ou découvre le prototype interactif.
              </p>
            </div>
            <a
              href={prototypeInaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pilule bg-accent px-6 font-medium text-white hover:bg-accent-survol"
            >
              Ouvrir le prototype Figma
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <figure className="overflow-hidden rounded-carte bg-white shadow-carte">
              <div
                className="mx-auto max-h-[720px] max-w-[390px] overflow-y-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                tabIndex={0}
                aria-label="Faire défiler la maquette mobile complète de la page d’accueil INA Store"
              >
                <Image
                  src="/images/projects/ina-store/mobile-home.jpg"
                  alt="Maquette mobile complète de la page d’accueil et des collections INA Store"
                  width={320}
                  height={8400}
                  sizes="(max-width: 768px) 100vw, 390px"
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="border-t border-gris-clair px-5 py-3 text-petit text-texte-secondaire">
                Page d’accueil mobile — parcours complet
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-carte bg-principale shadow-carte">
              <Image
                src="/images/projects/ina-store/mobile-newsletter-confirmation.png"
                alt="Message de confirmation après inscription à la newsletter INA Store"
                width={390}
                height={844}
                sizes="(max-width: 768px) 100vw, 390px"
                loading="lazy"
                className="mx-auto h-auto w-full max-w-[390px]"
              />
              <figcaption className="bg-white px-5 py-3 text-petit text-texte-secondaire">
                Confirmation d’inscription à la newsletter
              </figcaption>
            </figure>
          </div>
        </section>
      </Conteneur>
    </main>
  );
}
