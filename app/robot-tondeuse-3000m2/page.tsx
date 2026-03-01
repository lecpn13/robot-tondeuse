import type { Metadata } from "next";
import Link from "next/link";
import robots from "@/data/robots.json";
import type { Robot } from "@/data/types";
import TableauComparatif from "@/components/TableauComparatif";
import CarteRobot from "@/components/CarteRobot";
import FAQ from "@/components/FAQ";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Meilleur Robot Tondeuse pour 3000m2 et Plus : Notre Sélection 2026",
  description:
    "Robot tondeuse pour 3000m2 et grands terrains. GPS+RTK obligatoire : Husqvarna 430X Nera, Mammotion Luba 2 AWD. Comparatif et guide d'achat 2026.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-3000m2",
  },
};

const typedRobots = robots as Robot[];

const robots3000 = typedRobots
  .filter((r) => r.surface_m2 >= 3000)
  .sort((a, b) => b.note - a.note || a.prix - b.prix);

const faqItems = [
  {
    question: "Quel robot tondeuse pour 3000m2 ?",
    reponse:
      "Deux choix principaux : le Husqvarna 430X Nera (3200m², 2199€) pour la fiabilité et la technologie EPOS, ou le Mammotion Luba 2 AWD (3000m², 1999€) pour le 4x4 et les pentes extrêmes.",
  },
  {
    question: "Peut-on utiliser un robot avec fil pour 3000m2 ?",
    reponse:
      "Techniquement possible mais fortement déconseillé. L'installation du fil périphérique sur 3000m² prendrait une journée entière. Le GPS/RTK est indispensable pour cette surface.",
  },
  {
    question: "Quel budget pour un robot tondeuse 3000m2 ?",
    reponse:
      "Comptez entre 1999€ (Mammotion Luba 2) et 2199€ (Husqvarna 430X Nera). C'est un investissement conséquent mais rentable : un jardinier professionnel coûte 150-200€/mois pour cette surface.",
  },
  {
    question: "Le Mammotion Luba 2 ou le Husqvarna 430X Nera ?",
    reponse:
      "Le 430X Nera offre la fiabilité Husqvarna et un réseau SAV établi. Le Luba 2 AWD est 200€ moins cher, dispose de 4 roues motrices et gère des pentes jusqu'à 75%. Choisissez Husqvarna pour la tranquillité, Mammotion pour les terrains difficiles.",
  },
  {
    question: "Un seul robot suffit-il pour 3000m2 ?",
    reponse:
      "Oui, les robots 3000m²+ sont conçus pour couvrir cette surface en toute autonomie. Ils tondent quelques heures par jour et couvrent l'ensemble du terrain sur la semaine. Pas besoin de deux robots.",
  },
];

export default function RobotTondeuse3000m2() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Meilleurs robots tondeuses pour 3000m2 et plus",
            description:
              "Sélection des meilleurs robots tondeuses pour les très grands jardins de 3000m2 et plus",
            numberOfItems: robots3000.length,
            itemListElement: robots3000.map((robot, index) => ({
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
            { label: "Robot Tondeuse pour 3000m²+" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
            Robot Tondeuse Grande Surface{" "}
            <span className="text-orange">3000m²+</span> : Quelle Solution
            Choisir ?
          </h1>
          <p className="text-lg text-green-200">
            Les robots tondeuses les plus puissants pour les très grands
            terrains. GPS+RTK, 4x4, autonomie maximale.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Bien choisir son robot tondeuse pour 3000 m² et plus
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Pour un terrain de 3000 m² et plus, le choix d&apos;un robot
              tondeuse devient un investissement stratégique. À cette surface,
              la technologie GPS ou RTK n&apos;est plus une option mais une
              nécessité : installer un fil périphérique sur 3000 m² prendrait
              une journée entière et des centaines de mètres de câble. Seuls
              les modèles haut de gamme sont capables de couvrir efficacement
              ces très grands espaces verts.
            </p>
            <p>
              Actuellement, deux robots se distinguent pour cette catégorie :
              le{" "}
              <Link
                href="/robot-tondeuse-husqvarna"
                className="text-orange hover:underline"
              >
                Husqvarna 430X Nera
              </Link>{" "}
              (3200 m², 2199€) avec sa technologie EPOS éprouvée, et le{" "}
              <Link
                href="/robot-tondeuse-mammotion"
                className="text-orange hover:underline"
              >
                Mammotion Luba 2 AWD
              </Link>{" "}
              (3000 m², 1999€) avec sa transmission 4x4 et sa capacité de
              pente record de 75%. C&apos;est un investissement conséquent
              mais rapidement rentable face au coût d&apos;un jardinier
              professionnel (150 à 200€/mois pour cette surface). Consultez
              notre{" "}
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
            Comparatif des robots tondeuses pour 3000 m²+
          </h2>
          <TableauComparatif robots={robots3000} />
        </div>
      </section>

      {/* Fiches en grille */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Tous les modèles pour 3000 m² et plus
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {robots3000.map((robot) => (
              <CarteRobot key={robot.id} robot={robot} />
            ))}
          </div>
        </div>
      </section>

      {/* Guide */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Guide d&apos;achat : choisir un robot pour 3000 m²+
          </h2>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                1. GPS+RTK obligatoire
              </h3>
              <p>
                À partir de 3000 m², le fil périphérique n&apos;est plus une
                option viable. L&apos;installation prendrait une journée
                entière, avec un risque élevé de coupure du fil au fil du
                temps. Le GPS combiné au RTK est la seule solution
                réellement praticable : installation en moins d&apos;une
                heure, tonte en lignes parallèles précises et couverture
                optimale de toute la surface sans zone oubliée.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                2. Investissement important mais rentable
              </h3>
              <p>
                Entre 1999€ et 2199€, un robot tondeuse pour 3000 m²
                représente un investissement significatif. Cependant, le
                retour sur investissement est rapide : un jardinier
                professionnel facture 150 à 200€ par mois pour entretenir
                cette surface. Le robot est donc rentabilisé en 1 à 2 ans,
                puis vous économisez 1800 à 2400€ par an. Sans compter le
                confort d&apos;une pelouse tondue en permanence.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                3. Husqvarna 430X Nera vs Mammotion Luba 2 AWD
              </h3>
              <p>
                Le{" "}
                <Link
                  href="/robot-tondeuse-husqvarna"
                  className="text-orange hover:underline"
                >
                  Husqvarna 430X Nera
                </Link>{" "}
                (3200 m², 2199€) est la référence du marché : technologie
                EPOS, fiabilité légendaire de la marque suédoise, réseau SAV
                étendu et capacité de pente de 45%. Le{" "}
                <Link
                  href="/robot-tondeuse-mammotion"
                  className="text-orange hover:underline"
                >
                  Mammotion Luba 2 AWD
                </Link>{" "}
                (3000 m², 1999€) est 200€ moins cher et propose une
                transmission 4x4 unique avec une capacité de pente
                exceptionnelle de 75%. Choisissez Husqvarna pour la
                tranquillité et le SAV, Mammotion pour les terrains
                difficiles et vallonnés.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions fréquentes : robot tondeuse 3000 m²+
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
            <Link href="/robot-tondeuse-2000m2" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse 2000m²</Link>
            <Link href="/robot-tondeuse-1000m2" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse 1000m²</Link>
            <Link href="/robot-tondeuse-husqvarna" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Husqvarna</Link>
            <Link href="/robot-tondeuse-mammotion" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Mammotion</Link>
            <Link href="/robot-tondeuse-gps" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse GPS</Link>
          </div>
        </div>
      </section>
    </>
  );
}
