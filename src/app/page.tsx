import { BarreNavigation } from "@/components/public/barre-navigation";
import { PiedPage } from "@/components/public/pied-page";
import { Hero } from "@/components/public/hero";
import { APropos } from "@/components/public/a-propos";

export default function Page() {
  return (
    <>
      <BarreNavigation />

      <main className="min-h-screen pt-16">
        <Hero />
        <APropos />
      </main>

      <PiedPage />
    </>
  );
}
