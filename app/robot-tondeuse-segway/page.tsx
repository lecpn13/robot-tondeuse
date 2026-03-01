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
  title: "Robot Tondeuse Segway Navimow 2026 : Avis et Comparatif Complet",
  description:
    "Comparatif complet des robots tondeuses Segway Navimow 2026. Du i105E au H1500E, decouvrez nos avis et tests sur la gamme GPS sans fil abordable.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-segway",
  },
};

const typedRobots = robots as Robot[];
const segwayRobots = typedRobots.filter((r) => r.marque === "Segway");

const faqItems = [
  {
    question: "Segway fabrique-t-il de bons robots tondeuses ?",
    reponse:
      "Oui, Segway applique son expertise en vehicules autonomes a la tonte. La gamme Navimow est reconnue pour sa qualite de construction et sa navigation GPS precise. Les mises a jour OTA ameliorent continuellement les performances.",
  },
  {
    question: "Le Segway Navimow fonctionne-t-il sans fil ?",
    reponse:
      "Oui, tous les Navimow utilisent la technologie GPS Exact Fusion pour naviguer sans aucun cable peripherique. L'installation prend quelques minutes via l'application smartphone.",
  },
  {
    question: "Segway Navimow vs Husqvarna, lequel choisir ?",
    reponse:
      "Segway offre un bon rapport qualite/prix en GPS sans fil. Husqvarna propose une technologie EPOS plus precise (RTK) mais a un prix superieur. Pour un budget maitrise en sans fil, Segway est un excellent choix.",
  },
  {
    question: "Le Navimow H1500E vaut-il son prix de 1299\u20AC ?",
    reponse:
      "Oui, pour 1500m2 en sans fil GPS, le H1500E est competitif. Il offre un design premium, une detection d'obstacles avancee et des mises a jour regulieres. C'est moins cher qu'un Husqvarna Nera equivalent.",
  },
  {
    question: "Comment installer un Segway Navimow ?",
    reponse:
      "L'installation est simple : placez la station de charge, ouvrez l'application Navimow, et cartographiez votre jardin en marchant le long des bordures. Le robot est operationnel en 15-30 minutes selon la taille du terrain.",
  },
];

export default function RobotTondeuseSegway() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Robots tondeuses Segway Navimow 2026",
            description:
              "Comparatif complet de la gamme Segway Navimow 2026",
            numberOfItems: segwayRobots.length,
            itemListElement: segwayRobots.map((robot, index) => ({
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
            { label: "Robot Tondeuse Segway" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl flex items-center justify-between">
          <div className="text-center md:text-left">
            <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
              Robot Tondeuse Segway Navimow :{" "}
              <span className="text-orange">Sans Fil GPS Abordable</span>
            </h1>
            <p className="text-lg text-green-200">
              Decouvrez notre comparatif complet de la gamme Segway Navimow
              2026, des robots tondeuses GPS sans fil au meilleur rapport
              qualite-prix du marche.
            </p>
          </div>
          <img src="/images/produits/segway-h1500e.jpg" alt="Segway Navimow" className="hidden md:block w-48 h-48 object-contain opacity-90" />
        </div>
      </section>

      {/* Presentation de la marque */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Segway Navimow : l&apos;expertise des vehicules autonomes au service de votre pelouse
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Segway est une marque connue dans le monde entier pour ses
            trottinettes electriques et ses solutions de mobilite personnelle.
            Forte de cette expertise en navigation autonome et en vehicules
            electriques, Segway a developpe la gamme Navimow, une serie de
            robots tondeuses sans fil peripherique utilisant la technologie GPS
            pour se reperer avec precision dans votre jardin. Au coeur de chaque
            Navimow se trouve la technologie Exact Fusion Locating, un systeme
            innovant qui combine GPS, gyroscope et accelerometre pour une
            localisation centimetrique sans aucune infrastructure externe. Face
            aux geants comme Husqvarna et Gardena, Segway se demarque par un
            rapport qualite-prix particulierement competitif, rendant la tonte
            sans fil GPS accessible a un plus grand nombre de proprietaires. Le
            design premium en noir et orange est immediatement reconnaissable et
            temoigne du soin apporte a l&apos;esthetique du produit. Les mises a jour
            OTA (Over The Air) ajoutent regulierement de nouvelles
            fonctionnalites et ameliorent les performances existantes, assurant
            que votre robot reste a la pointe de la technologie. La presence
            europeenne de Segway est en pleine croissance, avec un reseau de
            distribution et un service apres-vente qui se renforcent chaque
            annee pour accompagner les utilisateurs.
          </p>
        </div>
      </section>

      {/* Tableau comparatif */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Comparatif des robots tondeuses Segway Navimow
          </h2>
          <TableauComparatif robots={segwayRobots} />
        </div>
      </section>

      {/* Fiches detaillees */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Nos avis detailles sur chaque modele Segway Navimow
          </h2>
          <div className="space-y-8">
            {segwayRobots.map((robot) => (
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

      {/* Guide : quel modele choisir */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Quel Segway Navimow choisir ?
          </h2>
          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Petit jardin jusqu&apos;a 500 m2 : Navimow i105E a 799&euro;
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le Navimow i105E est le modele ideal pour les petits jardins
                jusqu&apos;a 500 m2. Compact et agile, il utilise la navigation
                GPS Exact Fusion pour se reperer sans aucun fil peripherique.
                L&apos;installation est rapide via l&apos;application smartphone et le
                robot est operationnel en quelques minutes. Son design premium
                noir et orange en fait un objet elegant dans votre jardin.
                A 799&euro;, c&apos;est l&apos;un des robots tondeuses GPS sans fil les
                plus abordables du marche.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Grand jardin jusqu&apos;a 1500 m2 : Navimow H1500E a 1299&euro;
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le Navimow H1500E est concu pour les grands terrains
                jusqu&apos;a 1500 m2. Il embarque un GPS haute precision et un
                systeme de detection d&apos;obstacles avance pour une tonte
                autonome en toute securite. Son ecran LED integre permet de
                suivre l&apos;etat du robot directement sur l&apos;appareil. A
                1299&euro;, il offre un excellent rapport qualite-prix compare
                aux modeles concurrents sans fil couvrant la meme surface,
                comme le Husqvarna Automower 320 Nera au meme prix mais pour
                une surface legerement superieure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions frequentes sur les robots Segway Navimow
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
              href="/robot-tondeuse-gps"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robots tondeuses GPS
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
              Robot tondeuse Husqvarna
            </Link>
            <Link
              href="/robot-tondeuse-mammotion"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Mammotion
            </Link>
            <Link
              href="/robot-tondeuse-1000m2"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse 1000m2
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
