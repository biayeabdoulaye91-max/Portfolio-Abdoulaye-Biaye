import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";

export default function EnglishNotFound() {
  return (
    <main className="min-h-screen bg-fond-clair">
      <header className="border-b border-gris-clair">
        <Conteneur className="flex h-16 items-center justify-between">
          <Link
            href="/en"
            aria-label="Return to Abdoulaye Biaye's portfolio homepage"
            className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Logo langue="en" />
          </Link>
          <SelecteurLangue langue="en" />
        </Conteneur>
      </header>

      <Conteneur className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-16 text-center">
        <p className="mb-3 text-petit font-medium text-accent">Error 404</p>
        <h1 className="max-w-2xl text-titre-1 md:text-titre-1-md">
          This page can&apos;t be found
        </h1>
        <p className="mt-4 max-w-xl text-corps text-texte-secondaire md:text-corps-md">
          This link doesn&apos;t lead to a portfolio page. Return home or
          explore the projects.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/en"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pilule bg-accent px-6 font-medium text-white hover:bg-accent-survol focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to home
          </Link>
          <Link
            href="/en/#projets"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pilule border-2 border-principale px-6 font-medium text-principale hover:bg-secondaire focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            View projects
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </Conteneur>
    </main>
  );
}
