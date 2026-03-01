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
  title: "Robot Tondeuse Mammotion 2026 : Yuka et Luba 2, Notre Avis Complet",
  description:
    "Comparatif complet des robots tondeuses Mammotion 2026. Yuka 1000 et Luba 2 AWD 3000 : GPS, RTK, 4 roues motrices et ramassage d'herbe.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-mammotion",
  },
};

const typedRobots = robots as Robot[];
const mammotionRobots = typedRobots.filter((r) => r.marque === "Mammotion");

const faqItems = [
  {
    question: "Mammotion est-elle une marque fiable ?",
    reponse:
      "Oui, Mammotion est une entreprise chinoise spécialisée dans les robots d'extérieur qui a rapidement gagné en crédibilité en Europe. La qualité de fabrication et la technologie GPS/RTK embarquée rivalisent avec les grandes marques. Le SAV est en développement en France.",
  },
  {
    question: "Quelle est la différence entre le Yuka et le Luba 2 ?",
    reponse:
      "Le Yuka 1000 utilise le GPS simple pour 1000m² à 799€, avec option ramassage d'herbe. Le Luba 2 AWD combine GPS+RTK pour une précision centimétrique sur 3000m² avec 4 roues motrices et gestion de pentes extrêmes à 1999€.",
  },
  {
    question: "Le Mammotion Luba 2 gère-t-il vraiment les pentes à 75% ?",
    reponse:
      "Oui, grâce à ses 4 roues motrices (AWD), le Luba 2 est le seul robot tondeuse capable de gravir des pentes allant jusqu'à 75% (36°). C'est un record absolu dans l'industrie des robots tondeuses.",
  },
  {
    question: "Comment fonctionne le GPS+RTK du Mammotion Luba 2 ?",
    reponse:
      "Le système combine le GPS classique avec une station de base RTK qui corrige le signal en temps réel pour atteindre une précision de 2 cm. Cela permet une tonte en lignes parfaitement parallèles et une cartographie 3D du terrain.",
  },
  {
    question: "Le Mammotion Yuka ramasse-t-il vraiment l'herbe ?",
    reponse:
      "Oui, le Yuka 1000 propose en option un système de ramassage unique sur le marché. Il aspire les brins d'herbe coupés dans un bac collecteur. C'est idéal pour ceux qui préfèrent un gazon propre sans mulching.",
  },
];

export default function RobotTondeuseMammotion() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Robots tondeuses Mammotion 2026",
            description:
              "Comparatif complet de la gamme Mammotion 2026",
            numberOfItems: mammotionRobots.length,
            itemListElement: mammotionRobots.map((robot, index) => ({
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
            { label: "Robot Tondeuse Mammotion" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl flex items-center justify-between">
          <div className="text-center md:text-left">
            <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
              Robot Tondeuse Mammotion : La Révolution{" "}
              <span className="text-orange">GPS et RTK</span>
            </h1>
            <p className="text-lg text-green-200">
              Découvrez notre avis complet sur la gamme Mammotion 2026 : du
              Yuka 1000 au puissant Luba 2 AWD 3000.
            </p>
          </div>
          <img src="/images/produits/mammotion-luba2.jpg" alt="Mammotion Luba 2" className="hidden md:block w-48 h-48 object-contain opacity-90" />
        </div>
      </section>

      {/* Présentation de la marque */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Mammotion : la marque chinoise qui bouscule le marché des robots
            tondeuses
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Mammotion est une entreprise chinoise spécialisée dans les robots
              d&apos;extérieur, qui a fait une entrée remarquée sur le marché
              européen depuis 2023. Portée par une technologie de navigation GPS
              et RTK de pointe, la marque s&apos;est rapidement imposée comme
              une alternative crédible aux géants historiques du secteur. Son
              approche est résolument tournée vers l&apos;innovation : là où la
              plupart des constructeurs proposent des évolutions incrémentales,
              Mammotion mise sur des ruptures technologiques qui redéfinissent
              les standards du marché.
            </p>
            <p>
              Le rapport innovation/prix est l&apos;un des principaux atouts de
              la marque. Le Mammotion Luba 2 AWD 3000 est le seul robot tondeuse
              au monde équipé de quatre roues motrices, lui permettant de gravir
              des pentes allant jusqu&apos;à 75% (36°), un record absolu dans
              l&apos;industrie. Sa navigation GPS+RTK offre une précision
              centimétrique pour une tonte en lignes parfaitement parallèles,
              rivalisant avec les systèmes les plus coûteux de{" "}
              <Link
                href="/robot-tondeuse-husqvarna"
                className="text-orange hover:underline"
              >
                Husqvarna
              </Link>{" "}
              ou de{" "}
              <Link
                href="/robot-tondeuse-segway"
                className="text-orange hover:underline"
              >
                Segway
              </Link>
              . De son côté, le Yuka 1000 se distingue par une fonctionnalité
              unique sur le marché : un système de ramassage d&apos;herbe en
              option qui aspire les brins coupés dans un bac collecteur, une
              première pour un robot tondeuse autonome. Cette capacité à
              proposer des fonctionnalités inédites à des prix maîtrisés fait de
              Mammotion une marque à suivre de très près pour tous les
              propriétaires de jardins en quête de performance et
              d&apos;innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Tableau comparatif */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Comparatif des robots tondeuses Mammotion
          </h2>
          <TableauComparatif robots={mammotionRobots} />
        </div>
      </section>

      {/* Fiches détaillées */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Nos avis détaillés sur chaque modèle Mammotion
          </h2>
          <div className="space-y-8">
            {mammotionRobots.map((robot) => (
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
                      {robot.prix}&euro;
                    </span>
                    <span className="rounded-full bg-gray-light px-3 py-1 text-sm text-gray-600">
                      {robot.surface_m2} m&sup2;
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

                  {/* Specs table */}
                  <div className="mt-6 overflow-hidden rounded-lg border border-gray-200">
                    <table className="w-full text-sm">
                      <tbody className="divide-y divide-gray-200">
                        <tr>
                          <td className="bg-gray-light px-4 py-2 font-medium text-gray-700">
                            Poids
                          </td>
                          <td className="px-4 py-2 text-gray-600">
                            {robot.poids_kg} kg
                          </td>
                        </tr>
                        <tr>
                          <td className="bg-gray-light px-4 py-2 font-medium text-gray-700">
                            Largeur de coupe
                          </td>
                          <td className="px-4 py-2 text-gray-600">
                            {robot.largeur_coupe_cm} cm
                          </td>
                        </tr>
                        <tr>
                          <td className="bg-gray-light px-4 py-2 font-medium text-gray-700">
                            Niveau sonore
                          </td>
                          <td className="px-4 py-2 text-gray-600">
                            {robot.niveau_bruit_db} dB
                          </td>
                        </tr>
                        <tr>
                          <td className="bg-gray-light px-4 py-2 font-medium text-gray-700">
                            Pente maximale
                          </td>
                          <td className="px-4 py-2 text-gray-600">
                            {robot.pente_max}%
                          </td>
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

      {/* Guide : pour qui Mammotion est-il fait ? */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Pour qui Mammotion est-il fait ?
          </h2>
          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Jardin moyen avec GPS : Yuka 1000 à 799&euro;
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le Mammotion Yuka 1000 est parfait pour les jardins
                jusqu&apos;à 1000 m&sup2;. Sa navigation GPS{" "}
                <Link
                  href="/robot-tondeuse-sans-fil-peripherique"
                  className="text-orange hover:underline"
                >
                  sans fil périphérique
                </Link>{" "}
                simplifie l&apos;installation et la tonte au quotidien. Son
                option de ramassage d&apos;herbe est unique sur le marché des
                robots tondeuses, idéale pour ceux qui préfèrent un gazon propre
                sans résidus de mulching. À 799&euro;, il offre un excellent
                rapport qualité-prix pour les propriétaires qui veulent la
                simplicité et l&apos;innovation à un prix maîtrisé, comparable
                au{" "}
                <Link
                  href="/robot-tondeuse-segway"
                  className="text-orange hover:underline"
                >
                  Segway Navimow i105E
                </Link>{" "}
                tout en proposant une surface couverte deux fois supérieure.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Grand terrain exigeant : Luba 2 AWD 3000 à 1 999&euro;
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le Mammotion Luba 2 AWD 3000 est conçu pour les très grands
                terrains jusqu&apos;à{" "}
                <Link
                  href="/robot-tondeuse-3000m2"
                  className="text-orange hover:underline"
                >
                  3000 m&sup2;
                </Link>
                . Sa technologie GPS+RTK offre une précision centimétrique pour
                une tonte en lignes parfaitement parallèles. Ses 4 roues
                motrices (AWD) lui permettent d&apos;affronter des pentes
                allant jusqu&apos;à 75%, un record absolu dans l&apos;industrie.
                C&apos;est le robot tondeuse le plus puissant du marché,
                destiné aux propriétaires exigeants qui possèdent de grands
                terrains vallonnés et qui veulent la technologie la plus avancée
                disponible. Un investissement premium qui surpasse même le{" "}
                <Link
                  href="/robot-tondeuse-husqvarna"
                  className="text-orange hover:underline"
                >
                  Husqvarna 430X Nera
                </Link>{" "}
                en capacité de pente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions fréquentes sur les robots Mammotion
          </h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* Liens internes */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Découvrez aussi nos autres guides
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/meilleur-robot-tondeuse"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Meilleur robot tondeuse 2026
            </Link>
            <Link
              href="/robot-tondeuse-3000m2"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse 3000m&sup2;
            </Link>
            <Link
              href="/robot-tondeuse-gps"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse GPS
            </Link>
            <Link
              href="/robot-tondeuse-sans-fil-peripherique"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robots tondeuses sans fil
            </Link>
            <Link
              href="/robot-tondeuse-husqvarna"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Husqvarna Automower
            </Link>
            <Link
              href="/robot-tondeuse-segway"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Segway Navimow
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
