import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Variantes de bouton (REGLES_DESIGN.md §5) : pilule, hauteur 48px
const boutonVariants = cva(
  "inline-flex h-12 items-center justify-center gap-2 rounded-pilule px-6 text-corps font-medium transition-[transform,background-color,color] duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transform-none motion-reduce:transition-none disabled:pointer-events-none disabled:opacity-100",
  {
    variants: {
      variante: {
        // Principal : fond accent, texte blanc, survol/clic
        principal:
          "bg-accent text-white hover:bg-accent-survol active:bg-accent-clic disabled:bg-gris-clair disabled:text-gris-moyen",
        // Secondaire : fond transparent, bordure 2px, texte principal, survol fond secondaire
        secondaire:
          "border-2 border-principale bg-transparent text-principale hover:bg-secondaire",
        // Texte : lien souligné en accent
        texte: "h-auto px-0 underline text-accent hover:text-accent-survol",
      },
      taille: {
        defaut: "",
        petite: "h-10 px-4 text-petit",
      },
    },
    defaultVariants: {
      variante: "principal",
      taille: "defaut",
    },
  },
);

export type BoutonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof boutonVariants> & {
    href?: string;
  };

// Bouton : rend un <a> si href fourni, sinon un <button> (REGLES_DESIGN.md §5)
export function Bouton({ className, variante, taille, href, children, ...props }: BoutonProps) {
  const classes = cn(boutonVariants({ variante, taille }), className);

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
