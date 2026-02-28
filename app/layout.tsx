import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default:
      "Meilleur Robot Tondeuse 2026 : Comparatif & Guide d'Achat | RobotTondeuse.fr",
    template: "%s | RobotTondeuse.fr",
  },
  description:
    "Comparatif des meilleurs robots tondeuses 2026. Guide d'achat, avis et prix sur 24 modèles : Husqvarna, Kress, Stihl, Worx, Gardena, Parkside. Trouvez le robot idéal pour votre jardin.",
  metadataBase: new URL("https://www.robottondeuse.fr"),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "RobotTondeuse.fr",
    title:
      "Meilleur Robot Tondeuse 2026 : Comparatif & Guide d'Achat | RobotTondeuse.fr",
    description:
      "Comparatif des meilleurs robots tondeuses 2026. Guide d'achat, avis et prix sur 24 modèles : Husqvarna, Kress, Stihl, Worx, Gardena, Parkside. Trouvez le robot idéal pour votre jardin.",
    url: "https://www.robottondeuse.fr",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
