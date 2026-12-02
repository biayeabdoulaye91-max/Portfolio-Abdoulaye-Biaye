import { Wrench } from "lucide-react";

export const dynamic = "force-dynamic";

export default function MaintenancePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-fond-clair px-4 py-12 text-texte-principal">
      <section className="w-full max-w-xl rounded-carte border border-gris-clair bg-white p-8 text-center shadow-sm md:p-12">
        <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-secondaire text-accent" aria-hidden="true"><Wrench size={26} /></span>
        <h1 className="text-titre-2">Le site est en maintenance</h1>
        <p className="mt-4 text-corps text-texte-secondaire">Je prépare quelques améliorations. Le site sera de retour bientôt.</p>
        <p className="mt-4 text-corps text-texte-secondaire" lang="en">I’m making a few improvements. The site will be back soon.</p>
      </section>
    </main>
  );
}
