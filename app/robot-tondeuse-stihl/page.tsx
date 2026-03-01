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
  title: "Robot Tondeuse Stihl iMOW 2026 : Comparatif Complet [Avis & Prix]",
  description:
    "Comparatif des robots tondeuses Stihl iMOW 2026. Avis sur les iMOW 3, 5 et 5 Evo : qualité allemande, coupe-bordure intégré et SAV reconnu.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-stihl",
  },
};

const typedRobots = robots as Robot[];
const stihlRobots = typedRobots.filter((r) => r.marque === "Stihl");

const faqItems = [
  {
    question: "La qualité de fabrication des robots Stihl iMOW est-elle vraiment supérieure ?",
    reponse:
      "Oui, Stihl est reconnue mondialement pour la qualité de fabrication de ses outils motorisés. Fondée en 1926 en Allemagne, la marque applique les standards les plus exigeants de l'industrie à ses robots tondeuses iMOW. Les matériaux sont premium, les assemblages précis, et chaque robot est testé individuellement avant expédition. C'est un investissement durable qui se justifie sur le long terme.",
  },
  {
    question: "Comment fonctionne le SAV Stihl en France ?",
    reponse:
      "Stihl dispose d'un réseau de plus de 3 000 revendeurs agréés en France, ce qui en fait l'un des meilleurs SAV du marché. Chaque revendeur est formé pour assurer la maintenance, les réparations et le conseil sur les robots iMOW. Contrairement aux marques vendues uniquement en ligne, vous bénéficiez d'un interlocuteur local de confiance. Les pièces détachées sont disponibles rapidement grâce à ce réseau dense.",
  },
  {
    question: "Qu'est-ce que la fonction coupe-bordure du Stihl iMOW 5 Evo ?",
    reponse:
      "Le Stihl iMOW 5 Evo est le seul robot tondeuse du marché à intégrer une véritable fonction coupe-bordure. Grâce à un système de lames déportées breveté, il tond jusqu'au bord même de votre pelouse, éliminant la corvée de passer manuellement avec un rotofil ou un coupe-bordure. Cette fonctionnalité exclusive justifie son prix supérieur au iMOW 5 standard.",
  },
  {
    question: "Quel est le prix d'un robot tondeuse Stihl iMOW ?",
    reponse:
      "La gamme Stihl iMOW débute à 599€ pour le iMOW 3 (500 m²), passe à 799€ pour le iMOW 5 (1000 m²) et atteint 999€ pour le iMOW 5 Evo (1000 m² avec coupe-bordure). Le positionnement tarifaire est premium par rapport à la concurrence, mais reflète la qualité de fabrication allemande et l'excellent réseau SAV.",
  },
  {
    question: "Les robots Stihl iMOW nécessitent-ils un fil périphérique ?",
    reponse:
      "Oui, tous les modèles Stihl iMOW actuels (iMOW 3, 5 et 5 Evo) fonctionnent avec un fil périphérique à installer autour de la zone de tonte. L'installation prend entre 2 et 5 heures selon la taille et la complexité du jardin. Stihl ne propose pas encore de modèle sans fil avec navigation GPS ou RTK, contrairement à Husqvarna ou Kress.",
  },
  {
    question: "Comment entretenir un robot tondeuse Stihl iMOW ?",
    reponse:
      "L'entretien d'un Stihl iMOW est simple et peu coûteux. Remplacez les lames toutes les 4 à 8 semaines selon l'utilisation (environ 15 à 25€ le jeu). Nettoyez régulièrement le dessous du robot à l'eau pour éviter l'accumulation d'herbe. En fin de saison, stockez le robot dans un endroit sec et faites contrôler la batterie. Votre revendeur Stihl peut également effectuer une révision annuelle complète.",
  },
];

export default function RobotTondeuseStihl() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Robots tondeuses Stihl iMOW 2026",
            description:
              "Comparatif complet de la gamme Stihl iMOW 2026",
            numberOfItems: stihlRobots.length,
            itemListElement: stihlRobots.map((robot, index) => ({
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
            { label: "Robot Tondeuse Stihl" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl flex items-center justify-between">
          <div className="text-center md:text-left">
            <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
              Robot Tondeuse Stihl : Comparatif de la Gamme{" "}
              <span className="text-orange">iMOW 2026</span>
            </h1>
            <p className="text-lg text-green-200">
              Découvrez notre comparatif complet des robots tondeuses Stihl iMOW
              2026 : qualité allemande légendaire, coupe-bordure intégré et réseau
              SAV inégalé en France.
            </p>
          </div>
          <img src="/images/produits/stihl-imow-5.jpg" alt="Stihl iMOW" className="hidden md:block w-48 h-48 object-contain opacity-90" />
        </div>
      </section>

      {/* Présentation de la marque */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Stihl : la qualité allemande au service de votre pelouse depuis 1926
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Fondée en 1926 par Andreas Stihl à Stuttgart, en Allemagne, la
              marque Stihl s&apos;est imposée comme une référence mondiale dans
              l&apos;outillage motorisé de jardin. Célèbre pour ses
              tronçonneuses et débroussailleuses d&apos;une fiabilité
              légendaire, Stihl a naturellement étendu son savoir-faire aux
              robots tondeuses avec la gamme iMOW. Chaque modèle bénéficie de
              la rigueur d&apos;ingénierie allemande qui a fait la réputation de
              la marque : matériaux premium, assemblages précis et tests de
              qualité rigoureux.
            </p>
            <p>
              La gamme iMOW se distingue par son approche pragmatique : des
              robots tondeuses fiables, silencieux et faciles à utiliser, avec
              un atout de taille, le{" "}
              <strong>coupe-bordure intégré</strong> du iMOW 5 Evo, une
              exclusivité sur le marché. Stihl s&apos;appuie également sur un
              réseau de plus de 3 000 revendeurs agréés en France, garantissant
              un{" "}
              <Link
                href="/robot-tondeuse-husqvarna"
                className="text-orange hover:underline"
              >
                SAV de proximité
              </Link>{" "}
              inégalé. L&apos;application Stihl Connected complète l&apos;offre
              avec un pilotage à distance intuitif de chaque modèle.
            </p>
          </div>
        </div>
      </section>

      {/* Tableau comparatif */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Comparatif des robots tondeuses Stihl iMOW
          </h2>
          <TableauComparatif robots={stihlRobots} />
        </div>
      </section>

      {/* Fiches détaillées */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Nos avis détaillés sur chaque modèle Stihl iMOW
          </h2>
          <div className="space-y-8">
            {stihlRobots.map((robot) => (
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

      {/* Guide : quel Stihl iMOW choisir */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Quel Stihl iMOW choisir ?
          </h2>
          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Petit jardin jusqu&apos;à 500 m² : Stihl iMOW 3
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le iMOW 3 à 599€ est le modèle d&apos;entrée de gamme idéal
                pour les petits jardins. Avec son niveau sonore de seulement
                57 dB, il est l&apos;un des robots les plus silencieux du
                marché, parfait pour les environnements résidentiels denses. Son
                interface volontairement simple le rend accessible même aux
                novices en technologie. Si votre jardin ne dépasse pas 500 m²,
                c&apos;est le choix le plus raisonnable de la gamme Stihl. Il
                gère des pentes jusqu&apos;à 28% et offre la fiabilité
                légendaire de la marque.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Jardin moyen jusqu&apos;à 1000 m² : Stihl iMOW 5
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le iMOW 5 à 799€ est le modèle polyvalent de la gamme, conçu
                pour les jardins de taille moyenne. Il embarque la navigation
                iMap pour des trajectoires de tonte optimisées, et
                l&apos;application Stihl Connected complète avec suivi en temps
                réel. Ses pentes jusqu&apos;à 30% et sa largeur de coupe de
                22 cm en font un robot efficace et performant. Le choix idéal
                si vous cherchez la qualité Stihl pour un jardin standard sans
                avoir besoin du coupe-bordure intégré.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Finition parfaite sans effort : Stihl iMOW 5 Evo
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le iMOW 5 Evo à 999€ est le fleuron de la gamme iMOW, et le
                seul robot tondeuse du marché à intégrer une véritable fonction
                coupe-bordure. Il tond jusqu&apos;au bord même de la pelouse,
                éliminant totalement la corvée du passage manuel au rotofil.
                Avec la navigation iMap évoluée et l&apos;application Stihl
                Connected avancée, il offre le meilleur de la technologie Stihl.
                Un investissement plus élevé de 200€ par rapport au iMOW 5,
                mais qui vous fait gagner un temps considérable en supprimant
                toute finition manuelle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions fréquentes sur les robots Stihl iMOW
          </h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* Liens internes */}
      <section className="bg-gray-light px-4 py-12">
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
              href="/robot-tondeuse-worx"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Worx Landroid
            </Link>
            <Link
              href="/robot-tondeuse-parkside"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Parkside (Lidl)
            </Link>
            <Link
              href="/robot-tondeuse-sans-fil-peripherique"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robots tondeuses sans fil
            </Link>
            <Link
              href="/meilleur-robot-tondeuse"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Meilleur robot tondeuse 2026
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
