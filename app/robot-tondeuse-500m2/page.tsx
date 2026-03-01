import type { Metadata } from "next";
import Link from "next/link";
import robots from "@/data/robots.json";
import type { Robot } from "@/data/types";
import TableauComparatif from "@/components/TableauComparatif";
import CarteRobot from "@/components/CarteRobot";
import FAQ from "@/components/FAQ";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Meilleur Robot Tondeuse pour 500m2 en 2026 : Notre TOP 5",
  description:
    "Quel robot tondeuse pour 500m2 ? Comparatif des meilleurs modèles 2026 à petit prix. Parkside, Worx, Gardena, Stihl : avis, prix et guide d'achat.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-500m2",
  },
};

const typedRobots = robots as Robot[];

const robots500 = typedRobots
  .filter((r) => r.surface_m2 >= 500 && r.prix <= 700)
  .sort((a, b) => b.note - a.note || a.prix - b.prix);

const faqItems = [
  {
    question: "Quel est le meilleur robot tondeuse pour 500m2 ?",
    reponse:
      "Le Parkside PAMRS 500 à 199€ est imbattable en prix. Le Worx Landroid M500 à 349€ offre plus de fonctionnalités (modulaire, app). Le Stihl iMOW 3 à 599€ est le choix qualité. Le Gardena Sileno Minimo à 299€ est le plus silencieux.",
  },
  {
    question: "Quel prix pour un robot tondeuse 500m2 ?",
    reponse:
      "Comptez entre 199€ (Parkside) et 599€ (Stihl) pour un robot tondeuse adapté à 500m². Le budget moyen se situe autour de 300-400€. Les modèles sans fil GPS ne sont pas nécessaires pour cette surface.",
  },
  {
    question: "Parkside vs Worx pour 500m2, lequel choisir ?",
    reponse:
      "Le Parkside PAMRS 500 (199€) est l'option la plus économique. Le Worx Landroid M500 (349€) offre un système modulaire, une meilleure app et une coupe latérale. Si votre budget le permet, le Worx est un meilleur investissement à long terme.",
  },
  {
    question: "Faut-il un robot sans fil pour 500m2 ?",
    reponse:
      "Non, pour 500m², un robot avec fil périphérique est largement suffisant et beaucoup plus économique. Le fil s'installe en 2-3 heures et les robots à fil sont très fiables pour cette surface.",
  },
  {
    question: "Un robot tondeuse pour 500m2 gère-t-il les pentes ?",
    reponse:
      "Oui, la plupart des modèles pour 500m² gèrent 15 à 28% de pente. Le Stihl iMOW 3 monte à 28%, le Worx M500 et Gardena Minimo à 25%. Seul le Parkside est limité à 15%.",
  },
];

export default function RobotTondeuse500m2() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Meilleurs robots tondeuses pour 500m2",
            description:
              "Sélection des meilleurs robots tondeuses pour les jardins de 500m2",
            numberOfItems: robots500.length,
            itemListElement: robots500.map((robot, index) => ({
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
            { label: "Robot Tondeuse pour 500m²" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
            Robot Tondeuse pour <span className="text-orange">500m²</span> :
            Les Meilleurs Modèles à Petit Prix
          </h1>
          <p className="text-lg text-green-200">
            Découvrez les robots tondeuses les plus adaptés aux jardins de
            500m² et moins. Comparatif, avis et guide d&apos;achat complet.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Bien choisir son robot tondeuse pour 500 m²
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Un jardin de 500 m² représente la surface standard des petits à
              moyens jardins en France, typique des lotissements de banlieue et
              des maisons de ville avec extérieur. Bonne nouvelle : c&apos;est le
              segment où l&apos;offre de robots tondeuses est la plus abordable.
              Les prix démarrent à seulement 199€ avec le{" "}
              <Link
                href="/robot-tondeuse-parkside"
                className="text-orange hover:underline"
              >
                Parkside PAMRS 500
              </Link>
              , une option entrée de gamme redoutablement efficace, et montent
              jusqu&apos;à 599€ avec le Stihl iMOW 3 pour une qualité de
              fabrication allemande irréprochable.
            </p>
            <p>
              Pour cette surface, les modèles avec fil périphérique dominent
              largement le marché. Ils sont fiables, éprouvés et surtout bien
              plus économiques que les modèles GPS ou RTK qui ne sont pas
              nécessaires pour 500 m². L&apos;installation du fil se fait en 2 à
              3 heures et vous êtes tranquille pour des années. Le Worx
              Landroid M500, le Gardena Sileno Minimo et le Stihl iMOW 3
              complètent l&apos;offre avec chacun leurs points forts. Consultez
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
            Comparatif des robots tondeuses pour 500 m²
          </h2>
          <TableauComparatif robots={robots500} />
        </div>
      </section>

      {/* Fiches en grille */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Tous les modèles pour 500 m²
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {robots500.map((robot) => (
              <CarteRobot key={robot.id} robot={robot} />
            ))}
          </div>
        </div>
      </section>

      {/* Guide */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Guide d&apos;achat : choisir un robot tondeuse pour 500 m²
          </h2>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                1. 500 m², c&apos;est quoi en pratique ?
              </h3>
              <p>
                Un jardin de 500 m² correspond environ à un carré de 22 x 22
                mètres, soit un terrain de taille typique dans les
                lotissements de banlieue en France. C&apos;est une surface
                facile à entretenir avec un robot tondeuse, même un modèle
                d&apos;entrée de gamme. La plupart des robots pour cette
                surface effectuent leur cycle de tonte en quelques heures
                seulement.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                2. Quel budget prévoir ?
              </h3>
              <p>
                Pour un robot tondeuse adapté à 500 m², les prix s&apos;échelonnent
                de 199€ à 599€. Les modèles avec fil périphérique sont les
                plus abordables et parfaitement adaptés à cette surface. Le
                Parkside PAMRS 500 à 199€ représente l&apos;entrée de gamme, le
                Gardena Sileno Minimo à 299€ offre un bon compromis, et le
                Worx Landroid M500 à 349€ est le choix modulaire. Le Stihl
                iMOW 3 à 599€ est le haut de gamme du segment.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                3. Faut-il le sans fil ?
              </h3>
              <p>
                Pour un jardin de 500 m², le sans fil (GPS ou RTK) n&apos;est pas
                nécessaire. Un robot avec fil périphérique est largement
                suffisant, beaucoup plus économique et très fiable pour cette
                surface. Le fil s&apos;installe en 2 à 3 heures et ne nécessite
                ensuite aucun entretien. Le sans fil ne se justifie
                réellement qu&apos;à partir de 1000 m² et plus.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                4. Notre recommandation
              </h3>
              <p>
                Le{" "}
                <Link
                  href="/robot-tondeuse-parkside"
                  className="text-orange hover:underline"
                >
                  Parkside PAMRS 500
                </Link>{" "}
                à 199€ est le meilleur choix pour les petits budgets : simple,
                efficace et imbattable en prix. Le{" "}
                <Link
                  href="/robot-tondeuse-worx"
                  className="text-orange hover:underline"
                >
                  Worx Landroid M500
                </Link>{" "}
                à 349€ est notre favori pour ses fonctionnalités : système
                modulaire, application complète et coupe latérale. Le{" "}
                <Link
                  href="/robot-tondeuse-stihl"
                  className="text-orange hover:underline"
                >
                  Stihl iMOW 3
                </Link>{" "}
                à 599€ est le choix qualité pour ceux qui veulent le meilleur
                sans compromis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions fréquentes : robot tondeuse 500 m²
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
            <Link href="/robot-tondeuse-1000m2" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse 1000m²</Link>
            <Link href="/robot-tondeuse-parkside" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Parkside</Link>
            <Link href="/robot-tondeuse-worx" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Worx</Link>
            <Link href="/robot-tondeuse-gardena" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Gardena</Link>
            <Link href="/robot-tondeuse-stihl" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Stihl</Link>
          </div>
        </div>
      </section>
    </>
  );
}
