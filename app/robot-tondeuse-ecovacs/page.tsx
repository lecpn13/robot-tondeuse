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
  title: "Robot Tondeuse Ecovacs Goat 2026 : Avis et Test Complet",
  description:
    "Test complet du robot tondeuse Ecovacs Goat G1-2000. Decouvrez notre avis sur le premier robot tondeuse a Vision AI sans fil ni GPS.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-ecovacs",
  },
};

const typedRobots = robots as Robot[];
const ecovacsRobots = typedRobots.filter((r) => r.marque === "Ecovacs");

const faqItems = [
  {
    question: "Comment fonctionne la Vision AI du Ecovacs Goat ?",
    reponse:
      "Le Goat utilise deux cameras (RGB + ToF) et l'intelligence artificielle pour reconnaitre visuellement les bordures de pelouse, detecter les obstacles et cartographier le jardin. Aucune infrastructure externe n'est necessaire.",
  },
  {
    question: "Le Ecovacs Goat fonctionne-t-il la nuit ?",
    reponse:
      "La Vision AI fonctionne correctement dans la plupart des conditions d'eclairage, y compris par temps couvert. En tres faible luminosite (crepuscule avance, nuit), les performances peuvent etre legerement reduites. Il est recommande de programmer la tonte en journee.",
  },
  {
    question: "Ecovacs Goat vs Worx Landroid Vision, lequel choisir ?",
    reponse:
      "Le Goat G1-2000 couvre 2000m2 contre 600m2 pour le Worx Vision. Le Goat utilise une double camera (RGB+ToF) pour une meilleure detection. Le Worx est moins cher (999\u20AC vs 1099\u20AC) mais pour une surface bien moindre.",
  },
  {
    question: "Le Ecovacs Goat necessite-t-il des balises ?",
    reponse:
      "Le Goat fonctionne sans aucune balise dans la plupart des jardins. Des balises optionnelles sont disponibles pour les zones complexes (bordures tres similaires a la pelouse) mais ne sont generalement pas necessaires.",
  },
  {
    question: "Ecovacs est-il fiable pour un robot tondeuse ?",
    reponse:
      "Ecovacs est le leader mondial des aspirateurs robots avec des millions d'appareils vendus. Le Goat beneficie de cette expertise en navigation autonome et en IA. C'est le premier modele tondeuse de la marque mais la technologie est eprouvee.",
  },
];

export default function RobotTondeuseEcovacs() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Robots tondeuses Ecovacs Goat 2026",
            description:
              "Test complet du robot tondeuse Ecovacs Goat G1-2000",
            numberOfItems: ecovacsRobots.length,
            itemListElement: ecovacsRobots.map((robot, index) => ({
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
            { label: "Robot Tondeuse Ecovacs" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl flex items-center justify-between">
          <div className="text-center md:text-left">
            <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
              Robot Tondeuse Ecovacs Goat G1 :{" "}
              <span className="text-orange">Sans Fil par Vision AI</span>
            </h1>
            <p className="text-lg text-green-200">
              Decouvrez notre test complet du Ecovacs Goat G1-2000, le premier
              robot tondeuse a naviguer par Vision AI avec double camera
              RGB et ToF.
            </p>
          </div>
          <img src="/images/produits/ecovacs-goat.jpg" alt="Ecovacs Goat" className="hidden md:block w-48 h-48 object-contain opacity-90" />
        </div>
      </section>

      {/* Presentation de la marque */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Ecovacs : le leader des aspirateurs robots se lance dans la tonte
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Ecovacs est le leader mondial des aspirateurs robots avec sa gamme
            Deebot, vendue a des millions d&apos;exemplaires dans le monde
            entier. Fort de cette expertise inegalee en robotique domestique et
            en navigation autonome, Ecovacs a developpe la gamme Goat, une
            nouvelle generation de robots tondeuses qui repousse les limites de
            la technologie. La particularite unique du Goat reside dans sa
            Vision AI : au lieu d&apos;utiliser un fil peripherique, un GPS ou
            des balises RTK, le robot embarque deux cameras (RGB et ToF -
            Time of Flight) couplees a une intelligence artificielle avancee
            capable de reconnaitre visuellement les bordures de pelouse et de
            detecter les obstacles en temps reel. Cette approche revolutionnaire
            offre l&apos;installation la plus simple du marche : aucun cable a
            enterrer, aucune antenne GPS a installer, aucune station de
            reference a configurer. L&apos;application Ecovacs Home, deja
            eprouvee et optimisee sur des millions d&apos;aspirateurs robots,
            pilote le Goat avec la meme simplicite et la meme fiabilite. Avec
            une couverture de 2000 m2 sans fil a un prix competitif de
            1099&euro;, le Ecovacs Goat G1-2000 democratise la tonte autonome
            sans infrastructure pour les grands jardins.
          </p>
        </div>
      </section>

      {/* Tableau comparatif */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Fiche technique du Ecovacs Goat G1-2000
          </h2>
          <TableauComparatif robots={ecovacsRobots} />
        </div>
      </section>

      {/* Fiches detaillees */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Notre avis detaille sur le Ecovacs Goat G1-2000
          </h2>
          <div className="space-y-8">
            {ecovacsRobots.map((robot) => (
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

      {/* Guide : pour qui le Ecovacs Goat est-il fait */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Pour qui le Ecovacs Goat est-il fait ?
          </h2>
          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Le robot tondeuse le plus simple a installer
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le Ecovacs Goat G1-2000 est le choix ideal pour les
                proprietaires de grands jardins jusqu&apos;a 2000 m2 qui
                recherchent l&apos;installation la plus simple possible. Pas de
                fil peripherique a enterrer, pas d&apos;antenne GPS a poser, pas
                de station RTK a configurer : la Vision AI du Goat detecte
                visuellement les limites de votre pelouse grace a ses deux
                cameras (RGB + ToF). C&apos;est egalement le choix parfait pour
                les passionnes de technologie qui souhaitent experimenter la
                navigation par intelligence artificielle, une approche unique
                sur le marche des robots tondeuses. Si vous etes deja dans
                l&apos;ecosysteme Ecovacs avec un aspirateur robot Deebot, vous
                retrouverez l&apos;application Ecovacs Home que vous connaissez
                deja, pour un pilotage unifie de tous vos robots domestiques.
                A 1099&euro; pour 2000 m2 sans fil, le Goat G1-2000 offre un
                rapport surface/prix parmi les plus competitifs du marche,
                surpassant notamment le Worx Landroid Vision limite a 600 m2
                pour un prix proche.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions frequentes sur le Ecovacs Goat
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
              href="/robot-tondeuse-2000m2"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse 2000m2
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
              href="/robot-tondeuse-worx"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Worx Landroid
            </Link>
            <Link
              href="/robot-tondeuse-mammotion"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Mammotion
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
