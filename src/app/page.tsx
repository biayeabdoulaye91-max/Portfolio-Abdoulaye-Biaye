import { BarreNavigation } from "@/components/public/barre-navigation";
import { PiedPage } from "@/components/public/pied-page";
import { Hero } from "@/components/public/hero";
import { APropos } from "@/components/public/a-propos";
import { Competences } from "@/components/public/competences";
import { Projets } from "@/components/public/projets";
import { Experiences } from "@/components/public/experiences";
import { Contact } from "@/components/public/contact";

export default function Page() {
  return (
    <>
      <BarreNavigation />

      <main className="min-h-screen pt-16">
        <Hero />
        <APropos />
        <Competences />
        <Projets />
        <Experiences />
        <Contact />
      </main>

      <PiedPage />
    </>
  );
}
