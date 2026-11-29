import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // Points de rupture réactifs (REGLES_DESIGN.md §4)
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    extend: {
      // Police unique (REGLES_DESIGN.md §3)
      fontFamily: {
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
      // Couleurs de la palette (REGLES_DESIGN.md §2)
      colors: {
        principale: "#0B0F14",
        secondaire: "#E6F1FC",
        "accent-logo": "#42A9F5",
        accent: {
          DEFAULT: "#0B6CC4",
          survol: "#0A5BA8",
          clic: "#084B8A",
        },
        fond: {
          clair: "#F7F9FC",
          sombre: "#0B0F14",
        },
        texte: {
          principal: "#0B0F14",
          secondaire: "#4B5563",
          "sur-sombre": "#F3F4F6",
        },
        succes: "#15803D",
        erreur: "#B91C1C",
        avertissement: "#A16207",
        // Couleurs grises pour bouton désactivé et bordure de champ (REGLES_DESIGN.md §5)
        gris: {
          clair: "#E5E7EB",
          moyen: "#6B7280",
        },
      },
      // Tailles de texte (REGLES_DESIGN.md §3) : mobile / ordinateur
      fontSize: {
        "titre-1": ["2.5rem", { lineHeight: "1.2", fontWeight: "700" }],
        "titre-1-md": ["3.5rem", { lineHeight: "1.2", fontWeight: "700" }],
        "titre-2": ["1.75rem", { lineHeight: "1.2", fontWeight: "700" }],
        "titre-2-md": ["2.25rem", { lineHeight: "1.2", fontWeight: "700" }],
        "titre-3": ["1.25rem", { lineHeight: "1.2", fontWeight: "700" }],
        "titre-3-md": ["1.5rem", { lineHeight: "1.2", fontWeight: "700" }],
        "corps": ["1rem", { lineHeight: "1.6", fontWeight: "400" }],
        "corps-md": ["1.125rem", { lineHeight: "1.6", fontWeight: "400" }],
        "petit": ["0.875rem", { lineHeight: "1.6", fontWeight: "400" }],
      },
      // Espacements basés sur 8px (REGLES_DESIGN.md §4)
      maxWidth: {
        contenu: "1200px",
      },
      borderRadius: {
        pilule: "9999px",
        carte: "16px",
        champ: "12px",
      },
      // Ombres des cartes de projet (REGLES_DESIGN.md §5) : légère, plus marquée au survol
      boxShadow: {
        carte: "0 1px 3px 0 rgba(11, 15, 20, 0.08), 0 1px 2px 0 rgba(11, 15, 20, 0.04)",
        "carte-survol": "0 4px 12px 0 rgba(11, 15, 20, 0.12), 0 2px 4px 0 rgba(11, 15, 20, 0.06)",
      },
      // Animations douces (REGLES_DESIGN.md §7)
      transitionDuration: {
        DEFAULT: "200ms",
      },
      keyframes: {
        "fondu-vers-haut": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fondu-vers-haut": "fondu-vers-haut 300ms ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
