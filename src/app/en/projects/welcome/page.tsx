import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import { SelecteurLangue } from "@/components/public/selecteur-langue";

const demoUrl = "https://dakar-connect-joj2026app.lovable.app";

export const metadata: Metadata = {
  title: "Welcome — Dakar Connect | Abdoulaye Biaye",
  description:
    "Case study of Welcome, a digital experience imagined around Dakar Connect and the Dakar 2026 Youth Olympic Games.",
};

const axes = ["Scrum", "Branding", "UI/UX", "Responsive website"];
const modules = [
  { nom: "Transport", detail: "Shuttles with real-time GPS" },
  { nom: "Safety", detail: "SOS, hospitals and alerts" },
  { nom: "Payments", detail: "Orange Money and QR codes" },
  { nom: "Gindima AI", detail: "24/7 assistant in French and Wolof" },
  { nom: "Challenges & rewards", detail: "Earn data plans and points" },
  { nom: "Jambar Band", detail: "Connected NFC wristband" },
  { nom: "Contact", detail: "Registration and assistance" },
];
const colors = [
  { nom: "Black", code: "#000000" },
  { nom: "Green", code: "#086B35" },
  { nom: "Yellow", code: "#EEBE43" },
  { nom: "Red", code: "#C02D26" },
];

export default async function WelcomeCaseStudyPageEn() {
  return (
    <main className="min-h-screen bg-fond-clair pb-20">
      <header className="border-b border-gris-clair bg-fond-clair">
        <Conteneur className="flex h-16 items-center justify-between gap-3">
          <Link
            href="/en"
            aria-label="Return to Abdoulaye Biaye's portfolio homepage"
            className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Logo langue="en" />
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <SelecteurLangue langue="en" />
            <Link
              href="/en/#projets"
              className="inline-flex items-center gap-2 text-petit text-texte-principal hover:text-accent"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              All projects
            </Link>
          </div>
        </Conteneur>
      </header>

      <section className="bg-principale py-14 text-texte-sur-sombre md:py-20">
        <Conteneur className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-4 text-petit font-medium text-accent-logo">
              Case study · Dakar 2026 YOG
            </p>
            <h1 className="mb-6 text-titre-1 md:text-titre-1-md">
              Welcome — Dakar Connect
            </h1>
            <p className="max-w-xl text-corps md:text-corps-md">
              A digital experience designed to bring people closer and simplify
              services around the Dakar 2026 Youth Olympic Games.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Project areas">
              {axes.map((axe) => (
                <li
                  key={axe}
                  className="rounded-pilule border border-white/20 px-4 py-2 text-petit"
                >
                  {axe}
                </li>
              ))}
            </ul>
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-pilule bg-white px-6 font-medium text-principale transition-colors hover:bg-secondaire"
            >
              Visit the site
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="aspect-video w-full overflow-hidden rounded-carte bg-white">
            <Image
              src="/images/projects/welcome/dakar-connect-cover.jpg"
              alt="Dakar Connect logo, enlarged to fill the project card without a circle"
              width={1600}
              height={900}
              priority
              className="h-full w-full object-cover"
            />
          </div>
        </Conteneur>
      </section>

      <Conteneur className="space-y-16 py-14 md:space-y-24 md:py-20">
        <section className="grid gap-6 md:grid-cols-[1fr_2fr]">
          <h2 className="text-titre-2 md:text-titre-2-md">The project</h2>
          <div className="max-w-3xl space-y-4 text-corps text-texte-secondaire md:text-corps-md">
            <p>
              Dakar Connect brings together a mobile app and a smart wristband,
              the Jambar Band, to enhance the Youth Olympic Games experience.
            </p>
            <p>
              The solution is designed for athletes, organizing teams,
              spectators and partners. It aims to provide a smooth, safer and
              connected experience.
            </p>
            <p>
              The demo homepage also highlights the upcoming event and places
              to visit in Senegal.
            </p>
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div className="rounded-carte bg-white p-6 shadow-carte md:p-8">
            <h2 className="mb-4 text-titre-3 md:text-titre-3-md">The challenge</h2>
            <p className="text-corps text-texte-secondaire">
              Bring together useful services for participants in a simple,
              accessible experience that reflects the energy of Dakar 2026.
            </p>
          </div>
          <div className="rounded-carte bg-white p-6 shadow-carte md:p-8">
            <h2 className="mb-4 text-titre-3 md:text-titre-3-md">
              Features shown in the demo
            </h2>
            <ul className="grid gap-4 text-corps text-texte-secondaire sm:grid-cols-2">
              {modules.map((module) => (
                <li key={module.nom} className="flex items-start gap-2">
                  <Check className="mt-1 shrink-0 text-accent" size={18} aria-hidden="true" />
                  <span>
                    <span className="block font-medium text-texte-principal">{module.nom}</span>
                    <span className="text-petit">{module.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-titre-2 md:text-titre-2-md">Visual identity</h2>
            <p className="mt-4 max-w-sm text-corps text-texte-secondaire">
              The symbol combines shapes in motion to represent connection,
              people and collaboration.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {colors.map(({ nom, code }) => (
              <li key={code} className="overflow-hidden rounded-carte bg-white shadow-carte">
                <div className="h-24" style={{ backgroundColor: code }} />
                <div className="p-4">
                  <p className="text-petit font-medium text-texte-principal">{nom}</p>
                  <p className="text-petit text-texte-secondaire">{code}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="charter-title" className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="charter-title" className="text-titre-2 md:text-titre-2-md">
                Dakar Connect brand guidelines
              </h2>
              <p className="mt-2 text-corps text-texte-secondaire">
                View the complete brand guidelines for the Welcome project.
              </p>
            </div>
            <a
              href="/documents/charte-graphique-dakar-connect.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pilule bg-accent px-6 font-medium text-white hover:bg-accent-survol"
            >
              Open the guidelines
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <iframe
            title="Complete Dakar Connect brand guidelines"
            src="/documents/charte-graphique-dakar-connect.pdf#view=FitH"
            className="h-[70vh] min-h-[480px] w-full rounded-carte border border-gris-moyen bg-white"
            loading="lazy"
          />
        </section>

        <section className="rounded-carte bg-secondaire p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-10">
          <div>
            <h2 className="text-titre-3 md:text-titre-3-md">View the project online</h2>
            <p className="mt-2 text-corps text-texte-secondaire">
              Explore the Welcome experience on its demo site.
            </p>
          </div>
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-pilule bg-accent px-6 font-medium text-white hover:bg-accent-survol md:mt-0"
          >
            Open the demo
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </section>
      </Conteneur>
    </main>
  );
}
