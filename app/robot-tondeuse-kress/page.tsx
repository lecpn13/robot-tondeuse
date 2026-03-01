import type { Metadata } from "next";
import Link from "next/link";
import robots from "@/data/robots.json";
import type { Robot } from "@/data/types";
import TableauComparatif from "@/components/TableauComparatif";
import FAQ from "@/components/FAQ";
import NoteEtoiles from "@/components/NoteEtoiles";
import BoutonAmazon from "@/components/BoutonAmazon";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Robot Tondeuse Kress 2026 : Comparatif Mission RTK [Avis & Prix]",
  description:
    "Comparatif complet des robots tondeuses Kress Mission 2026. KR101E, KR121E, KR161E RTK et KR171E RTK : avis, prix et guide pour choisir le meilleur Kress.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-kress",
  },
};

const typedRobots = robots as Robot[];
const kressRobots = typedRobots.filter((r) => r.marque === "Kress");

const faqItems = [
  {
    question: "Qui fabrique les robots tondeuses Kress ?",
    reponse:
      "Kress est une marque du groupe Positec, également propriétaire de Worx. Basé en Chine avec des centres de R&D en Europe, Positec est un acteur majeur de l'outillage motorisé. Kress se positionne sur le segment premium avec sa technologie RTK et ses batteries CyberSystem 60V haute performance.",
  },
  {
    question: "La technologie RTK de Kress est-elle fiable ?",
    reponse:
      "Oui, la technologie RTK (Real-Time Kinematic) utilisée par les Kress KR161E et KR171E offre une précision de positionnement de 2 cm grâce à une station de référence. C'est l'une des technologies les plus précises du marché, permettant une tonte en lignes parfaitement parallèles.",
  },
  {
    question: "Kress KR161E ou KR171E : lequel choisir ?",
    reponse:
      "Le KR161E couvre 1500 m² pour 749€, tandis que le KR171E couvre 2000 m² pour 999€. Si votre jardin fait moins de 1200 m², le KR161E suffit largement. Au-delà, le KR171E est recommandé pour une marge confortable. Les deux utilisent la même technologie RTK centimétrique.",
  },
  {
    question:
      "Les batteries Kress CyberSystem sont-elles compatibles avec d'autres outils ?",
    reponse:
      "Oui, les batteries CyberSystem 60V de Kress sont compatibles avec toute la gamme d'outils Kress : taille-haies, tronçonneuses, souffleurs, débroussailleuses, etc. C'est un avantage économique si vous possédez déjà des outils de la marque.",
  },
  {
    question: "Quel est le prix d'un robot tondeuse Kress ?",
    reponse:
      "Les robots Kress débutent à 399€ pour le KR101E (600 m²) et vont jusqu'à 999€ pour le KR171E RTK (2000 m²). Les modèles RTK sans fil (KR161E à 749€ et KR171E à 999€) offrent un excellent rapport qualité-prix par rapport aux concurrents sans fil comme Husqvarna.",
  },
  {
    question: "Kress ou Husqvarna : quelle marque choisir ?",
    reponse:
      "Husqvarna est la référence historique avec le meilleur SAV et la plus grande fiabilité prouvée. Kress offre un rapport qualité-prix imbattable en RTK sans fil : le KR161E à 749€ rivalise avec des modèles Husqvarna beaucoup plus chers. Pour un budget maîtrisé avec technologie de pointe, Kress est un excellent choix.",
  },
];

export default function RobotTondeuseKress() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Robots tondeuses Kress Mission 2026",
            description:
              "Comparatif complet de la gamme Kress Mission 2026",
            numberOfItems: kressRobots.length,
            itemListElement: kressRobots.map((robot, index) => ({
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
            { label: "Robot Tondeuse Kress" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl flex items-center justify-between">
          <div className="text-center md:text-left">
            <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
              Robot Tondeuse <span className="text-orange">Kress</span> :
              Comparatif de la Gamme Mission 2026
            </h1>
            <p className="text-lg text-green-200">
              Découvrez notre comparatif complet de la gamme Kress Mission 2026,
              des modèles à fil aux robots RTK sans fil périphérique.
            </p>
          </div>
          <img src="/images/produits/kress-kr121e.jpg" alt="Kress Mission" className="hidden md:block w-48 h-48 object-contain opacity-90" />
        </div>
      </section>

      {/* Présentation de la marque */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Kress : le spécialiste du RTK au meilleur prix
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Kress, marque du groupe Positec (également propriétaire de Worx),
              s&apos;est imposée comme l&apos;un des acteurs les plus innovants
              du marché des robots tondeuses grâce à sa gamme Mission. En
              proposant des modèles RTK{" "}
              <Link
                href="/robot-tondeuse-sans-fil-peripherique"
                className="text-orange hover:underline"
              >
                sans fil périphérique
              </Link>{" "}
              à des prix très compétitifs, Kress démocratise la navigation
              centimétrique jusque-là réservée aux marques premium comme{" "}
              <Link
                href="/robot-tondeuse-husqvarna"
                className="text-orange hover:underline"
              >
                Husqvarna
              </Link>
              .
            </p>
            <p>
              La gamme Kress s&apos;appuie sur le système de batteries
              CyberSystem 60V, offrant puissance et compatibilité avec
              l&apos;ensemble des outils Kress. Du compact KR101E pour les
              petits jardins au performant KR171E RTK pour les grandes surfaces,
              chaque modèle bénéficie du système de coupe optimisé OCS et de
              l&apos;application KressConnect pour un pilotage complet à
              distance.
            </p>
          </div>
        </div>
      </section>

      {/* Tableau comparatif */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Comparatif des robots tondeuses Kress Mission
          </h2>
          <TableauComparatif robots={kressRobots} />
        </div>
      </section>

      {/* Fiches détaillées */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Nos avis détaillés sur chaque modèle Kress
          </h2>
          <div className="space-y-8">
            {kressRobots.map((robot) => (
              <div
                key={robot.id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
              >
                <div className="flex items-center gap-3 bg-gray-800 px-6 py-3 text-white">
                  <h3 className="text-lg font-bold">
                    <Link
                      href={`/robot-tondeuse/${robot.slug}`}
                      className="hover:text-orange"
                    >
                      {robot.nom}
                    </Link>
                  </h3>
                  {robot.badge && (
                    <span className="rounded-full bg-orange/20 px-3 py-0.5 text-xs font-medium text-orange">
                      {robot.badge}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <div className="grid gap-6 md:grid-cols-[200px_1fr] mb-6">
                    {robot.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={robot.image}
                        alt={robot.nom}
                        className="w-full h-48 object-contain bg-gray-50 rounded-xl p-3"
                        loading="lazy"
                      />
                    )}
                    <div>
                  <div className="mb-4 flex flex-wrap items-center gap-4">
                    <NoteEtoiles note={robot.note} />
                    <span className="text-2xl font-bold text-gray-800">
                      {robot.prix}€
                    </span>
                    <span className="rounded-full bg-gray-light px-3 py-1 text-sm text-gray-600">
                      {robot.surface_m2} m²
                    </span>
                    {robot.sans_fil && (
                      <span className="rounded-full bg-orange/10 px-3 py-1 text-sm font-medium text-orange">
                        Sans fil - {robot.technologie}
                      </span>
                    )}
                  </div>
                  <p className="mb-4 text-gray-600 leading-relaxed">
                    {robot.description_longue}
                  </p>
                    </div>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="mb-2 font-semibold text-green-700">
                        Avantages
                      </h4>
                      <ul className="space-y-1">
                        {robot.avantages.map((a) => (
                          <li
                            key={a}
                            className="flex items-start gap-2 text-sm text-gray-600"
                          >
                            <span className="mt-1 text-green-500">+</span>
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-2 font-semibold text-red-600">
                        Inconvénients
                      </h4>
                      <ul className="space-y-1">
                        {robot.inconvenients.map((i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-gray-600"
                          >
                            <span className="mt-1 text-red-400">-</span>
                            {i}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 overflow-hidden rounded-lg border border-gray-200">
                    <table className="w-full text-sm">
                      <tbody className="divide-y divide-gray-200">
                        <tr>
                          <td className="bg-gray-light px-4 py-2 font-medium text-gray-700">Poids</td>
                          <td className="px-4 py-2 text-gray-600">{robot.poids_kg} kg</td>
                        </tr>
                        <tr>
                          <td className="bg-gray-light px-4 py-2 font-medium text-gray-700">Largeur de coupe</td>
                          <td className="px-4 py-2 text-gray-600">{robot.largeur_coupe_cm} cm</td>
                        </tr>
                        <tr>
                          <td className="bg-gray-light px-4 py-2 font-medium text-gray-700">Niveau sonore</td>
                          <td className="px-4 py-2 text-gray-600">{robot.niveau_bruit_db} dB</td>
                        </tr>
                        <tr>
                          <td className="bg-gray-light px-4 py-2 font-medium text-gray-700">Pente maximale</td>
                          <td className="px-4 py-2 text-gray-600">{robot.pente_max}%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-6">
                    <BoutonAmazon
                      href={robot.lien_amazon}
                      texte="Voir le prix sur Amazon"
                      grand
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions fréquentes sur les robots Kress
          </h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* Liens internes */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Découvrez aussi
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/robot-tondeuse-husqvarna" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Husqvarna</Link>
            <Link href="/robot-tondeuse-worx" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Worx (même groupe)</Link>
            <Link href="/robot-tondeuse-stihl" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Stihl</Link>
            <Link href="/robot-tondeuse-sans-fil-peripherique" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Tous les robots sans fil</Link>
            <Link href="/meilleur-robot-tondeuse" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Comparatif complet 2026</Link>
            <Link href="/robot-tondeuse-1000m2" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse 1000 m²</Link>
          </div>
        </div>
      </section>
    </>
  );
}
