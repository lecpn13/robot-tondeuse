import type { Metadata } from "next";
import Link from "next/link";
import robots from "@/data/robots.json";
import type { Robot } from "@/data/types";
import TableauComparatif from "@/components/TableauComparatif";
import CarteRobot from "@/components/CarteRobot";
import FAQ from "@/components/FAQ";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "Robot Tondeuse Sans Fil Périphérique 2026 : Les Meilleurs Modèles GPS & RTK",
  description:
    "Comparatif des meilleurs robots tondeuses sans fil périphérique 2026. GPS, RTK, Vision AI : technologies, modèles et prix pour choisir le meilleur.",
  alternates: {
    canonical:
      "https://www.robottondeuse.fr/robot-tondeuse-sans-fil-peripherique",
  },
};

const typedRobots = robots as Robot[];
const sansFil = typedRobots.filter((r) => r.sans_fil);

const technologies = [
  {
    nom: "GPS (Global Positioning System)",
    description:
      "Le GPS utilise les satellites pour localiser le robot et définir les zones de tonte. Avec une précision de 1 à 3 mètres, il convient parfaitement aux jardins de forme simple sans zones exclues trop précises. L'installation est ultra-rapide via l'application : cartographiez votre pelouse en marchant le long des bordures et le robot est prêt. Le GPS fonctionne par tous les temps, même sous la pluie ou par temps couvert.",
    modeles: "Gardena Sileno Free, Segway Navimow, Mammotion Yuka",
  },
  {
    nom: "RTK (Real-Time Kinematic)",
    description:
      "Le RTK améliore le GPS avec une station de référence au sol qui corrige le signal en temps réel pour atteindre une précision centimétrique de 2-3 cm. Cette précision permet une tonte en lignes parfaitement parallèles, digne d'un stade de football. La station RTK se place dans le jardin avec vue dégagée sur le ciel. C'est la technologie la plus précise disponible pour les particuliers, idéale pour les jardins complexes.",
    modeles: "Husqvarna EPOS (320/430X Nera), Kress KR161E/KR171E, Mammotion Luba 2",
  },
  {
    nom: "Vision AI (Intelligence Artificielle)",
    description:
      "Une caméra HDR embarquée analyse l'environnement en temps réel grâce à l'intelligence artificielle. Le robot reconnaît visuellement les bordures de pelouse, les obstacles (jouets, animaux, mobilier) et les zones interdites sans aucune infrastructure extérieure. L'installation est la plus rapide de toutes : posez la station de charge et le robot apprend seul. La Vision AI peut être moins performante en très faible luminosité.",
    modeles: "Worx Landroid Vision M600, Ecovacs Goat G1-2000",
  },
];

const faqItems = [
  {
    question: "Qu'est-ce qu'un robot tondeuse sans fil périphérique ?",
    reponse:
      "Un robot tondeuse sans fil périphérique n'a pas besoin de câble enterré pour délimiter sa zone de tonte. Il utilise des technologies comme le GPS, le RTK ou la Vision AI pour se repérer et rester dans les limites définies via l'application smartphone. L'avantage principal est une installation beaucoup plus rapide et la possibilité de modifier les zones sans travaux.",
  },
  {
    question: "Un robot sans fil tond-il mieux qu'un avec fil ?",
    reponse:
      "Les robots sans fil, surtout ceux avec RTK, tondent généralement en lignes parallèles systématiques, ce qui donne un résultat plus esthétique et plus uniforme. Les robots avec fil tondent de manière aléatoire, ce qui couvre bien la surface mais peut créer un aspect moins régulier visuellement.",
  },
  {
    question: "Le GPS est-il suffisamment précis pour un robot tondeuse ?",
    reponse:
      "Le GPS seul offre une précision de 1 à 3 mètres, ce qui est suffisant pour la plupart des jardins simples. Le RTK ajoute une station de base pour atteindre une précision de 2-3 cm, indispensable pour les jardins avec des zones exclues précises ou pour obtenir une tonte en lignes parfaites.",
  },
  {
    question: "Peut-on passer d'un robot avec fil à un sans fil ?",
    reponse:
      "Oui, il suffit d'acheter un nouveau robot sans fil. Le fil périphérique existant peut être laissé en place dans le sol, il ne gênera pas. L'installation du nouveau robot est généralement plus rapide puisqu'il n'y a aucun câble à poser.",
  },
  {
    question: "Le robot tondeuse sans fil fonctionne-t-il par temps couvert ?",
    reponse:
      "Oui, le GPS et le RTK fonctionnent par temps couvert, pluvieux ou même neigeux. La Vision AI peut être légèrement moins performante en conditions de très faible luminosité (crépuscule, nuit), mais reste fonctionnelle dans la majorité des situations d'utilisation normale.",
  },
  {
    question: "Quel est le robot tondeuse sans fil le moins cher ?",
    reponse:
      "Le Kress KR161E Mission RTK à 749€ est actuellement le robot tondeuse sans fil le plus abordable offrant une précision centimétrique RTK pour 1500 m². Le Mammotion Yuka 1000 à 799€ et le Gardena Sileno Free 1000 à 799€ sont également des options intéressantes avec navigation GPS.",
  },
  {
    question: "La station RTK est-elle difficile à installer ?",
    reponse:
      "Non, la station RTK se fixe simplement sur un piquet ou un mur, avec une vue dégagée sur le ciel. L'installation complète (station + cartographie du jardin) prend entre 30 minutes et 2 heures selon la taille du terrain. L'application guide l'utilisateur étape par étape.",
  },
  {
    question: "Un robot sans fil peut-il gérer plusieurs zones de tonte ?",
    reponse:
      "Oui, tous les robots sans fil modernes gèrent les multi-zones. Vous pouvez définir via l'application autant de zones que nécessaire, avec des horaires et des fréquences de tonte différents pour chaque zone. C'est d'ailleurs l'un des grands avantages du sans fil par rapport au câble.",
  },
];

export default function SansFilPeripherique() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Robots tondeuses sans fil périphérique 2026",
            description:
              "Comparatif des meilleurs robots tondeuses sans fil périphérique",
            numberOfItems: sansFil.length,
            itemListElement: sansFil.map((robot, index) => ({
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
            { label: "Robot Tondeuse Sans Fil Périphérique" },
          ]}
        />
      </div>

      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
            Robot Tondeuse{" "}
            <span className="text-orange">Sans Fil Périphérique</span> :
            Comparatif des 8 Meilleurs Modèles
          </h1>
          <p className="text-lg text-green-200">
            Fini le câble enterré ! Découvrez les robots tondeuses nouvelle
            génération avec GPS, RTK et Vision AI pour une installation en
            quelques minutes.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Pourquoi choisir un robot tondeuse sans fil périphérique ?
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Le robot tondeuse sans fil périphérique représente la grande
              révolution du marché en 2026. Contrairement aux modèles
              traditionnels qui nécessitent d&apos;enterrer un câble autour de
              la pelouse (opération fastidieuse de 3 à 5 heures), les robots
              sans fil utilisent des technologies avancées pour se repérer de
              manière autonome. Trois technologies principales se partagent le
              marché : le GPS, le RTK et la Vision AI.
            </p>
            <p>
              L&apos;avantage majeur du sans fil est la simplicité
              d&apos;installation. En quelques minutes via une application
              smartphone, vous cartographiez votre jardin et définissez les
              zones de tonte. Vous pouvez modifier ces zones à tout moment sans
              travaux. De plus, la plupart des robots sans fil adoptent une
              tonte systématique en lignes parallèles, offrant un résultat
              esthétique supérieur à la tonte aléatoire des modèles à fil.
              Découvrez notre{" "}
              <Link
                href="/meilleur-robot-tondeuse"
                className="text-orange hover:underline"
              >
                comparatif complet
              </Link>{" "}
              pour comparer avec les modèles à fil.
            </p>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Les 3 technologies de navigation sans fil expliquées
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {technologies.map((tech) => (
              <div
                key={tech.nom}
                className="rounded-xl border border-gray-200 bg-white p-6"
              >
                <h3 className="mb-3 text-xl font-bold text-orange">
                  {tech.nom}
                </h3>
                <p className="mb-4 text-sm text-gray-600 leading-relaxed">
                  {tech.description}
                </p>
                <p className="text-xs text-gray-500">
                  <strong>Modèles :</strong> {tech.modeles}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tableau comparatif */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Comparatif des robots tondeuses sans fil périphérique
          </h2>
          <TableauComparatif robots={sansFil} />
        </div>
      </section>

      {/* Fiches */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Nos avis détaillés sur les robots sans fil
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sansFil.map((robot) => (
              <CarteRobot key={robot.id} robot={robot} />
            ))}
          </div>
        </div>
      </section>

      {/* Guide sans fil vs avec fil */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Sans fil vs avec fil : le comparatif complet
          </h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-4 py-3">Critère</th>
                  <th className="px-4 py-3">Avec fil périphérique</th>
                  <th className="px-4 py-3">Sans fil périphérique</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-medium">Installation</td>
                  <td className="px-4 py-3">3-5h (câble à enterrer)</td>
                  <td className="px-4 py-3 text-green-600">
                    10min-2h (via app)
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Prix</td>
                  <td className="px-4 py-3 text-green-600">199€ - 999€</td>
                  <td className="px-4 py-3">749€ - 2199€</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Qualité de tonte</td>
                  <td className="px-4 py-3">Aléatoire (bonne)</td>
                  <td className="px-4 py-3 text-green-600">
                    En lignes (excellente)
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">
                    Modification des zones
                  </td>
                  <td className="px-4 py-3">Déplacer le câble</td>
                  <td className="px-4 py-3 text-green-600">
                    Via l&apos;application
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Fiabilité</td>
                  <td className="px-4 py-3 text-green-600">
                    Très éprouvée (25+ ans)
                  </td>
                  <td className="px-4 py-3">Technologie récente mais fiable</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Entretien</td>
                  <td className="px-4 py-3">
                    Câble peut se couper / s&apos;abîmer
                  </td>
                  <td className="px-4 py-3 text-green-600">
                    Pas de câble à entretenir
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions fréquentes sur les robots sans fil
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
            <Link
              href="/meilleur-robot-tondeuse"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Comparatif complet 2026
            </Link>
            <Link
              href="/robot-tondeuse-husqvarna"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Husqvarna (EPOS sans fil)
            </Link>
            <Link
              href="/robot-tondeuse-kress"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Kress (RTK abordable)
            </Link>
            <Link
              href="/robot-tondeuse-1000m2"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse 1000 m²
            </Link>
            <Link
              href="/abri-robot-tondeuse"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Abri robot tondeuse
            </Link>
            <Link
              href="/blog/robot-tondeuse-sans-fil-vs-avec-fil"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Guide : sans fil vs avec fil
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
