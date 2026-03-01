import type { Metadata } from "next";
import Link from "next/link";
import robots from "@/data/robots.json";
import type { Robot } from "@/data/types";
import TableauComparatif from "@/components/TableauComparatif";
import CarteRobot from "@/components/CarteRobot";
import FAQ from "@/components/FAQ";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Meilleur Robot Tondeuse pour 2000m2 en 2026 : Comparatif et Avis",
  description:
    "Quel robot tondeuse pour 2000m2 ? Les meilleurs modèles GPS et RTK 2026 pour grands jardins. Husqvarna, Kress, Mammotion : comparatif complet.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-2000m2",
  },
};

const typedRobots = robots as Robot[];

const robots2000 = typedRobots
  .filter((r) => r.surface_m2 >= 2000)
  .sort((a, b) => b.note - a.note || a.prix - b.prix);

const faqItems = [
  {
    question: "Quel est le meilleur robot tondeuse pour 2000m2 ?",
    reponse:
      "L'Husqvarna Automower 320 Nera (2200m², 1299€) est la référence avec sa technologie EPOS. Le Kress KR171E RTK (2000m², 999€) offre le meilleur rapport qualité/prix. L'Ecovacs Goat G1 (2000m², 1099€) propose la Vision AI.",
  },
  {
    question: "Faut-il un robot sans fil pour 2000m2 ?",
    reponse:
      "Fortement recommandé. Pour 2000m², le sans fil (GPS/RTK) simplifie considérablement la gestion. L'installation d'un fil périphérique sur 2000m² prendrait plusieurs heures. Le sans fil offre aussi une tonte en lignes plus esthétique.",
  },
  {
    question: "Quel budget pour un robot tondeuse 2000m2 ?",
    reponse:
      "Comptez entre 999€ (Kress KR171E RTK) et 2199€ (Husqvarna 430X Nera). Le budget moyen se situe autour de 1200€. L'Ecovacs Goat G1 à 1099€ est un bon compromis avec sa Vision AI.",
  },
  {
    question: "Le Husqvarna 320 Nera ou le Kress KR171E pour 2000m2 ?",
    reponse:
      "Le 320 Nera (1299€) offre la technologie EPOS plus aboutie et la fiabilité Husqvarna. Le KR171E (999€) offre le RTK centimétrique à 300€ de moins. Les deux sont d'excellents choix pour 2000m².",
  },
  {
    question: "Un robot tondeuse pour 2000m2 consomme-t-il beaucoup ?",
    reponse:
      "Non, même pour 2000m², la consommation reste faible : environ 15-25 kWh/mois soit moins de 7€. C'est toujours bien inférieur à une tondeuse thermique.",
  },
];

export default function RobotTondeuse2000m2() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Meilleurs robots tondeuses pour 2000m2",
            description:
              "Sélection des meilleurs robots tondeuses pour les grands jardins de 2000m2 et plus",
            numberOfItems: robots2000.length,
            itemListElement: robots2000.map((robot, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: robot.nom,
              url: `https://www.robottondeuse.fr/robot-tondeuse/${robot.slug}`,
            })),
          }),
        }}
      />

      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-4">
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "Robot Tondeuse pour 2000m²" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
            Robot Tondeuse pour <span className="text-orange">2000m²</span> :
            Puissance et Autonomie
          </h1>
          <p className="text-lg text-green-200">
            Les meilleurs robots tondeuses pour les grands jardins de 2000m²
            et plus. GPS, RTK : comparatif complet.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Bien choisir son robot tondeuse pour 2000 m²
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Un jardin de 2000 m² est un grand terrain qui nécessite un robot
              tondeuse puissant et endurant. À cette surface, les modèles
              d&apos;entrée de gamme ne suffisent plus : il faut des robots
              capables de tondre plusieurs heures par jour avec une autonomie
              de batterie conséquente. La technologie GPS ou RTK est fortement
              recommandée pour optimiser la couverture et éviter les passages
              redondants sur une si grande surface.
            </p>
            <p>
              Le budget pour un robot tondeuse 2000 m² s&apos;échelonne de
              999€ avec le Kress KR171E RTK à 2199€ pour le{" "}
              <Link
                href="/robot-tondeuse-husqvarna"
                className="text-orange hover:underline"
              >
                Husqvarna 430X Nera
              </Link>
              . Les modèles{" "}
              <Link
                href="/robot-tondeuse-sans-fil-peripherique"
                className="text-orange hover:underline"
              >
                sans fil périphérique
              </Link>{" "}
              sont particulièrement adaptés à cette surface : plus besoin de
              poser des centaines de mètres de câble. Consultez notre{" "}
              <Link
                href="/meilleur-robot-tondeuse"
                className="text-orange hover:underline"
              >
                comparatif complet
              </Link>{" "}
              pour une vue d&apos;ensemble de tous les modèles disponibles.
            </p>
          </div>
        </div>
      </section>

      {/* Tableau comparatif */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Comparatif des robots tondeuses pour 2000 m²
          </h2>
          <TableauComparatif robots={robots2000} />
        </div>
      </section>

      {/* Fiches en grille */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Tous les modèles pour 2000 m² et plus
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {robots2000.map((robot) => (
              <CarteRobot key={robot.id} robot={robot} />
            ))}
          </div>
        </div>
      </section>

      {/* Guide */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Guide d&apos;achat : choisir un robot pour 2000 m²
          </h2>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                1. Faut-il le sans fil ?
              </h3>
              <p>
                Pour 2000 m², le sans fil est fortement recommandé. Installer
                un fil périphérique sur une telle surface représente plusieurs
                heures de travail et des centaines de mètres de câble. Les
                technologies GPS et RTK offrent une couverture plus efficace
                des grands espaces, avec une tonte en lignes parallèles plus
                esthétique et une meilleure gestion des zones complexes. Le
                retour sur investissement par rapport au fil est rapide grâce
                au gain de temps à l&apos;installation.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                2. Technologies recommandées
              </h3>
              <p>
                Le GPS convient pour les jardins de forme simple sans trop
                d&apos;obstacles. Le RTK (Real Time Kinematic) offre une
                précision centimétrique idéale pour les jardins complexes avec
                de nombreuses zones à tondre. L&apos;Husqvarna EPOS et le
                Kress RTK sont deux technologies excellentes et éprouvées. La
                Vision AI de l&apos;Ecovacs Goat G1 est une alternative
                intéressante qui combine caméras et GPS.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                3. Budget à prévoir
              </h3>
              <p>
                Pour un robot tondeuse adapté à 2000 m², comptez entre 999€
                et 2199€. Le{" "}
                <Link
                  href="/robot-tondeuse-kress"
                  className="text-orange hover:underline"
                >
                  Kress KR171E RTK
                </Link>{" "}
                à 999€ est le point d&apos;entrée le plus abordable avec la
                technologie RTK. L&apos;Ecovacs Goat G1 à 1099€ propose la
                Vision AI. L&apos;Husqvarna 320 Nera à 1299€ est la
                référence EPOS. Le fil périphérique reste possible avec
                certains modèles mais n&apos;est plus vraiment recommandé à
                cette surface.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                4. Gestion des pentes
              </h3>
              <p>
                Sur un terrain de 2000 m², les variations de relief sont
                fréquentes. Vérifiez bien la capacité de pente du robot : le
                Husqvarna 320 Nera gère 40% de pente, le Kress KR171E RTK
                monte à 35%. Si votre terrain comporte des pentes
                importantes, les modèles à traction renforcée ou 4x4 sont à
                privilégier.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions fréquentes : robot tondeuse 2000 m²
          </h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* Liens internes */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Découvrez aussi
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/meilleur-robot-tondeuse" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Comparatif complet 2026</Link>
            <Link href="/robot-tondeuse-3000m2" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse 3000m²+</Link>
            <Link href="/robot-tondeuse-1000m2" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse 1000m²</Link>
            <Link href="/robot-tondeuse-husqvarna" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Husqvarna</Link>
            <Link href="/robot-tondeuse-kress" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Kress</Link>
            <Link href="/robot-tondeuse-sans-fil-peripherique" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robots sans fil périphérique</Link>
          </div>
        </div>
      </section>
    </>
  );
}
