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
    "Robot Tondeuse GPS Sans Fil Périphérique 2026 : Les Meilleurs Modèles",
  description:
    "Comparatif des robots tondeuses GPS sans fil périphérique 2026. GPS, RTK, Vision AI : découvrez les meilleurs modèles, technologies et prix.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-gps",
  },
};

const typedRobots = robots as Robot[];
const robotsGps = typedRobots
  .filter((r) => r.sans_fil)
  .sort((a, b) => b.note - a.note || a.prix - b.prix);

const technologies = [
  {
    nom: "GPS (Global Positioning System)",
    description:
      "Le GPS utilise les satellites pour localiser le robot avec une précision de 1 à 3 mètres. Suffisant pour la plupart des jardins de forme simple. L'installation est ultra-rapide via l'application : cartographiez votre pelouse en marchant le long des bordures. Le GPS fonctionne par tous les temps. Modèles : Gardena Sileno Free, Segway Navimow, Mammotion Yuka, Husqvarna 320 Nera.",
  },
  {
    nom: "RTK (Real-Time Kinematic)",
    description:
      "Le RTK améliore le GPS avec une station de base au sol qui corrige le signal pour atteindre une précision centimétrique de 2-3 cm. Permet une tonte en lignes parfaitement parallèles, digne d'un stade de football. Idéal pour les jardins complexes nécessitant une délimitation précise. Modèles : Kress KR161E/KR171E, Mammotion Luba 2 AWD, Husqvarna EPOS.",
  },
  {
    nom: "Vision AI (Intelligence Artificielle)",
    description:
      "Une caméra HDR embarquée analyse l'environnement en temps réel grâce à l'intelligence artificielle. Le robot reconnaît visuellement les bordures, les obstacles et les zones interdites. Aucune infrastructure externe nécessaire, installation la plus rapide de toutes. Performances légèrement réduites en très faible luminosité. Modèles : Worx Landroid Vision M600, Ecovacs Goat G1-2000.",
  },
];

const faqItems = [
  {
    question: "Quel est le meilleur robot tondeuse GPS en 2026 ?",
    reponse:
      "Le Husqvarna 430X Nera avec technologie EPOS est la référence absolue pour les grands terrains. Le Kress KR161E RTK offre le meilleur rapport qualité/prix en sans fil. Le Gardena Sileno Free 1000 est idéal pour une première expérience GPS abordable.",
  },
  {
    question:
      "Le GPS est-il suffisamment précis pour un robot tondeuse ?",
    reponse:
      "Le GPS seul (1-3m de précision) convient aux jardins simples. Le RTK (2-3 cm) est nécessaire pour les jardins complexes ou la tonte en lignes parfaites. La Vision AI offre une alternative sans infrastructure.",
  },
  {
    question: "Un robot GPS fonctionne-t-il sous les arbres ?",
    reponse:
      "Oui, le GPS fonctionne sous les arbres dans la plupart des cas. Les arbres très hauts et denses peuvent légèrement réduire la précision. Le RTK avec station de base compense mieux ces interférences. La Vision AI n'est pas affectée par les arbres.",
  },
  {
    question: "Combien coûte un robot tondeuse GPS ?",
    reponse:
      "Les prix vont de 749\u20AC (Kress KR161E RTK) à 2199\u20AC (Husqvarna 430X Nera). Le segment 799-1299\u20AC offre le meilleur choix avec Gardena Free, Segway Navimow et Mammotion Yuka.",
  },
  {
    question: "GPS ou RTK, quelle différence ?",
    reponse:
      "Le GPS offre une précision de 1-3 mètres, suffisante pour la navigation générale. Le RTK ajoute une station de correction au sol pour atteindre 2-3 cm de précision. Le RTK permet la tonte en lignes parallèles parfaites.",
  },
  {
    question: "Peut-on passer d'un robot avec fil à un GPS ?",
    reponse:
      "Oui, il suffit d'acheter un nouveau robot GPS. Le fil existant peut rester en place, il ne gêne pas. L'installation du GPS est beaucoup plus rapide que celle du fil initial.",
  },
];

export default function RobotTondeuseGps() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Robots tondeuses GPS sans fil périphérique 2026",
            description:
              "Comparatif des meilleurs robots tondeuses GPS sans fil périphérique",
            numberOfItems: robotsGps.length,
            itemListElement: robotsGps.map((robot, index) => ({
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
            { label: "Robot Tondeuse GPS" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
            Robot Tondeuse GPS : Les Meilleurs Modèles{" "}
            <span className="text-orange">Sans Fil Périphérique</span>
          </h1>
          <p className="text-lg text-green-200">
            Fini le câble enterré ! Découvrez les robots tondeuses GPS, RTK
            et Vision AI pour une installation en quelques minutes et une
            tonte parfaite.
          </p>
        </div>
      </section>

      {/* Technologies */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            GPS, RTK, Vision AI : Comprendre les Technologies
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
                <p className="text-sm text-gray-600 leading-relaxed">
                  {tech.description}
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
            Comparatif des robots tondeuses GPS
          </h2>
          <TableauComparatif robots={robotsGps} />
        </div>
      </section>

      {/* Fiches robots */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Tous les robots tondeuses GPS
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {robotsGps.map((robot) => (
              <CarteRobot key={robot.id} robot={robot} />
            ))}
          </div>
        </div>
      </section>

      {/* Avantages vs Inconvénients */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Avantages et Inconvénients de la Navigation GPS
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-4 text-xl font-bold text-green-700">
                Avantages
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1 text-green-500">+</span>
                  Installation rapide en quelques minutes via l&apos;application
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1 text-green-500">+</span>
                  Pas de câble à enterrer ni à entretenir
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1 text-green-500">+</span>
                  Gestion multi-zones facilitée
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1 text-green-500">+</span>
                  Tonte en lignes parallèles (surtout RTK)
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1 text-green-500">+</span>
                  Modification des zones sans travaux
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1 text-green-500">+</span>
                  Cartographie 3D du terrain possible
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-4 text-xl font-bold text-red-700">
                Inconvénients
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1 text-red-500">-</span>
                  Prix plus élevé que les modèles à fil (dès 749&euro;)
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1 text-red-500">-</span>
                  Dépendance au signal GPS (arbres hauts peuvent gêner)
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1 text-red-500">-</span>
                  Station RTK à installer pour la précision maximale
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1 text-red-500">-</span>
                  Technologie plus récente, moins de recul
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1 text-red-500">-</span>
                  Vision AI sensible à la luminosité
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions Fréquentes sur les Robots Tondeuses GPS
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
              href="/robot-tondeuse-sans-fil-peripherique"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robots sans fil périphérique
            </Link>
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
              Robot tondeuse Husqvarna
            </Link>
            <Link
              href="/robot-tondeuse-kress"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Kress
            </Link>
            <Link
              href="/robot-tondeuse-mammotion"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Mammotion
            </Link>
            <Link
              href="/robot-tondeuse-segway"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Segway
            </Link>
            <Link
              href="/robot-tondeuse-ecovacs"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Ecovacs
            </Link>
            <Link
              href="/robot-tondeuse-2000m2"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse 2000 m²
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
