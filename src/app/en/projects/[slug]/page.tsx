import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";
import { appliquerTraductionsAnglaises, chargerContenusPublies } from "@/lib/contenus-publics";

const videoPaths: Record<string, { video: string; image?: string }> = {
  "clip-factory-belle": { video: "/videos/belle.mp4", image: "/images/projects/clip-factory-belle/miniature.jpg" },
  "pub-lab-dolima": { video: "/videos/dolima.mp4" },
};

export const metadata: Metadata = {
  title: "Audiovisual project | Abdoulaye Biaye",
  description: "Discover audiovisual projects by Abdoulaye Biaye.",
};

export default async function VideoProjectPageEn({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const media = videoPaths[slug];
  if (!media) notFound();
  const contenus = appliquerTraductionsAnglaises(await chargerContenusPublies());
  const project = contenus.projets.find((item) => item.slug === slug);
  const title = project?.titre || (slug === "clip-factory-belle" ? "Clip Factory — Belle" : "Pub Lab — Dolima");
  const description = project?.description || project?.description_courte || (slug === "clip-factory-belle"
    ? "Music video for Belle. Abdoulaye Biaye appears as an actor and art director."
    : "Dolima advertisement. Abdoulaye Biaye led the art direction.");

  return (
    <main className="min-h-screen bg-fond-clair pb-20">
      <header className="border-b border-gris-clair bg-fond-clair">
        <Conteneur className="flex h-16 items-center justify-between gap-3">
          <Link href="/en" aria-label="Return to the portfolio homepage" className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"><Logo langue="en" /></Link>
          <div className="flex items-center gap-2 sm:gap-4"><SelecteurLangue langue="en" /><Link href="/en/#projets" className="inline-flex items-center gap-2 text-petit text-texte-principal hover:text-accent"><ArrowLeft size={16} aria-hidden="true" />All projects</Link></div>
        </Conteneur>
      </header>
      <Conteneur className="py-12 md:py-16">
        <section className="mb-8 max-w-3xl">
          <p className="mb-3 text-petit font-medium text-accent">Audiovisual project</p>
          <h1 className="text-titre-1 md:text-titre-1-md">{title}</h1>
          <p className="mt-4 text-corps text-texte-secondaire md:text-corps-md">{description}</p>
          {project?.technologies.length ? <ul className="mt-5 flex flex-wrap gap-2">{project.technologies.map((item) => <li key={item} className="rounded-pilule bg-secondaire px-3 py-1 text-petit">{item}</li>)}</ul> : null}
        </section>
        <div className="overflow-hidden rounded-carte bg-black shadow-carte"><video className="aspect-video h-auto w-full" controls playsInline preload="metadata" poster={media.image}><source src={media.video} type="video/mp4" />Your browser cannot play this video.</video></div>
      </Conteneur>
    </main>
  );
}
