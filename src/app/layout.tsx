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
  description: "Portfolio personnel d'Abdoulaye Biaye.",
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
