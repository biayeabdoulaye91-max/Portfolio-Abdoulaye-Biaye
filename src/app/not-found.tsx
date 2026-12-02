import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-fond-clair">
      <header className="border-b border-gris-clair">
        <Conteneur className="flex h-16 items-center justify-between">
          <Link href="/" aria-label="Retour à l’accueil du portfolio" className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <Logo />
          </Link>
          <SelecteurLangue langue="fr" />
        </Conteneur>
      </header>

      <Conteneur className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center py-16 text-center">
        <p className="mb-3 text-petit font-medium text-accent">Erreur 404</p>
        <h1 className="max-w-2xl text-titre-1 md:text-titre-1-md">
          Cette page est introuvable
        </h1>
        <p className="mt-4 max-w-xl text-corps text-texte-secondaire md:text-corps-md">
          Le lien ne mène à aucune page du portfolio. Reviens à l’accueil ou
          consulte les projets.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pilule bg-accent px-6 font-medium text-white hover:bg-accent-survol"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Retour à l’accueil
          </Link>
          <Link
            href="/#projets"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pilule border-2 border-principale px-6 font-medium text-principale hover:bg-secondaire"
          >
            Voir les projets
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </Conteneur>
    </main>
  );
}
