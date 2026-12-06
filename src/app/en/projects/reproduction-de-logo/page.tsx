import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";

const logos = [
  { name: "Airbnb", file: "airbnb.png" },
  { name: "Mastercard", file: "mastercard.png" },
  { name: "Adidas", file: "adidas.png" },
  { name: "Twitter", file: "twitter.svg" },
];

export const metadata: Metadata = {
  title: "Logo reproduction | Abdoulaye Biaye",
  description: "Personal graphic studies reproducing logos.",
};

export default function LogoReproductionPageEn() {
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
          <h1 className="text-titre-1 md:text-titre-1-md">Logo reproduction</h1>
          <p className="mt-4 text-corps text-texte-secondaire md:text-corps-md">
            A selection of personal graphic studies based on well-known brand logos. These are not official works or partnerships with the brands shown.
          </p>
        </section>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {logos.map((logo) => (
            <figure key={logo.name} className="overflow-hidden rounded-carte bg-white shadow-carte">
              <div className="relative aspect-square w-full bg-white">
                <Image
                  src={`/images/creations-personnelles/${logo.file}`}
                  alt={`Personal study of the ${logo.name} logo`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-contain p-8"
                />
              </div>
              <figcaption className="border-t border-gris-clair px-5 py-4">
                <p className="font-medium text-texte-principal">{logo.name}</p>
                <p className="mt-1 text-petit text-texte-secondaire">Personal graphic study</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Conteneur>
    </main>
  );
}
