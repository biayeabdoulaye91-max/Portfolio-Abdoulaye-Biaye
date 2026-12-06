import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";
import { chargerContenusPublies } from "@/lib/contenus-publics";

const projetsVideo = {
  "clip-factory-belle": {
    titre: "Clip Factory — Belle",
    description: "Clip musical de Belle. Abdoulaye Biaye y participe comme acteur et directeur artistique.",
    video: "/videos/belle.mp4",
    image: "/images/projects/clip-factory-belle/miniature.jpg",
  },
  "pub-lab-dolima": {
    titre: "Pub Lab — Dolima",
    description: "Publicité Dolima. Abdoulaye Biaye a assuré la direction artistique.",
    video: "/videos/dolima.mp4",
    image: undefined,
  },
} as const;

export const metadata: Metadata = {
  title: "Projet audiovisuel | Abdoulaye Biaye",
  description: "Découvrez les projets audiovisuels d’Abdoulaye Biaye.",
};

export default async function ProjetVideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projetDefaut = projetsVideo[slug as keyof typeof projetsVideo];
  if (!projetDefaut) notFound();

  const contenus = await chargerContenusPublies();
  const projetAdmin = contenus.projets.find((projet) => projet.slug === slug);
  const titre = projetAdmin?.titre || projetDefaut.titre;
  const description = projetAdmin?.description || projetAdmin?.description_courte || projetDefaut.description;
  const technologies = projetAdmin?.technologies ?? [];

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
        <section className="mb-8 max-w-3xl">
          <p className="mb-3 text-petit font-medium text-accent">Projet audiovisuel</p>
          <h1 className="text-titre-1 md:text-titre-1-md">{titre}</h1>
          <p className="mt-4 text-corps text-texte-secondaire md:text-corps-md">{description}</p>
          {technologies.length > 0 && <ul className="mt-5 flex flex-wrap gap-2">{technologies.map((item) => <li key={item} className="rounded-pilule bg-secondaire px-3 py-1 text-petit">{item}</li>)}</ul>}
        </section>
        <div className="overflow-hidden rounded-carte bg-black shadow-carte">
          <video className="aspect-video h-auto w-full" controls playsInline preload="metadata" poster={projetDefaut.image}>
            <source src={projetDefaut.video} type="video/mp4" />
            Votre navigateur ne peut pas lire cette vidéo.
          </video>
        </div>
        {projetDefaut.image && <figure className="mt-10 overflow-hidden rounded-carte bg-white shadow-carte">
          <Image src={projetDefaut.image} alt={`Visuel du projet ${titre}`} width={1920} height={1080} sizes="(max-width: 768px) 100vw, 1100px" className="h-auto w-full" />
          <figcaption className="border-t border-gris-clair px-5 py-3 text-petit text-texte-secondaire">Visuel du projet</figcaption>
        </figure>}
      </Conteneur>
    </main>
  );
}
