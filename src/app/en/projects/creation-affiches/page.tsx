import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";

const posters = [
  { name: "Pink October — awareness", file: "octobre-rose.jpg" },
  { name: "Pink October — pink campaign", file: "octobre-rose-pink.jpg" },
  { name: "Nike Air — promotional poster", file: "nike-air.jpg" },
  { name: "Pepsi — advertising design", file: "pepsi.jpg" },
  { name: "Sprite — advertising design", file: "sprite.jpg" },
  { name: "Racheal’s birthday", file: "anniversaire-racheal.jpg" },
  { name: "Chef Kay — grand opening", file: "grand-ouverture.jpg" },
  { name: "HB Safari — travel poster", file: "hb-safari.jpg" },
];

export const metadata: Metadata = {
  title: "Poster design | Abdoulaye Biaye",
  description: "A selection of personal advertising, event and awareness poster designs.",
};

export default function PosterDesignPageEn() {
  return (
    <main className="min-h-screen bg-fond-clair pb-20">
      <header className="border-b border-gris-clair bg-fond-clair">
        <Conteneur className="flex h-16 items-center justify-between gap-3">
          <Link href="/en" aria-label="Return to the portfolio homepage" className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><Logo langue="en" /></Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <SelecteurLangue langue="en" />
            <Link href="/en/#projets" className="inline-flex items-center gap-2 text-petit text-texte-principal hover:text-accent"><ArrowLeft size={16} aria-hidden="true" />All projects</Link>
          </div>
        </Conteneur>
      </header>
      <Conteneur className="py-12 md:py-16">
        <section className="mb-10 max-w-3xl">
          <p className="mb-3 text-petit font-medium text-accent">Personal creation</p>
          <h1 className="text-titre-1 md:text-titre-1-md">Poster design</h1>
          <p className="mt-4 text-corps text-texte-secondaire md:text-corps-md">
            A selection of personal graphic designs, including advertising, event and awareness posters.
          </p>
        </section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posters.map((poster) => (
            <figure key={poster.file} className="overflow-hidden rounded-carte bg-white shadow-carte">
              <div className="relative aspect-[3/4] w-full bg-white">
                <Image
                  src={`/images/affiches/${poster.file}`}
                  alt={poster.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="border-t border-gris-clair px-5 py-4">
                <p className="font-medium text-texte-principal">{poster.name}</p>
                <p className="mt-1 text-petit text-texte-secondaire">Personal graphic design</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Conteneur>
    </main>
  );
}
