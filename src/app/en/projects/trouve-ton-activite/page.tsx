import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";
import { chargerImagesPubliees } from "@/lib/medias-publics";

export const metadata: Metadata = {
  title: "Find an Activity — Yengu | Abdoulaye Biaye",
  description:
    "Yengu leisure app UI mockup and Figma prototype for discovering and booking activities.",
};

const prototypeUrl =
  "https://www.figma.com/proto/C2Lu79DjNTcQRqQPjHA6Rj/YENGU---UI-Design-challenge?node-id=116-2497&p=f&t=ZeizhcqTXtyfS8n5-1&scaling=min-zoom&content-scaling=fixed&page-id=72%3A102&starting-point-node-id=116%3A2497";

const screens = [
  { file: "accueil.webp", title: "Home", alt: "Yengu home screen with categories and trending activities" },
  { file: "activites.webp", title: "Activity categories", alt: "Yengu screen for browsing activity categories" },
  { file: "recherche.webp", title: "Search", alt: "Yengu search screen with suggestions and activity results" },
  { file: "filtres.webp", title: "Filters", alt: "Yengu filters for sports, photography, arts, location, price and date" },
  { file: "planning.webp", title: "Schedule", alt: "Yengu schedule screen with dates and booking options" },
  { file: "reservation-reussie.webp", title: "Booking confirmed", alt: "Successful booking confirmation in Yengu" },
  { file: "assistant-yengu.webp", title: "Assistant", alt: "Conversation with the Yengu assistant about dance studios near Saly" },
];

export default async function FindAnActivityPageEn() {
  const images = await chargerImagesPubliees();
  const cover = images.projets?.["trouve-ton-activite"] ?? images["trouve-ton-activite"];

  return (
    <main className="min-h-screen bg-fond-clair pb-20">
      <header className="border-b border-gris-clair bg-fond-clair">
        <Conteneur className="flex h-16 items-center justify-between gap-3">
          <Link
            href="/en"
            aria-label="Return to Abdoulaye Biaye's portfolio homepage"
            className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Logo langue="en" />
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <SelecteurLangue langue="en" />
            <Link
              href="/en/#projets"
              className="inline-flex items-center gap-2 text-petit text-texte-principal hover:text-accent"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              All projects
            </Link>
          </div>
        </Conteneur>
      </header>

      <Conteneur className="py-12 md:py-16">
        <section className="mb-10 grid gap-6 md:grid-cols-[1fr_2fr] md:items-end">
          <div>
            <p className="mb-3 text-petit font-medium text-accent">Leisure app · Yengu</p>
            <h1 className="text-titre-1 md:text-titre-1-md">Find an activity</h1>
          </div>
          <div className="max-w-2xl space-y-3 text-corps text-texte-secondaire md:text-corps-md">
            <p>
              “Find an activity” is the project title. Yengu is the name of the
              leisure app.
            </p>
            <p>
              The UI mockup and prototype present activity discovery, search,
              filters, scheduling, booking and a conversational assistant.
              Created in Figma.
            </p>
            <a
              href={prototypeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-pilule bg-accent px-6 font-medium text-white hover:bg-accent-survol"
            >
              Open the Figma prototype
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        {cover && (
          <figure className="mb-12 overflow-hidden rounded-carte bg-white shadow-carte">
            <Image
              src={cover.src}
              alt={cover.alt}
              width={1600}
              height={900}
              unoptimized
              priority
              className="aspect-video h-auto w-full object-cover"
            />
          </figure>
        )}

        <section aria-labelledby="yengu-screens" className="space-y-6">
          <div>
            <h2 id="yengu-screens" className="text-titre-2 md:text-titre-2-md">
              Prototype screens
            </h2>
            <p className="mt-2 text-corps text-texte-secondaire">
              User flows shown in the Yengu mobile mockup.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {screens.map((screen) => (
              <figure
                key={screen.file}
                className="overflow-hidden rounded-carte bg-white p-4 shadow-carte"
              >
                <Image
                  src={`/images/projects/trouve-ton-activite/${screen.file}`}
                  alt={screen.alt}
                  width={461}
                  height={1000}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="mx-auto h-auto w-full max-w-[320px]"
                />
                <figcaption className="pt-4 text-center text-titre-3 text-texte-principal">
                  {screen.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </Conteneur>
    </main>
  );
}
