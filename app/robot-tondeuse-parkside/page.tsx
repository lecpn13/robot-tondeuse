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
  title: "Robot Tondeuse Parkside (Lidl) 2026 : Avis, Prix et Comparatif",
  description:
    "Avis sur les robots tondeuses Parkside de Lidl 2026. PAMRS 1000 A1 et 500 A1 : les robots les moins chers du marché. Que valent-ils vraiment ?",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-parkside",
  },
};

const typedRobots = robots as Robot[];
const parksideRobots = typedRobots.filter((r) => r.marque === "Parkside");

const faqItems = [
  {
    question: "Les robots tondeuses Parkside de Lidl sont-ils fiables ?",
    reponse:
      "Les robots Parkside PAMRS offrent une fiabilité correcte pour leur gamme de prix. Ne vous attendez pas à la durabilité d'un Husqvarna ou d'un Stihl, mais pour 199 à 299€, vous obtenez un robot fonctionnel qui fait le travail sur des terrains simples et plats. Les retours utilisateurs sont globalement positifs, avec une satisfaction autour de 4/5. La clé est de respecter les limites du produit : surfaces recommandées et pentes modérées.",
  },
  {
    question: "Comment fonctionne le SAV Parkside chez Lidl ?",
    reponse:
      "Le SAV Parkside est géré directement par Lidl. Vous bénéficiez d'une garantie légale de 2 ans avec retour en magasin ou via le service client en ligne. Le point faible est que les conseillers Lidl ne sont pas des spécialistes du jardin motorisé. Pour les problèmes techniques complexes, vous serez orienté vers le service client Parkside par téléphone. Les pièces de rechange sont disponibles sur le site Parkside, mais le choix reste limité par rapport aux marques spécialisées.",
  },
  {
    question: "Les robots Parkside sont-ils disponibles toute l'année ?",
    reponse:
      "Non, c'est l'un des inconvénients majeurs des robots Parkside. Lidl fonctionne par ventes saisonnières : les robots tondeuses sont généralement disponibles au printemps (mars-avril) en quantités limitées. Une fois le stock épuisé, il faut attendre la prochaine promotion. Vous pouvez les trouver sur des marketplaces en ligne (Amazon, eBay) mais souvent à des prix majorés. Suivez les catalogues Lidl et les alertes en ligne pour ne pas rater la vente.",
  },
  {
    question: "Quelle est la qualité de coupe des robots Parkside PAMRS ?",
    reponse:
      "La qualité de coupe des Parkside PAMRS est acceptable sans être exceptionnelle. Les lames rotatives offrent une coupe correcte sur un gazon classique, mais manquent de finesse par rapport aux marques premium. La largeur de coupe de 16 à 18 cm est inférieure à la moyenne du marché (20-22 cm), ce qui rallonge le temps de tonte. Pour un gazon d'agrément standard, le résultat est satisfaisant. Pour un gazon anglais impeccable, orientez-vous vers Stihl ou Husqvarna.",
  },
  {
    question: "Combien de temps dure un robot tondeuse Parkside ?",
    reponse:
      "La durée de vie d'un robot Parkside est estimée entre 3 et 5 ans en utilisation normale, contre 7 à 10 ans pour les marques premium. La batterie est le composant le plus sensible : comptez 2 à 3 saisons avant une perte de capacité notable. Les pièces d'usure (lames, roues) sont remplaçables. Vu le prix d'achat très bas (199 à 299€), même avec une durée de vie plus courte, le coût annuel reste très compétitif par rapport à un modèle haut de gamme.",
  },
  {
    question: "Peut-on trouver des pièces détachées pour les robots Parkside ?",
    reponse:
      "Oui, les pièces détachées les plus courantes (lames, roues, batterie) sont disponibles sur le site officiel Parkside et sur Amazon. Cependant, le choix est nettement plus limité que chez Husqvarna ou Stihl. Les lames de remplacement coûtent environ 10 à 15€ le jeu. Pour les composants électroniques ou la carte mère, la disponibilité peut être aléatoire. C'est un point à considérer si vous souhaitez garder votre robot au-delà de la période de garantie.",
  },
];

export default function RobotTondeuseParkside() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Robots tondeuses Parkside (Lidl) 2026",
            description:
              "Comparatif complet des robots tondeuses Parkside de Lidl 2026",
            numberOfItems: parksideRobots.length,
            itemListElement: parksideRobots.map((robot, index) => ({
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
            { label: "Robot Tondeuse Parkside" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl flex items-center justify-between">
          <div className="text-center md:text-left">
            <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
              Robot Tondeuse Parkside (Lidl) : Notre Avis sur les{" "}
              <span className="text-orange">PAMRS 2026</span>
            </h1>
            <p className="text-lg text-green-200">
              Les robots tondeuses les moins chers du marché à partir de 199€.
              Découvrez notre avis complet sur les Parkside PAMRS 500 A1 et
              1000 A1 vendus chez Lidl.
            </p>
          </div>
          <img src="/images/produits/parkside-1000.jpg" alt="Parkside PAMRS" className="hidden md:block w-48 h-48 object-contain opacity-90" />
        </div>
      </section>

      {/* Présentation de la marque */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Parkside : la marque Lidl qui démocratise le robot tondeuse
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Parkside est la marque d&apos;outillage de Lidl, le géant allemand
              de la grande distribution. Connue pour ses perceuses, meuleuses et
              outils de bricolage à prix cassés, Parkside s&apos;est lancée sur
              le marché des robots tondeuses avec les modèles PAMRS, proposant
              les tarifs les plus bas du secteur : 199€ pour le PAMRS 500 A1 et
              299€ pour le PAMRS 1000 A1. À titre de comparaison, les modèles
              d&apos;entrée de gamme chez{" "}
              <Link
                href="/robot-tondeuse-husqvarna"
                className="text-orange hover:underline"
              >
                Husqvarna
              </Link>{" "}
              débutent à 499€.
            </p>
            <p>
              La promesse Parkside est simple : rendre la tonte automatique
              accessible à tous les budgets, même les plus serrés. Ces robots
              restent basiques dans leurs fonctionnalités (navigation par fil
              périphérique, pas de GPS, pas de cartographie), mais ils
              accomplissent la mission essentielle : tondre votre pelouse de
              manière autonome. La principale contrainte est leur disponibilité
              limitée, car ils sont vendus lors d&apos;opérations saisonnières
              Lidl et les stocks s&apos;écoulent rapidement.
            </p>
          </div>
        </div>
      </section>

      {/* Tableau comparatif */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Comparatif des robots tondeuses Parkside PAMRS
          </h2>
          <TableauComparatif robots={parksideRobots} />
        </div>
      </section>

      {/* Fiches détaillées */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Nos avis détaillés sur chaque modèle Parkside
          </h2>
          <div className="space-y-8">
            {parksideRobots.map((robot) => (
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

      {/* Guide : quel Parkside choisir */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Parkside PAMRS 500 ou 1000 : lequel choisir ?
          </h2>
          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                PAMRS 500 A1 : le robot tondeuse le moins cher du marché
              </h3>
              <p className="text-gray-600 leading-relaxed">
                À seulement 199€, le PAMRS 500 A1 est imbattable pour les
                propriétaires de petits jardins jusqu&apos;à 500 m². Compact et
                léger (7 kg), il se faufile facilement dans les espaces réduits.
                Ses limitations sont claires : pentes modestes de 15% maximum,
                largeur de coupe réduite de 16 cm et finitions plastiques
                basiques. Mais pour une pelouse simple et plate, il fait le
                travail sans faillir. Idéal pour un premier robot tondeuse ou
                un jardin de ville.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                PAMRS 1000 A1 : le meilleur rapport surface/prix
              </h3>
              <p className="text-gray-600 leading-relaxed">
                À 299€ pour 1000 m², le PAMRS 1000 A1 offre le meilleur ratio
                surface couverte par euro dépensé de tout le marché. Il gère
                des pentes jusqu&apos;à 20%, propose une largeur de coupe de
                18 cm et intègre une application smartphone pour la
                programmation à distance. Pour 100€ de plus que le PAMRS 500,
                vous doublez la surface couverte. Si votre jardin dépasse
                400 m², c&apos;est clairement le meilleur choix des deux
                modèles Parkside.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Parkside vs marques premium */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Parkside vs marques premium : que gagnez-vous et que perdez-vous ?
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-green-200 bg-green-50 p-6">
              <h3 className="mb-4 text-lg font-bold text-green-800">
                Ce que vous gagnez avec Parkside
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1 font-bold text-green-600">+</span>
                  <span>
                    <strong>Prix imbattable</strong> : 199 à 299€ contre 499 à
                    2199€ pour les marques premium
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1 font-bold text-green-600">+</span>
                  <span>
                    <strong>Accessibilité</strong> : tonte automatique possible
                    même avec un budget très serré
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1 font-bold text-green-600">+</span>
                  <span>
                    <strong>Simplicité</strong> : pas de fonctionnalités
                    superflues, le robot tond et c&apos;est tout
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1 font-bold text-green-600">+</span>
                  <span>
                    <strong>Risque financier limité</strong> : en cas de
                    problème, la perte est minime
                  </span>
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50 p-6">
              <h3 className="mb-4 text-lg font-bold text-red-800">
                Ce que vous perdez par rapport aux premium
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1 font-bold text-red-600">-</span>
                  <span>
                    <strong>Durabilité</strong> : 3-5 ans contre 7-10 ans pour{" "}
                    <Link
                      href="/robot-tondeuse-stihl"
                      className="text-orange hover:underline"
                    >
                      Stihl
                    </Link>{" "}
                    ou Husqvarna
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1 font-bold text-red-600">-</span>
                  <span>
                    <strong>SAV spécialisé</strong> : pas de réseau de
                    revendeurs experts comme Stihl ou Husqvarna
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1 font-bold text-red-600">-</span>
                  <span>
                    <strong>Technologies avancées</strong> : pas de GPS, RTK,
                    Vision AI ou navigation cartographique
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1 font-bold text-red-600">-</span>
                  <span>
                    <strong>Qualité de coupe</strong> : lames et largeur de
                    coupe inférieures aux{" "}
                    <Link
                      href="/robot-tondeuse-kress"
                      className="text-orange hover:underline"
                    >
                      Kress
                    </Link>{" "}
                    ou{" "}
                    <Link
                      href="/robot-tondeuse-worx"
                      className="text-orange hover:underline"
                    >
                      Worx
                    </Link>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-6">
            <p className="text-sm text-gray-700 leading-relaxed">
              <strong>Notre verdict :</strong> si votre budget est limité et que
              votre jardin est simple (terrain plat, peu d&apos;obstacles, surface
              modérée), les robots Parkside sont un excellent choix pour
              découvrir la tonte automatique. En revanche, pour un terrain
              complexe, un gazon exigeant ou un usage sur le long terme,
              investir dans une marque premium sera plus rentable à l&apos;usage.
              Consultez notre{" "}
              <Link
                href="/meilleur-robot-tondeuse"
                className="text-orange hover:underline"
              >
                comparatif complet 2026
              </Link>{" "}
              pour trouver le meilleur rapport qualité-prix toutes marques
              confondues.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions fréquentes sur les robots Parkside (Lidl)
          </h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* Liens internes */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Découvrez aussi les autres marques
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/robot-tondeuse-husqvarna"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Husqvarna Automower
            </Link>
            <Link
              href="/robot-tondeuse-kress"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Kress Mission
            </Link>
            <Link
              href="/robot-tondeuse-stihl"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Stihl iMOW
            </Link>
            <Link
              href="/robot-tondeuse-worx"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Worx Landroid
            </Link>
            <Link
              href="/meilleur-robot-tondeuse"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Meilleur robot tondeuse 2026
            </Link>
            <Link
              href="/robot-tondeuse-1000m2"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse 1000 m²
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
