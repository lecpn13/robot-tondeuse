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
  title: "Robot Tondeuse Husqvarna Automower 2026 : Quel Modele Choisir ?",
  description:
    "Comparatif complet des robots tondeuses Husqvarna Automower 2026. Du 305 au 430X Nera, trouvez le modele ideal pour votre jardin.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-husqvarna",
  },
};

const typedRobots = robots as Robot[];
const husqvarnaRobots = typedRobots.filter((r) => r.marque === "Husqvarna");

const faqItems = [
  {
    question: "Quel est le meilleur robot tondeuse Husqvarna en 2026 ?",
    reponse:
      "Le Husqvarna Automower 430X Nera est le modele le plus performant de la gamme avec sa technologie EPOS sans fil, sa couverture de 3200 m2 et sa note de 4.8/5. Pour un budget plus reduit, l'Automower 305 offre un excellent rapport qualite-prix a 499\u20AC pour les jardins jusqu'a 1000 m2.",
  },
  {
    question: "Quelle est la difference entre Automower avec fil et sans fil (Nera) ?",
    reponse:
      "Les modeles classiques (305, 310 Mark II) utilisent un fil peripherique enterre pour delimiter la zone de tonte. Les modeles Nera (320, 430X) utilisent la technologie EPOS avec GPS pour se reperer sans aucun cable, permettant une tonte en lignes paralleles et une installation plus rapide.",
  },
  {
    question: "Husqvarna Automower 305 ou 310 Mark II : lequel choisir ?",
    reponse:
      "Les deux couvrent 1000 m2, mais le 310 Mark II offre une connectivite amelioree (Bluetooth + cellulaire), une meilleure gestion des passages etroits et une protection antivol renforcee. Le 305 a 499\u20AC reste le meilleur choix si votre budget est limite et que vous n'avez pas besoin de ces fonctionnalites avancees.",
  },
  {
    question: "La technologie EPOS Husqvarna est-elle fiable ?",
    reponse:
      "Oui, la technologie EPOS (Exact Positioning Operating System) de Husqvarna est tres fiable. Elle utilise un GPS differentiel avec station de reference pour une precision centimetrique. Elle fonctionne par tous les temps, y compris sous la pluie. Seuls les obstacles tres hauts (grands arbres, batiments) peuvent legerement affecter le signal.",
  },
  {
    question: "Combien coute l'entretien d'un Husqvarna Automower ?",
    reponse:
      "L'entretien annuel d'un Husqvarna Automower est tres abordable. Comptez environ 20 a 30\u20AC pour un jeu de lames de remplacement (a changer toutes les 4 a 8 semaines selon l'utilisation). Le reseau de revendeurs agrees Husqvarna propose egalement des forfaits de maintenance annuelle incluant la revision complete du robot.",
  },
  {
    question: "Peut-on installer un Husqvarna Automower soi-meme ?",
    reponse:
      "Oui, l'installation est possible en autonomie, surtout pour les modeles Nera sans fil. Pour les modeles a fil peripherique (305, 310 Mark II), prevoyez 3 a 5 heures pour un jardin de 1000 m2. Husqvarna propose aussi l'installation par un revendeur agree, generalement facturee entre 200 et 400\u20AC selon la complexite du terrain.",
  },
];

export default function RobotTondeuseHusqvarna() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Robots tondeuses Husqvarna Automower 2026",
            description:
              "Comparatif complet de la gamme Husqvarna Automower 2026",
            numberOfItems: husqvarnaRobots.length,
            itemListElement: husqvarnaRobots.map((robot, index) => ({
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
            { label: "Robot Tondeuse Husqvarna" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl flex items-center justify-between">
          <div className="text-center md:text-left">
            <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
              Robot Tondeuse Husqvarna : Comparatif de Toute la Gamme{" "}
              <span className="text-orange">Automower 2026</span>
            </h1>
            <p className="text-lg text-green-200">
              Decouvrez notre comparatif complet de la gamme Husqvarna Automower
              2026, du modele d&apos;entree de gamme 305 au haut de gamme 430X Nera.
            </p>
          </div>
          <img src="/images/produits/husqvarna-320-nera.jpg" alt="Husqvarna Automower" className="hidden md:block w-48 h-48 object-contain opacity-90" />
        </div>
      </section>

      {/* Presentation de la marque */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-2xl font-bold text-gray-800">
            Husqvarna : le pionnier des robots tondeuses depuis 1689
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Fondee en 1689 en Suede, Husqvarna est l&apos;une des plus anciennes
            entreprises industrielles au monde. A l&apos;origine fabricant de
            mousquets pour l&apos;armee suedoise, la marque s&apos;est diversifiee au fil
            des siecles pour devenir le leader mondial inconteste des outils de
            jardin motorises. Husqvarna a revolutionne le marche en lancant le
            premier robot tondeuse grand public en 1995 avec l&apos;Automower, une
            innovation qui a transforme l&apos;entretien des pelouses pour des
            millions de proprietaires. Aujourd&apos;hui, la gamme Automower s&apos;appuie
            sur la technologie exclusive EPOS (Exact Positioning Operating
            System), un systeme de positionnement GPS de precision centimetrique
            qui permet une tonte sans fil peripherique en lignes paralleles
            parfaites. La fiabilite legendaire de la marque, son reseau de
            revendeurs agrees present partout en France et la qualite de son
            service apres-vente en font le choix numero un des jardiniers
            exigeants. Tous les modeles Automower sont compatibles avec
            l&apos;application Automower Connect pour un pilotage complet a distance.
          </p>
        </div>
      </section>

      {/* Tableau comparatif */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Comparatif des robots tondeuses Husqvarna Automower
          </h2>
          <TableauComparatif robots={husqvarnaRobots} />
        </div>
      </section>

      {/* Fiches detaillees */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Nos avis detailles sur chaque modele Husqvarna
          </h2>
          <div className="space-y-8">
            {husqvarnaRobots.map((robot) => (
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
            Quel Husqvarna Automower pour quelle surface ?
          </h2>
          <div className="space-y-4">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Jardin jusqu&apos;a 1000 m2 : Automower 305 ou 310 Mark II
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Pour les jardins de taille moyenne, le 305 a 499&euro; est le
                choix le plus economique de la gamme Husqvarna. Si vous souhaitez
                une connectivite avancee avec Bluetooth et connexion cellulaire,
                le 310 Mark II a 699&euro; offre des fonctionnalites supplementaires
                comme la gestion optimisee des passages etroits et une protection
                antivol renforcee. Les deux modeles utilisent un fil peripherique
                et couvrent jusqu&apos;a 1000 m2.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Jardin de 1000 a 2200 m2 : Automower 320 Nera
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le 320 Nera a 1299&euro; est le premier modele sans fil de la
                gamme. Grace a la technologie EPOS, il se passe totalement de
                cable peripherique et tond en lignes paralleles pour un resultat
                professionnel. Ideal pour les terrains de taille moyenne a grande,
                il gere des pentes jusqu&apos;a 35% et s&apos;installe en quelques minutes
                seulement via l&apos;application.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Grand jardin au-dela de 2200 m2 : Automower 430X Nera
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Le fleuron de la gamme, le 430X Nera a 2199&euro;, est concu pour
                les tres grands jardins jusqu&apos;a 3200 m2. Il combine la
                technologie EPOS de derniere generation avec une motorisation
                puissante capable de gravir des pentes de 45%. Son design premium
                avec phares LED adaptatifs et interface tactile couleur en fait le
                robot tondeuse le plus avance du marche. Un investissement premium
                pour un resultat sans compromis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions frequentes sur les robots Husqvarna
          </h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* Liens internes */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Decouvrez aussi les autres marques
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
              href="/robot-tondeuse-kress"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Kress Mission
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
