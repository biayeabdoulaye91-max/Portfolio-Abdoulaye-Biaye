import { cn } from "@/lib/utils";

type ConteneurProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "main" | "nav" | "article";
};

// Conteneur centré : largeur max 1200px, marges latérales responsives (REGLES_DESIGN.md §4)
export function Conteneur({ children, className, as: Balise = "div" }: ConteneurProps) {
  return (
    <Balise
      className={cn(
        "mx-auto w-full max-w-contenu px-4 sm:px-6 lg:px-8",
        className,
      )}
    >
      {children}
    </Balise>
  );
}
