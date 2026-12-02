import { cn } from "@/lib/utils";
import type { Langue } from "@/lib/localisation";
import Image from "next/image";

type LogoProps = {
  className?: string;
  langue?: Langue;
};

export function Logo({ className, langue = "fr" }: LogoProps) {
  return (
    <Image
      src="/logo-abdoulaye-biaye.png"
      alt={langue === "en" ? "Logo of Abdoulaye Biaye" : "Logo d’Abdoulaye Biaye"}
      width={2000}
      height={1281}
      className={cn("h-10 w-auto object-contain", className)}
    />
  );
}
