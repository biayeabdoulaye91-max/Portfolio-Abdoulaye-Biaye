import { Github, Linkedin, Mail, Share2, type LucideIcon } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";
import type { LienSocialPublie } from "@/lib/contenus-publics";
import type { Langue } from "@/lib/localisation";

type LienNavigation = {
  label: string;
  href: string;
};

// Liens provisoires (temporaire) — remplacés par le vrai contenu plus tard
const liensParDefaut: LienNavigation[] = [
  { label: "Projets", href: "#projets" },
  { label: "À propos", href: "#a-propos" },
  { label: "Contact", href: "#contact" },
];

const liensParDefautEn: LienNavigation[] = [
  { label: "Projects", href: "#projets" },
  { label: "About", href: "#a-propos" },
  { label: "Contact", href: "#contact" },
];

type LienSocial = {
  label: string;
  href: string;
  icone: LucideIcon;
};

// Liens sociaux provisoires (temporaire)
const liensSociauxParDefaut: LienSocial[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdoulaye-biaye-98a898348/", icone: Linkedin },
  { label: "Email", href: "#", icone: Mail },
];

const liensSociauxParDefautEn: LienSocial[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdoulaye-biaye-98a898348/", icone: Linkedin },
  { label: "Email", href: "#", icone: Mail },
];

type PiedPageProps = {
  liens?: LienNavigation[];
  liensSociaux?: LienSocial[];
  langue?: Langue;
};

// Pied de page (REGLES_DESIGN.md §5) : fond sombre, texte clair
// Contenu : logo, liens de navigation, réseaux sociaux, mention © avec l'année
export function PiedPage({ liens, liensSociaux, langue = "fr", liensSociauxPublies }: PiedPageProps & { liensSociauxPublies?: LienSocialPublie[] | null }) {
  const annee = new Date().getFullYear();
  const liensAffiches = liens ?? (langue === "en" ? liensParDefautEn : liensParDefaut);
  const sociauxParDefaut = liensSociaux ?? (langue === "en" ? liensSociauxParDefautEn : liensSociauxParDefaut);
  const sociauxAffiches = liensSociauxPublies === undefined || liensSociauxPublies === null
    ? sociauxParDefaut
    : liensSociauxPublies.map((lien) => ({
        label: lien.libelle,
        href: lien.url,
        icone: iconForPlatform(lien.plateforme),
      }));
  const sociauxSansGithub = sociauxAffiches.filter(
    (social) => !/github/i.test(`${social.label} ${social.href}`),
  );

  return (
    <footer className="bg-principale text-texte-sur-sombre">
      <Conteneur className="py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Logo et nom */}
          <div className="flex flex-col gap-4">
            <a
              href={langue === "en" ? "/en" : "/"}
              className="inline-flex w-fit rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              aria-label={langue === "en" ? "Abdoulaye Biaye homepage" : "Accueil — Abdoulaye Biaye"}
            >
              <Logo langue={langue} inverse />
            </a>
            <p className="text-petit text-texte-sur-sombre">
              Abdoulaye Biaye – Portfolio
            </p>
          </div>

          {/* Liens de navigation */}
          <nav aria-label={langue === "en" ? "Footer navigation" : "Navigation du pied de page"}>
            <ul className="flex flex-col gap-3 md:flex-row md:gap-6">
              {liensAffiches.map((lien) => (
                <li key={lien.href}>
                  <a
                    href={lien.href}
                    className="rounded-sm text-petit text-texte-sur-sombre transition-colors duration-200 hover:text-accent-logo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-logo"
                  >
                    {lien.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Réseaux sociaux */}
          <div className="flex gap-4">
            {sociauxSansGithub.map((social) => {
              const Icone = social.icone;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-pilule text-texte-sur-sombre transition-colors duration-200 hover:bg-accent-logo/20 hover:text-accent-logo"
                  aria-label={social.label}
                >
                  <Icone size={20} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Mention copyright */}
        <div className="mt-8 border-t border-texte-sur-sombre/20 pt-8">
          <p className="text-petit text-texte-sur-sombre">
            © {annee} Abdoulaye Biaye. {langue === "en" ? "All rights reserved." : "Tous droits réservés."}
          </p>
        </div>
      </Conteneur>
    </footer>
  );
}

function iconForPlatform(plateforme: string): LucideIcon {
  const nom = plateforme.toLocaleLowerCase("fr");
  if (nom.includes("github")) return Github;
  if (nom.includes("linkedin")) return Linkedin;
  if (nom.includes("mail") || nom.includes("email")) return Mail;
  return Share2;
}
