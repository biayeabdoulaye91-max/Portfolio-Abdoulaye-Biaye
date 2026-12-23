import { cn } from "@/lib/utils";
import type { Langue } from "@/lib/localisation";
import Image from "next/image";
import styles from "./logo.module.css";

type LogoProps = {
  className?: string;
  langue?: Langue;
  inverse?: boolean;
};

export function Logo({ className, langue = "fr", inverse = false }: LogoProps) {
  return (
    <span
      role="img"
      aria-label={langue === "en" ? "Logo of Abdoulaye Biaye" : "Logo d’Abdoulaye Biaye"}
      className={cn(styles.logo, inverse && styles.inverse, className)}
    >
      <span className={styles.apparition} aria-hidden="true">
        <span className={styles.scene}>
          {Array.from({ length: 7 }, (_, index) => (
            <span key={index} className={styles.tranche} style={{ transform: `translateZ(-${(index + 1) * 0.8}px)` }} />
          ))}
          <Image src="/logo-abdoulaye-biaye-clair.png" alt="" width={900} height={507} className={cn(styles.face, styles.claire, styles.recto)} />
          <Image src="/logo-abdoulaye-biaye.png" alt="" width={900} height={507} className={cn(styles.face, styles.sombre, styles.recto)} />
          <span className={styles.verso}>
            <Image src="/logo-abdoulaye-biaye-clair.png" alt="" width={900} height={507} className={cn(styles.face, styles.claire)} />
            <Image src="/logo-abdoulaye-biaye.png" alt="" width={900} height={507} className={cn(styles.face, styles.sombre)} />
          </span>
        </span>
      </span>
    </span>
  );
}
