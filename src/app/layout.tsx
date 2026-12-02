import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

// Police unique : DM Sans (REGLES_DESIGN.md §3)
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdoulaye Biaye – Portfolio",
  description:
    "Portfolio d'Abdoulaye Biaye, community manager et chef de projet digital à Dakar. Découvrez ses projets en gestion de projet, design et réseaux sociaux.",
  ...(process.env.NEXT_PUBLIC_SITE_URL
    ? {
        metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL),
        alternates: { canonical: "/" },
      }
    : {}),
  openGraph: {
    title: "Abdoulaye Biaye – Portfolio",
    description:
      "Community manager et chef de projet digital à Dakar. Découvrez mes projets en gestion de projet, design et réseaux sociaux.",
    type: "website",
    locale: "fr_SN",
    siteName: "Abdoulaye Biaye – Portfolio",
    ...(process.env.NEXT_PUBLIC_SITE_URL
      ? { url: new URL(process.env.NEXT_PUBLIC_SITE_URL).toString() }
      : {}),
  },
  twitter: {
    card: "summary",
    title: "Abdoulaye Biaye – Portfolio",
    description:
      "Community manager et chef de projet digital à Dakar. Découvrez mes projets en gestion de projet, design et réseaux sociaux.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={dmSans.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
