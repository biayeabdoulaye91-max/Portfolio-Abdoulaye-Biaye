import { cn } from "@/lib/utils";
import type { Langue } from "@/lib/localisation";
import Image from "next/image";

type LogoProps = {
  className?: string;
  langue?: Langue;
  inverse?: boolean;
};

export function Logo({ className, langue = "fr", inverse = false }: LogoProps) {
  return (
    <>
      <Image
        src="/logo-abdoulaye-biaye-clair.png"
        alt={langue === "en" ? "Logo of Abdoulaye Biaye" : "Logo d’Abdoulaye Biaye"}
        width={900}
        height={507}
        className={cn("h-10 w-auto object-contain", inverse ? "hidden" : "dark:hidden", className)}
      />
      <Image
        src="/logo-abdoulaye-biaye.png"
        alt={langue === "en" ? "Logo of Abdoulaye Biaye" : "Logo d’Abdoulaye Biaye"}
        width={900}
        height={507}
        className={cn("h-10 w-auto object-contain", inverse ? "block" : "hidden dark:block", className)}
      />
    </>
  );
}
