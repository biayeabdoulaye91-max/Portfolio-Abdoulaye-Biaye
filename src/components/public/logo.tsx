import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

// Monogramme « AB » provisoire (REGLES_DESIGN.md §1) : A blanc, B bleu ciel, sur fond noir
export function Logo({ className }: LogoProps) {
  return (
    <span
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-lg bg-principale text-corps font-bold leading-none",
        className,
      )}
      aria-label="Abdoulaye Biaye"
    >
      <span className="text-texte-sur-sombre">A</span>
      <span className="text-accent-logo">B</span>
    </span>
  );
}
