import { Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Logo } from "@/components/public/logo";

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

type LienSocial = {
  label: string;
  href: string;
  icone: LucideIcon;
};

// Liens sociaux provisoires (temporaire)
const liensSociauxParDefaut: LienSocial[] = [
  { label: "GitHub", href: "#", icone: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdoulaye-biaye-98a898348/", icone: Linkedin },
  { label: "Email", href: "#", icone: Mail },
];

type PiedPageProps = {
  liens?: LienNavigation[];
  liensSociaux?: LienSocial[];
};

// Pied de page (REGLES_DESIGN.md §5) : fond sombre, texte clair
// Contenu : logo, liens de navigation, réseaux sociaux, mention © avec l'année
export function PiedPage({ liens = liensParDefaut, liensSociaux = liensSociauxParDefaut }: PiedPageProps) {
  const annee = new Date().getFullYear();

  return (
    <footer className="bg-principale text-texte-sur-sombre">
      <Conteneur className="py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Logo et nom */}
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="text-petit text-texte-sur-sombre">
              Abdoulaye Biaye – Portfolio
            </p>
          </div>

          {/* Liens de navigation */}
          <nav aria-label="Navigation du pied de page">
            <ul className="flex flex-col gap-3 md:flex-row md:gap-6">
              {liens.map((lien) => (
                <li key={lien.href}>
                  <a
                    href={lien.href}
                    className="text-petit text-texte-sur-sombre transition-colors duration-200 hover:text-accent-logo"
                  >
                    {lien.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Réseaux sociaux */}
          <div className="flex gap-4">
            {liensSociaux.map((social) => {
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
            © {annee} Abdoulaye Biaye. Tous droits réservés.
          </p>
        </div>
      </Conteneur>
    </footer>
  );
}
