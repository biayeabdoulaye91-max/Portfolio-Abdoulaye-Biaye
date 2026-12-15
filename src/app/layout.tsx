import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { chargerThemeInitial } from "@/lib/apparence-publique";
import { chargerNumeroWhatsAppPublie } from "@/lib/whatsapp-server";
import { WhatsAppFlottant } from "@/components/public/whatsapp-flottant";
import { TraceurVisites } from "@/components/public/traceur-visites";
import { AnimationsAuScroll } from "@/components/public/animations-au-scroll";

// Police unique : DM Sans (REGLES_DESIGN.md §3)
const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  weight: "400 700",
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdoulaye Biaye – Portfolio",
  description: "Portfolio personnel d'Abdoulaye Biaye.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [themeInitial, numeroWhatsApp] = await Promise.all([
    chargerThemeInitial(),
    chargerNumeroWhatsAppPublie(),
  ]);

  return (
    <html lang="fr" className={dmSans.variable + (themeInitial === "sombre" ? " dark" : "")} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: '(function(){try{var t=localStorage.getItem("portfolio-theme");if(t==="sombre")document.documentElement.classList.add("dark");else if(t==="clair")document.documentElement.classList.remove("dark")}catch(_){}})();' }} />
      </head>
      <body className="font-sans antialiased">
        <TraceurVisites />
        <AnimationsAuScroll />
        {children}
        <WhatsAppFlottant numero={numeroWhatsApp} />
      </body>
    </html>
  );
}
