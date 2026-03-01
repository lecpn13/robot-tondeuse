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
  title: "Robot Tondeuse Gardena Sileno 2026 : Comparatif et Avis Complet",
  description:
    "Comparatif complet des robots tondeuses Gardena Sileno 2026. Du Minimo 250 au Sileno Free 1000 sans fil GPS, decouvrez la gamme Gardena et trouvez le modele ideal pour votre jardin.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-gardena",
  },
};

const typedRobots = robots as Robot[];
const gardenaRobots = typedRobots.filter((r) => r.marque === "Gardena");

const faqItems = [
  {
    question: "Quel est le meilleur robot tondeuse Gardena en 2026 ?",
    reponse:
      "Le Sileno Free 1000 est le plus avance avec GPS sans fil. Le Sileno Life 750 offre le meilleur compromis qualite/prix. Le Minimo 250 est parfait pour les petits jardins.",
  },
  {
    question: "Gardena et Husqvarna, quelle difference ?",
    reponse:
      "Gardena est une filiale du groupe Husqvarna depuis 2007. Gardena se positionne sur l'entree et le milieu de gamme avec des modeles simples et silencieux, tandis que Husqvarna cible le haut de gamme avec sa technologie EPOS.",
  },
  {
    question: "Le Gardena Sileno Free 1000 est-il vraiment sans fil ?",
    reponse:
      "Oui, le Sileno Free utilise une navigation GPS integree qui permet de se passer completement du fil peripherique. La cartographie se fait via l'application smartphone en quelques minutes.",
  },
  {
    question: "Comment installer un robot tondeuse Gardena ?",
    reponse:
      "Pour les modeles a fil (Minimo, Life), comptez 2-4h pour poser le cable peripherique. Le Sileno Free s'installe en 30 minutes via l'application GPS. Tous les modeles sont compatibles avec l'app Gardena Smart.",
  },
  {
    question: "Les robots Gardena sont-ils silencieux ?",
    reponse:
      "Oui, les Gardena Sileno sont parmi les robots les plus silencieux du marche, entre 57 et 58 dB. A titre de comparaison, c'est le niveau sonore d'une conversation normale. Ils peuvent tondre le soir ou tot le matin sans gener.",
  },
];

export default function RobotTondeuseGardena() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Robots tondeuses Gardena Sileno 2026",
            description:
              "Comparatif complet de la gamme Gardena Sileno 2026",
            numberOfItems: gardenaRobots.length,
            itemListElement: gardenaRobots.map((robot, index) => ({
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
            { label: "Robot Tondeuse Gardena" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl flex items-center justify-between">
          <div className="text-center md:text-left">
            <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
              Robot Tondeuse Gardena : Toute la Gamme{" "}
              <span className="text-orange">Sileno 2026</span>
            </h1>
            <p className="text-lg text-green-200">
              Decouvrez notre comparatif complet de la gamme Gardena Sileno
              2026, du Minimo 250 compact au Sileno Free 1000 sans fil GPS.
            </p>
          </div>
          <img src="/images/produits/gardena-minimo.jpg" alt="Gardena Sileno" className="hidden md:block w-48 h-48 object-contain opacity-90" />
        </div>
      </section>

      {/* Presentation de la marque */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Gardena : le specialiste du jardin depuis 1961
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Fondee en 1961 en Suede, Gardena s&apos;est imposee comme la
            reference europeenne de l&apos;outillage de jardin, en particulier
            dans les domaines de l&apos;arrosage et de l&apos;entretien des
            pelouses. Depuis son rachat par le groupe Husqvarna en 2007, la
            marque beneficie d&apos;un savoir-faire technologique de pointe
            tout en conservant son positionnement accessible et grand public.
            La gamme Sileno, dediee aux robots tondeuses, est reconnue pour
            sa fiabilite exemplaire et son fonctionnement parmi les plus
            silencieux du marche. Chaque modele integre la technologie
            exclusive SensorControl qui adapte automatiquement la frequence
            de tonte en fonction de la pousse de l&apos;herbe, garantissant
            une pelouse toujours impeccable sans intervention manuelle. La
            fonction CorridorCut permet aux robots de naviguer efficacement
            dans les passages etroits, un atout majeur pour les jardins
            complexes. L&apos;ensemble de la gamme est pilotable via
            l&apos;application Gardena Smart, offrant un controle complet a
            distance, la programmation de plages horaires et le suivi en
            temps reel de l&apos;etat de la tonte.
          </p>
        </div>
      </section>

      {/* Tableau comparatif */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Comparatif des robots tondeuses Gardena Sileno
          </h2>
          <TableauComparatif robots={gardenaRobots} />
        </div>
      </section>

      {/* Fiches detaillees */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Nos avis detailles sur chaque modele Gardena
          </h2>
          <div className="space-y-8">
            {gardenaRobots.map((robot) => (
              <div
                key={robot.id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
              >
                <div className="flex items-center gap-3 bg-gray-800 px-6 py-3 text-white">
                  <h3 className="text-lg font-bold">{robot.nom}</h3>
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
                      {robot.surface_m2} m2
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
                        Inconvenients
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

      {/* Guide : quel modele pour quelle surface */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Quel Gardena Sileno choisir selon sa surface ?
          </h2>
          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Petit jardin jusqu&apos;a 250 m2 : Sileno Minimo 250 a 299&euro;
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le Sileno Minimo 250 est le modele ultra-compact de la gamme
                Gardena, ideal pour les petits jardins urbains. Malgre sa
                taille reduite, il integre la technologie CorridorCut pour
                naviguer dans les passages etroits et offre un fonctionnement
                parmi les plus silencieux du marche. Un choix parfait pour
                entretenir sa pelouse sans effort et sans bruit a un prix
                tres accessible de 299&euro;.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Jardin moyen 250-750 m2 : Sileno Life 750 a 599&euro;
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le Sileno Life 750 est le modele polyvalent de la gamme,
                equipe de la technologie SensorControl qui adapte
                automatiquement la frequence de tonte. Connecte en WiFi et
                Bluetooth via l&apos;application Gardena Smart, il gere des
                pentes jusqu&apos;a 30% et constitue le meilleur compromis
                qualite-prix de la gamme Gardena a 599&euro;.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Grand jardin 750-1000 m2 : Sileno Free 1000 a 799&euro;
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le Sileno Free 1000 est le fleuron de la gamme Gardena avec
                sa navigation GPS sans fil qui elimine completement le besoin
                de cable peripherique. L&apos;installation se fait en quelques
                minutes via l&apos;application smartphone, et la gestion
                multizone permet de couvrir plusieurs espaces de tonte
                distincts. A 799&euro;, c&apos;est le robot sans fil le plus
                accessible du marche pour les grands jardins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions frequentes sur les robots Gardena
          </h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* Liens internes */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Decouvrez aussi nos autres guides
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
              Robot tondeuse 1000m2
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
              Robot tondeuse Kress Mission
            </Link>
            <Link
              href="/robot-tondeuse-sans-fil-peripherique"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robots tondeuses sans fil
            </Link>
            <Link
              href="/robot-tondeuse-500m2"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse 500m2
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
