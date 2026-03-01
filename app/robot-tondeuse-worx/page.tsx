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
  title: "Robot Tondeuse Worx Landroid 2026 : Comparatif Complet [Avis & Prix]",
  description:
    "Comparatif des robots tondeuses Worx Landroid 2026. M500, L1000 et Vision M600 : système modulaire, Vision AI et batterie PowerShare.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-worx",
  },
};

const typedRobots = robots as Robot[];
const worxRobots = typedRobots.filter((r) => r.marque === "Worx");

const faqItems = [
  {
    question: "Comment fonctionne le système modulaire des Worx Landroid ?",
    reponse:
      "Le système modulaire est la signature des Worx Landroid. Chaque robot est livré avec une configuration de base que vous pouvez enrichir avec des modules optionnels : le module anti-collision ACS (capteurs ultrasons pour éviter les obstacles), le module Find My Landroid (géolocalisation GPS pour retrouver le robot), le kit off-road (roues crantées pour terrains accidentés) ou encore le module voix pour un contrôle vocal. Ce système permet de personnaliser votre robot selon vos besoins et votre budget.",
  },
  {
    question: "Qu'est-ce que la technologie Vision AI du Landroid Vision M600 ?",
    reponse:
      "Le Worx Landroid Vision M600 utilise une caméra HDR avec intelligence artificielle pour naviguer sans aucun fil périphérique. La caméra reconnaît les bordures de pelouse, identifie et évite les obstacles (jouets, animaux, mobilier) et crée une carte visuelle du jardin en temps réel. L'installation est ultra-rapide : sortez le robot, placez la station de charge, et il est opérationnel en moins de 10 minutes. Une vraie révolution par rapport aux robots à fil classiques.",
  },
  {
    question: "La batterie PowerShare Worx est-elle compatible avec d'autres outils ?",
    reponse:
      "Oui, c'est l'un des grands avantages de Worx. La batterie PowerShare 20V utilisée dans les Landroid M500 et L1000 est compatible avec plus de 50 outils de jardin et de bricolage Worx : perceuses, meuleuses, souffleurs, taille-haies, etc. Si vous possédez déjà des outils Worx, vous pouvez partager les batteries, ce qui représente une économie significative.",
  },
  {
    question: "Quel est le prix d'un robot tondeuse Worx Landroid ?",
    reponse:
      "La gamme Worx Landroid débute à 349€ pour le M500 (500 m²), passe à 499€ pour le L1000 (1000 m²) et atteint 999€ pour le Vision M600 (600 m² sans fil). Les modèles M500 et L1000 offrent un excellent rapport qualité-prix dans leur catégorie. Le Vision M600 est plus cher mais supprime totalement le fil périphérique grâce à sa caméra IA.",
  },
  {
    question: "La coupe latérale des Worx Landroid est-elle efficace ?",
    reponse:
      "Oui, la coupe latérale est une spécificité des Worx Landroid très appréciée. Grâce à un design de châssis asymétrique, les lames sont décalées sur le côté, permettant au robot de tondre au plus près des bordures, murs et clôtures. Cela réduit considérablement le besoin de passer manuellement avec un coupe-bordure. C'est un avantage concret par rapport aux robots dont les lames sont centrées sous le châssis.",
  },
  {
    question: "Worx ou Kress : quelle est la différence ?",
    reponse:
      "Worx et Kress appartiennent au même groupe Positec. Worx se positionne sur le segment grand public avec des prix accessibles (349 à 999€), un système modulaire et la batterie PowerShare 20V. Kress vise le segment premium avec la technologie RTK ultra-précise et des batteries CyberSystem 60V plus puissantes. Si votre budget est limité, Worx est le meilleur choix. Si vous cherchez la précision RTK sans fil, orientez-vous vers Kress.",
  },
];

export default function RobotTondeuseWorx() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Robots tondeuses Worx Landroid 2026",
            description:
              "Comparatif complet de la gamme Worx Landroid 2026",
            numberOfItems: worxRobots.length,
            itemListElement: worxRobots.map((robot, index) => ({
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
            { label: "Robot Tondeuse Worx" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl flex items-center justify-between">
          <div className="text-center md:text-left">
            <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
              Robot Tondeuse Worx : Comparatif de la Gamme{" "}
              <span className="text-orange">Landroid 2026</span>
            </h1>
            <p className="text-lg text-green-200">
              Découvrez notre comparatif complet des robots tondeuses Worx
              Landroid 2026 : système modulaire unique, batterie PowerShare et
              Vision AI révolutionnaire.
            </p>
          </div>
          <img src="/images/produits/worx-vision.jpg" alt="Worx Landroid" className="hidden md:block w-48 h-48 object-contain opacity-90" />
        </div>
      </section>

      {/* Présentation de la marque */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Worx : le robot tondeuse modulaire et innovant
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Worx est une marque du groupe Positec, un géant chinois de
              l&apos;outillage également propriétaire de{" "}
              <Link
                href="/robot-tondeuse-kress"
                className="text-orange hover:underline"
              >
                Kress
              </Link>
              . Avec sa gamme Landroid, Worx s&apos;est imposée comme l&apos;une
              des marques les plus populaires sur le marché des robots tondeuses
              grâce à un concept unique : le système modulaire. Chaque Landroid
              peut être personnalisé avec des modules optionnels (anti-collision,
              géolocalisation, tout-terrain) pour s&apos;adapter exactement à
              vos besoins, sans payer pour des fonctionnalités inutiles.
            </p>
            <p>
              L&apos;algorithme AIA (Artificial Intelligence Algorithm) optimise
              les trajectoires de tonte, tandis que la batterie PowerShare 20V
              est compatible avec plus de 50 outils Worx. En 2024, Worx a
              franchi un cap technologique majeur avec le Landroid Vision M600,
              premier robot de la marque à naviguer{" "}
              <Link
                href="/robot-tondeuse-sans-fil-peripherique"
                className="text-orange hover:underline"
              >
                sans fil périphérique
              </Link>{" "}
              grâce à une caméra HDR et l&apos;intelligence artificielle. Une
              innovation qui place Worx parmi les marques les plus avant-gardistes
              du secteur.
            </p>
          </div>
        </div>
      </section>

      {/* Tableau comparatif */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Comparatif des robots tondeuses Worx Landroid
          </h2>
          <TableauComparatif robots={worxRobots} />
        </div>
      </section>

      {/* Fiches détaillées */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Nos avis détaillés sur chaque modèle Worx Landroid
          </h2>
          <div className="space-y-8">
            {worxRobots.map((robot) => (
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

      {/* Guide : quel Worx Landroid choisir */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Quel Worx Landroid choisir ?
          </h2>
          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Petit jardin à petit prix : Landroid M500
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le Landroid M500 à 349€ est le meilleur choix pour les petits
                jardins jusqu&apos;à 500 m² avec un budget maîtrisé. Son
                système modulaire vous permet de commencer avec la base et
                d&apos;ajouter des modules au fil du temps. La batterie
                PowerShare compatible avec les autres outils Worx en fait un
                investissement intelligent si vous êtes déjà dans
                l&apos;écosystème Worx. La coupe latérale AIA assure une tonte
                propre le long des bordures. Un excellent rapport qualité-prix
                pour débuter avec un robot tondeuse.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Jardin moyen polyvalent : Landroid L1000
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le Landroid L1000 à 499€ est le modèle polyvalent pour les
                jardins de taille moyenne jusqu&apos;à 1000 m². Il hérite de
                toutes les qualités du M500 avec une batterie plus puissante et
                une largeur de coupe de 20 cm pour une efficacité accrue. Le
                système modulaire reste disponible pour personnaliser
                l&apos;expérience. À 499€, il se positionne au même prix que le{" "}
                <Link
                  href="/robot-tondeuse-husqvarna"
                  className="text-orange hover:underline"
                >
                  Husqvarna 305
                </Link>{" "}
                tout en offrant le système modulaire et la compatibilité
                PowerShare en bonus.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Innovation sans fil : Landroid Vision M600
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le Landroid Vision M600 à 999€ est le choix technologique par
                excellence. Sa caméra Vision AI lui permet de naviguer sans
                aucun fil périphérique, avec une installation en moins de
                10 minutes. Il reconnaît visuellement les bordures de pelouse et
                évite intelligemment les obstacles. Certes plus cher que les
                modèles à fil, il supprime totalement la contrainte
                d&apos;installation du câble et offre une expérience utilisateur
                incomparable. Idéal pour ceux qui veulent la technologie la plus
                récente sans se compliquer la vie.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions fréquentes sur les robots Worx Landroid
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
              Robot tondeuse Kress (même groupe)
            </Link>
            <Link
              href="/robot-tondeuse-stihl"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Stihl iMOW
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
