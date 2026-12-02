import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";
import { chargerImagesPubliees } from "@/lib/medias-publics";

export const metadata: Metadata = {
  title: "Trouve ton activité — Yengu | Abdoulaye Biaye",
  description:
    "Maquette UI et prototype Figma de Yengu, une application de loisirs pour trouver et réserver des activités.",
};

const prototypeUrl =
  "https://www.figma.com/proto/C2Lu79DjNTcQRqQPjHA6Rj/YENGU---UI-Design-challenge?node-id=116-2497&p=f&t=ZeizhcqTXtyfS8n5-1&scaling=min-zoom&content-scaling=fixed&page-id=72%3A102&starting-point-node-id=116%3A2497";

const ecrans = [
  { fichier: "accueil.webp", titre: "Accueil", alt: "Écran d’accueil Yengu avec les catégories et les activités tendance" },
  { fichier: "activites.webp", titre: "Catégories d’activités", alt: "Écran Yengu de navigation par catégories d’activités" },
  { fichier: "recherche.webp", titre: "Recherche", alt: "Écran de recherche Yengu avec suggestions et résultats d’activités" },
  { fichier: "filtres.webp", titre: "Filtres", alt: "Écran des filtres Yengu pour le sport, la photo, les arts, le lieu, le prix et la date" },
  { fichier: "planning.webp", titre: "Planning", alt: "Écran du planning Yengu avec les dates et les options de réservation" },
  { fichier: "reservation-reussie.webp", titre: "Réservation réussie", alt: "Confirmation de réservation réussie dans Yengu" },
  { fichier: "assistant-yengu.webp", titre: "Assistant", alt: "Échange avec l’assistant Yengu au sujet des centres de danse près de Saly" },
];

export default async function TrouveTonActivitePage() {
  const images = await chargerImagesPubliees();
  const couverture = images.projets?.["trouve-ton-activite"] ?? images["trouve-ton-activite"];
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
            <p className="mb-3 text-petit font-medium text-accent">Application de loisirs · Yengu</p>
            <h1 className="text-titre-1 md:text-titre-1-md">Trouve ton activité</h1>
          </div>
          <div className="max-w-2xl space-y-3 text-corps text-texte-secondaire md:text-corps-md">
            <p>
              « Trouve ton activité » est le nom du projet. Yengu est le nom de
              l’application de loisirs.
            </p>
            <p>
              La maquette UI et le prototype présentent la découverte
              d’activités, la recherche, les filtres, le planning, la
              réservation et un assistant conversationnel. Réalisés sur Figma.
            </p>
            <a
              href={prototypeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-pilule bg-accent px-6 font-medium text-white hover:bg-accent-survol"
            >
              Ouvrir le prototype Figma
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        {couverture && (
          <figure className="mb-12 overflow-hidden rounded-carte bg-white shadow-carte">
            <Image
              src={couverture.src}
              alt={couverture.alt}
              width={1600}
              height={900}
              unoptimized
              priority
              className="aspect-video h-auto w-full object-cover"
            />
          </figure>
        )}

        <section aria-labelledby="yengu-ecrans" className="space-y-6">
          <div>
            <h2 id="yengu-ecrans" className="text-titre-2 md:text-titre-2-md">
              Écrans du prototype
            </h2>
            <p className="mt-2 text-corps text-texte-secondaire">
              Parcours présentés dans la maquette mobile de Yengu.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ecrans.map((ecran) => (
              <figure
                key={ecran.fichier}
                className="overflow-hidden rounded-carte bg-white p-4 shadow-carte"
              >
                <Image
                  src={`/images/projects/trouve-ton-activite/${ecran.fichier}`}
                  alt={ecran.alt}
                  width={461}
                  height={1000}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="mx-auto h-auto w-full max-w-[320px]"
                />
                <figcaption className="pt-4 text-center text-titre-3 text-texte-principal">
                  {ecran.titre}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </Conteneur>
    </main>
  );
}
