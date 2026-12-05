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
    "Étude de cas Welcome, une expérience numérique imaginée autour de Dakar Connect et des JOJ Dakar 2026.",
};

const axes = ["Scrum", "Branding", "UI/UX", "Site responsive"];
const modules = [
  { nom: "Transport", detail: "Navettes avec GPS en temps réel" },
  { nom: "Sécurité", detail: "SOS, hôpitaux et alertes" },
  { nom: "Paiement", detail: "Orange Money et QR code" },
  { nom: "IA Gindima", detail: "Assistant en français et wolof, 24/7" },
  { nom: "Défis & récompenses", detail: "Gagner des forfaits data et des points" },
  { nom: "Jambar Band", detail: "Bracelet NFC connecté" },
  { nom: "Contact", detail: "Inscription et assistance" },
];
const couleurs = [
  { nom: "Noir", code: "#000000" },
  { nom: "Vert", code: "#086B35" },
  { nom: "Jaune", code: "#EEBE43" },
  { nom: "Rouge", code: "#C02D26" },
];

export default async function WelcomeCaseStudyPage() {
  return (
    <main className="min-h-screen bg-fond-clair pb-20">
      <header className="border-b border-gris-clair bg-fond-clair">
        <Conteneur className="flex h-16 items-center justify-between gap-3">
          <Link href="/" aria-label="Retour à l’accueil du portfolio" className="rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <Logo />
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <SelecteurLangue langue="fr" />
            <Link
              href="/#projets"
              className="inline-flex items-center gap-2 text-petit text-texte-principal hover:text-accent"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Tous les projets
            </Link>
          </div>
        </Conteneur>
      </header>

      <section className="bg-principale py-14 text-texte-sur-sombre md:py-20">
        <Conteneur className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-4 text-petit font-medium text-accent-logo">
              Étude de cas · JOJ Dakar 2026
            </p>
            <h1 className="mb-6 text-titre-1 md:text-titre-1-md">
              Welcome — Dakar Connect
            </h1>
            <p className="max-w-xl text-corps md:text-corps-md">
              Une expérience numérique conçue pour rapprocher les personnes et
              simplifier les services autour des Jeux Olympiques de la Jeunesse
              de Dakar 2026.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Axes du projet">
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
              Visiter le site
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <div className="aspect-video w-full overflow-hidden rounded-carte bg-white">
            <Image
              src="/images/projects/welcome/dakar-connect-cover.jpg"
              alt="Logo Dakar Connect agrandi dans le cadre du projet, sans cercle"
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
          <h2 className="text-titre-2 md:text-titre-2-md">Le projet</h2>
          <div className="max-w-3xl space-y-4 text-corps text-texte-secondaire md:text-corps-md">
            <p>
              Dakar Connect réunit une application mobile et un bracelet
              intelligent, le Jambar Band, pour enrichir l’expérience des JOJ.
            </p>
            <p>
              La solution s’adresse aux athlètes, aux équipes d’organisation,
              aux spectateurs et aux partenaires. Elle vise une expérience
              fluide, plus sûre et connectée.
            </p>
            <p>
              L’accueil de la démo met aussi en avant le prochain événement et
              des lieux à visiter au Sénégal.
            </p>
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div className="rounded-carte bg-white p-6 shadow-carte md:p-8">
            <h2 className="mb-4 text-titre-3 md:text-titre-3-md">Le défi</h2>
            <p className="text-corps text-texte-secondaire">
              Rassembler les services utiles aux participants dans une
              expérience simple, accessible et cohérente avec l’énergie de
              Dakar 2026.
            </p>
          </div>
          <div className="rounded-carte bg-white p-6 shadow-carte md:p-8">
            <h2 className="mb-4 text-titre-3 md:text-titre-3-md">
              Modules présentés dans la démo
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
            <h2 className="text-titre-2 md:text-titre-2-md">Identité visuelle</h2>
            <p className="mt-4 max-w-sm text-corps text-texte-secondaire">
              Le symbole associe des formes en mouvement pour représenter le
              lien, l’humain et la collaboration.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {couleurs.map(({ nom, code }) => (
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

        <section aria-labelledby="charte-titre" className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="charte-titre" className="text-titre-2 md:text-titre-2-md">
                Charte graphique Dakar Connect
              </h2>
              <p className="mt-2 text-corps text-texte-secondaire">
                Consulte la charte complète du projet Welcome.
              </p>
            </div>
            <a
              href="/documents/charte-graphique-dakar-connect.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pilule bg-accent px-6 font-medium text-white hover:bg-accent-survol"
            >
              Ouvrir la charte
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
          <iframe
            title="Charte graphique complète de Dakar Connect"
            src="/documents/charte-graphique-dakar-connect.pdf#view=FitH"
            className="h-[70vh] min-h-[480px] w-full rounded-carte border border-gris-moyen bg-white"
            loading="lazy"
          />
        </section>

        <section className="rounded-carte bg-secondaire p-6 md:flex md:items-center md:justify-between md:gap-8 md:p-10">
          <div>
            <h2 className="text-titre-3 md:text-titre-3-md">Voir le projet en ligne</h2>
            <p className="mt-2 text-corps text-texte-secondaire">
              Découvre l’expérience Welcome sur son site de démonstration.
            </p>
          </div>
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-pilule bg-accent px-6 font-medium text-white hover:bg-accent-survol md:mt-0"
          >
            Ouvrir la démo
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </section>
      </Conteneur>
    </main>
  );
}
