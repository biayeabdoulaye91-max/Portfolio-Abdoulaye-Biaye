import type { Metadata } from "next";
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
import { appliquerTraductionsAnglaises, chargerContenusPublies } from "@/lib/contenus-publics";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const contenus = await chargerContenusPublies();
  const anglais = appliquerTraductionsAnglaises(contenus);
  const seo = contenus.contenuAdminActif ? anglais.seo : null;
  const titre = seo?.titre || "Abdoulaye Biaye – Portfolio";
  const description = seo?.description || "Portfolio of Abdoulaye Biaye.";
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  const image = seo?.image_og_chemin && url
    ? `${url}/storage/v1/object/public/portfolio-public/${seo.image_og_chemin.split("/").map(encodeURIComponent).join("/")}`
    : undefined;

  return {
    title: titre,
    description,
    alternates: { canonical: "/en", languages: { fr: "/", en: "/en" } },
    openGraph: {
      title: titre,
      description,
      locale: "en_US",
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function EnglishPage() {
  const [images, contenus] = await Promise.all([chargerImagesPubliees(), chargerContenusPublies()]);
  const modeAdminActif = contenus.contenuAdminActif;
  const anglais = appliquerTraductionsAnglaises(contenus);
  const profil = modeAdminActif ? anglais.profil : null;

  return (
    <>
      <BarreNavigation langue="en" />
      <main className="min-h-screen pt-16">
        <Hero photo={{ src: "/images/portrait-abdoulaye-biaye.webp", alt: "Professional portrait of Abdoulaye Biaye in a white shirt" }} profil={profil} statutProfessionnel={contenus.profil?.statut_professionnel} cvDisponible={Boolean(contenus.profil?.cv_chemin)} langue="en" />
        <APropos profil={profil} langue="en" />
        <Competences competences={modeAdminActif ? anglais.competences : undefined} langue="en" />
        <Projets images={images} projets={modeAdminActif ? anglais.projets : undefined} langue="en" />
        <Experiences experiences={modeAdminActif ? anglais.experiences : undefined} langue="en" />
        <Certifications elements={anglais.certifications} langue="en" />
        <SectionCv disponible={Boolean(contenus.profil?.cv_chemin)} langue="en" />
        <Contact profil={profil} liensSociaux={profil ? anglais.liensSociaux : undefined} langue="en" />
      </main>
      <PiedPage langue="en" liensSociauxPublies={modeAdminActif ? anglais.liensSociaux : null} />
    </>
  );
}
