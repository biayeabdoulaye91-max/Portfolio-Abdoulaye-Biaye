import { BarreNavigation } from "@/components/public/barre-navigation";
import { PiedPage } from "@/components/public/pied-page";
import { Hero } from "@/components/public/hero";
import { APropos } from "@/components/public/a-propos";
import { Competences } from "@/components/public/competences";
import { Projets } from "@/components/public/projets";
import { Experiences } from "@/components/public/experiences";
import { Certifications } from "@/components/public/certifications";
import { Contact } from "@/components/public/contact";
import { SectionCv } from "@/components/public/section-cv";
import { chargerImagesPubliees } from "@/lib/medias-publics";
import { chargerContenusPublies } from "@/lib/contenus-publics";
import type { Metadata } from "next";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const contenus = await chargerContenusPublies();
  if (!contenus.contenuAdminActif) return {};
  const { seo } = contenus;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const image = seo?.image_og_chemin && url
    ? `${url}/storage/v1/object/public/portfolio-public/${seo.image_og_chemin.split("/").map(encodeURIComponent).join("/")}`
    : undefined;
  return {
    ...(seo?.titre ? { title: seo.titre } : {}),
    ...(seo?.description ? { description: seo.description } : {}),
    ...(image ? { openGraph: { images: [image] } } : {}),
  };
}

export default async function Page() {
  const [images, contenus] = await Promise.all([chargerImagesPubliees(), chargerContenusPublies()]);
  const modeAdminActif = contenus.contenuAdminActif;
  const profil = modeAdminActif ? contenus.profil : null;

  return (
    <>
      <BarreNavigation />

      <main className="min-h-screen pt-16">
        <Hero photo={{ src: "/images/portrait-abdoulaye-biaye.webp", alt: "Portrait professionnel d'Abdoulaye Biaye en chemise blanche" }} profil={profil} statutProfessionnel={contenus.profil?.statut_professionnel} cvDisponible={Boolean(contenus.profil?.cv_chemin)} />
        <APropos profil={profil} />
        <Competences competences={modeAdminActif ? contenus.competences : undefined} />
        <Projets images={images} projets={modeAdminActif ? contenus.projets : undefined} />
        <Experiences experiences={modeAdminActif ? contenus.experiences : undefined} />
        <Certifications elements={contenus.certifications} />
        <SectionCv disponible={Boolean(contenus.profil?.cv_chemin)} />
        <Contact profil={profil} liensSociaux={profil ? contenus.liensSociaux : undefined} />
      </main>

      <PiedPage liensSociauxPublies={modeAdminActif ? contenus.liensSociaux : null} />
    </>
  );
}
