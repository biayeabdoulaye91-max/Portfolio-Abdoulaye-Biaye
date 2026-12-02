import { BarreNavigation } from "@/components/public/barre-navigation";
import { PiedPage } from "@/components/public/pied-page";
import { Hero } from "@/components/public/hero";
import { APropos } from "@/components/public/a-propos";
import { Competences } from "@/components/public/competences";
import { Projets } from "@/components/public/projets";
import { Experiences } from "@/components/public/experiences";
import { Contact } from "@/components/public/contact";
import { getPortfolioData } from "@/lib/supabase/portfolio";

// Le contenu portfolio est lu côté serveur afin de garder la clé Supabase privée.
export const dynamic = "force-dynamic";

export default async function Page() {
  const portfolio = await getPortfolioData();

  return (
    <>
      <BarreNavigation />

      <main className="min-h-screen pt-16">
        <Hero profil={portfolio.profil} medias={portfolio.medias} />
        <APropos />
        <Competences />
        <Projets projets={portfolio.projets} medias={portfolio.medias} />
        <Experiences />
        <Contact />
      </main>

      <PiedPage />
    </>
  );
}
