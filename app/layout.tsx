import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevJokeHub — Les meilleures blagues dev pour vos standups",
  description:
    "Abonnez-vous pour recevoir les meilleures blagues de développeur et briser la glace en standup. €9/mois ou €79/an.",
  openGraph: {
    title: "DevJokeHub — Les meilleures blagues dev pour vos standups",
    description:
      "Abonnez-vous pour recevoir les meilleures blagues de développeur et briser la glace en standup.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${spaceGrotesk.variable} ${ibmPlexMono.variable}`}>
      <body className="font-mono antialiased">{children}</body>
    </html>
  );
}
