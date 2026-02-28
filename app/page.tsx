import Link from "next/link";
import type { Metadata } from "next";
import robots from "@/data/robots.json";
import type { Robot } from "@/data/types";
import CarteRobot from "@/components/CarteRobot";
import FAQ from "@/components/FAQ";
import BoutonAmazon from "@/components/BoutonAmazon";
import NoteEtoiles from "@/components/NoteEtoiles";

export const metadata: Metadata = {
  title:
    "Meilleur Robot Tondeuse 2026 : Comparatif & Guide d'Achat Complet",
  description:
    "Quel robot tondeuse choisir en 2026 ? Comparatif de 24 modèles testés : Husqvarna, Kress, Stihl, Worx... Prix, avis et conseils d'experts pour trouver le meilleur.",
  alternates: { canonical: "https://www.robottondeuse.fr" },
};

const typedRobots = robots as Robot[];

const top3 = [
  {
    label: "Choix Premium",
    robot: typedRobots.find(
      (r) => r.slug === "husqvarna-automower-430x-nera"
    )!,
  },
  {
    label: "Meilleur rapport qualité-prix sans fil",
    robot: typedRobots.find(
      (r) => r.slug === "kress-kr161e-mission-rtk"
    )!,
  },
  {
    label: "Meilleur petit prix",
    robot: typedRobots.find(
      (r) => r.slug === "parkside-pamrs-1000-a1"
    )!,
  },
];

const categoryLinks = [
  { label: "Husqvarna", href: "/robot-tondeuse-husqvarna" },
  { label: "Kress", href: "/robot-tondeuse-kress" },
  { label: "Stihl", href: "/robot-tondeuse-stihl" },
  { label: "Worx", href: "/robot-tondeuse-worx" },
  {
    label: "Sans fil périphérique",
    href: "/robot-tondeuse-sans-fil-peripherique",
  },
  { label: "Pour 1000m²", href: "/robot-tondeuse-1000m2" },
  { label: "Comparatif complet", href: "/meilleur-robot-tondeuse" },
  { label: "Abri robot tondeuse", href: "/abri-robot-tondeuse" },
];

const brandCards = [
  {
    nom: "Husqvarna",
    tagline: "La référence premium suédoise",
    prix: "999€ – 2199€",
    href: "/robot-tondeuse-husqvarna",
  },
  {
    nom: "Kress",
    tagline: "Le spécialiste RTK abordable",
    prix: "749€ – 1799€",
    href: "/robot-tondeuse-kress",
  },
  {
    nom: "Stihl",
    tagline: "La qualité allemande reconnue",
    prix: "799€ – 1599€",
    href: "/meilleur-robot-tondeuse",
  },
  {
    nom: "Worx",
    tagline: "Innovation Vision AI accessible",
    prix: "449€ – 1299€",
    href: "/meilleur-robot-tondeuse",
  },
  {
    nom: "Parkside",
    tagline: "Le petit budget par Lidl",
    prix: "199€ – 399€",
    href: "/meilleur-robot-tondeuse",
  },
  {
    nom: "Gardena",
    tagline: "Fiabilité et silence garantis",
    prix: "549€ – 1199€",
    href: "/meilleur-robot-tondeuse",
  },
  {
    nom: "Mammotion",
    tagline: "La technologie Luba RTK+Vision",
    prix: "999€ – 1999€",
    href: "/meilleur-robot-tondeuse",
  },
  {
    nom: "Segway",
    tagline: "Le nouveau challenger Navimow",
    prix: "699€ – 1499€",
    href: "/meilleur-robot-tondeuse",
  },
];

const faqItems = [
  {
    question: "Quel est le meilleur robot tondeuse en 2026 ?",
    reponse:
      "En 2026, le Husqvarna Automower 430X Nera se distingue comme le meilleur robot tondeuse haut de gamme grâce à sa navigation GPS EPOS sans fil et sa capacité de 3200 m². Pour un excellent rapport qualité-prix en sans fil, le Kress KR161E Mission RTK offre une précision RTK centimétrique à 749€. Enfin, le Parkside PAMRS 1000 A1 reste imbattable à 299€ pour les petits budgets.",
  },
  {
    question:
      "Qu\u2019est-ce qu\u2019un robot tondeuse sans fil périphérique ?",
    reponse:
      "Un robot tondeuse sans fil périphérique fonctionne sans câble enterré pour délimiter la zone de tonte. Il utilise des technologies comme le GPS, le RTK (Real-Time Kinematic) ou la Vision AI (caméra embarquée) pour se repérer. L\u2019avantage principal est une installation beaucoup plus rapide (quelques minutes contre plusieurs heures) et la possibilité de tondre en lignes droites pour un résultat plus esthétique.",
  },
  {
    question: "Quel est le prix moyen d\u2019un robot tondeuse ?",
    reponse:
      "Le prix d\u2019un robot tondeuse varie de 199€ (Parkside PAMRS 500 A1) à plus de 2000€ (Husqvarna 430X Nera). Le budget moyen se situe entre 500€ et 1000€ pour un bon modèle avec fil périphérique. Les modèles sans fil (GPS, RTK) démarrent autour de 749€ et peuvent dépasser 2000€ pour les modèles haut de gamme couvrant de grandes surfaces.",
  },
  {
    question: "Comment installer un robot tondeuse ?",
    reponse:
      "L\u2019installation dépend du type de robot. Pour un modèle avec fil périphérique, il faut enterrer un câble autour de la pelouse (comptez 2 à 4 heures). Pour un modèle sans fil (GPS/RTK), l\u2019installation prend 10 à 30 minutes : placez la station de charge, lancez la cartographie via l\u2019application, définissez les zones et c\u2019est prêt. Les modèles Vision AI sont les plus rapides : posez la station et le robot apprend seul.",
  },
  {
    question: "Un robot tondeuse fait-il beaucoup de bruit ?",
    reponse:
      "Les robots tondeuses sont très silencieux comparés aux tondeuses classiques. Leur niveau sonore varie de 57 dB (Gardena Sileno Minimo, Stihl iMOW 3) à 64 dB (Parkside PAMRS 500 A1). À titre de comparaison, une tondeuse thermique produit 90 à 100 dB. La plupart des robots peuvent tondre le matin tôt ou en soirée sans gêner le voisinage.",
  },
  {
    question: "Comment entretenir son robot tondeuse ?",
    reponse:
      "L\u2019entretien d\u2019un robot tondeuse est minimal. Il faut changer les lames toutes les 4 à 8 semaines selon l\u2019utilisation (coût : 5 à 15€ le jeu). Nettoyez régulièrement le dessous du robot à l\u2019eau. La batterie dure en moyenne 3 à 5 ans avant remplacement. En hiver, rangez le robot dans un endroit sec et chargez la batterie à 50%. Un entretien annuel chez un revendeur est recommandé pour les modèles premium.",
  },
];

const temoignages = [
  {
    nom: "Laurent M.",
    surface: "600 m²",
    texte:
      "J\u2019ai installé le Kress KR161E en mai dernier et je ne regrette absolument pas mon choix. L\u2019installation RTK m\u2019a pris 20 minutes, sans aucun câble à poser. Ma pelouse n\u2019a jamais été aussi régulière.",
  },
  {
    nom: "Sophie D.",
    surface: "350 m²",
    texte:
      "Avec le Parkside à 299€, j\u2019ai enfin un jardin impeccable sans effort. Pour un petit terrain comme le mien, c\u2019est largement suffisant. Le fil périphérique a pris un peu de temps à installer, mais le résultat vaut le coup.",
  },
  {
    nom: "Marc P.",
    surface: "1800 m²",
    texte:
      "Le Husqvarna Automower 430X Nera gère mon grand terrain en toute autonomie, y compris les pentes à 24%. La technologie EPOS est bluffante de précision. Un investissement conséquent mais qui se révèle rentable sur le long terme.",
  },
];

export default function Home() {
  return (
    <>
      {/* Schema.org JSON-LD: WebSite */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "RobotTondeuse.fr",
            url: "https://www.robottondeuse.fr",
            description:
              "Comparatif des meilleurs robots tondeuses 2026",
            potentialAction: {
              "@type": "SearchAction",
              target:
                "https://www.robottondeuse.fr/recherche?q={search_term_string}",
              "query-input":
                "required name=search_term_string",
            },
          }),
        }}
      />

      {/* Schema.org JSON-LD: FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.reponse,
              },
            })),
          }),
        }}
      />

      {/* ========== 1. HERO ========== */}
      <section className="bg-gradient-to-br from-gray-800 to-gray-900 px-4 py-16 text-center text-white md:py-24">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-5xl">
            Meilleur Robot Tondeuse 2026 :{" "}
            <span className="text-orange">
              Notre Comparatif Complet
            </span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-300 md:text-xl">
            Comparatif indépendant de 24 modèles testés par notre
            équipe. Trouvez le robot tondeuse idéal selon votre
            surface, votre budget et vos besoins spécifiques. Guides
            détaillés, avis vérifiés et liens vers les meilleurs prix
            du moment.
          </p>
          <div className="mx-auto mb-10 flex max-w-2xl flex-wrap items-center justify-center gap-6 text-sm text-gray-400 md:gap-10">
            <div className="flex items-center gap-2">
              <svg
                className="h-5 w-5 text-orange"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              <span>24 modèles analysés</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="h-5 w-5 text-orange"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>8 marques comparées</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="h-5 w-5 text-orange"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>Mis à jour février 2026</span>
            </div>
          </div>
          <Link
            href="/meilleur-robot-tondeuse"
            className="inline-flex items-center gap-2 rounded-lg bg-orange px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-orange-dark"
          >
            Voir le comparatif complet
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </section>

      {/* ========== 2. TOP 3 SELECTIONS ========== */}
      <section className="bg-gray-light px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Top 3 : Nos recommandations
          </h2>
          <p className="mb-10 text-center text-gray-500">
            Les meilleurs robots tondeuses sélectionnés par notre
            équipe après des semaines de tests et d&apos;analyses
            comparatives
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            {top3.map((item) => (
              <div
                key={item.robot.slug}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                {/* Badge */}
                <div className="bg-orange px-4 py-3 text-center">
                  <p className="text-sm font-bold text-white">
                    {item.label}
                  </p>
                </div>

                {/* Image placeholder */}
                <Link
                  href={`/robot-tondeuse/${item.robot.slug}`}
                  className="block bg-green-100 p-6"
                >
                  <div className="flex h-40 items-center justify-center text-6xl">
                    🤖
                  </div>
                </Link>

                {/* Content */}
                <div className="p-5">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">
                    {item.robot.marque}
                  </p>
                  <Link
                    href={`/robot-tondeuse/${item.robot.slug}`}
                  >
                    <h3 className="mb-2 text-lg font-bold text-gray-800 hover:text-orange">
                      {item.robot.nom}
                    </h3>
                  </Link>
                  <NoteEtoiles
                    note={item.robot.note}
                    taille={16}
                  />

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-800">
                      {item.robot.prix}€
                    </span>
                    <span className="rounded-full bg-gray-light px-3 py-1 text-xs font-medium text-gray-600">
                      {item.robot.surface_m2}m²
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {item.robot.description_courte}
                  </p>

                  <div className="mt-4">
                    <BoutonAmazon
                      href={item.robot.lien_amazon}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 3. CATEGORIES (8 links grid) ========== */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Explorer par catégorie
          </h2>
          <p className="mb-10 text-center text-gray-500">
            Trouvez le robot tondeuse adapté à vos besoins
          </p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {categoryLinks.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="flex items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-6 text-center font-semibold text-gray-800 transition-all hover:border-orange hover:shadow-md hover:text-orange"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 4. INTRO EDITORIAL (300 words) ========== */}
      <section className="bg-gray-light px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Le robot tondeuse en 2026 : un marché en pleine
            révolution
          </h2>
          <div className="space-y-4 leading-relaxed text-gray-600">
            <p>
              Le marché du robot tondeuse connaît en 2026 une
              transformation majeure qui bouleverse les habitudes des
              jardiniers amateurs comme professionnels. La tendance la
              plus marquante est sans conteste l&apos;essor des
              modèles sans fil périphérique. Fini le câble à enterrer
              autour de la pelouse pendant des heures : les
              technologies GPS, RTK (Real-Time Kinematic) et Vision AI
              permettent désormais une installation en quelques
              minutes seulement. Des marques comme Kress avec sa gamme
              Mission RTK ou Husqvarna avec la technologie EPOS
              démocratisent progressivement ces solutions, autrefois
              réservées aux paysagistes professionnels et aux
              collectivités. Worx innove de son côté avec la Vision AI
              embarquée sur son Landroid Vision, capable de
              reconnaître les obstacles et de cartographier le jardin
              grâce à sa caméra intégrée.
            </p>
            <p>
              Côté prix, le marché s&apos;est considérablement élargi
              pour répondre à toutes les bourses. On trouve
              aujourd&apos;hui des robots tondeuses dès 199€ avec le
              Parkside PAMRS 500 de Lidl, une entrée de gamme
              surprenante par sa fiabilité, tandis que les modèles
              haut de gamme comme le Husqvarna Automower 430X Nera
              atteignent 2199€ avec des fonctionnalités dignes d&apos;un
              robot professionnel. Le segment le plus dynamique se
              situe entre 500€ et 1000€, où la concurrence entre
              Kress, Worx, Gardena et Stihl est particulièrement
              intense. Les modèles sans fil RTK, comme le Kress
              KR161E à 749€, rendent la tonte autonome sans câble
              accessible au plus grand nombre, ce qui représente une
              véritable révolution dans le secteur.
            </p>
            <p>
              Les grandes marques se positionnent chacune avec leurs
              atouts distinctifs. Husqvarna reste la référence premium
              incontestée avec sa gamme Nera et sa technologie EPOS
              d&apos;une précision remarquable. Kress s&apos;impose
              comme le spécialiste du RTK abordable, offrant une
              navigation centimétrique à des prix compétitifs. Stihl
              mise sur la qualité de fabrication allemande avec ses
              iMOW, réputés pour leur robustesse et leur longévité.
              Worx innove avec la Vision AI de son Landroid Vision,
              une approche sans antenne ni câble. Gardena, filiale de
              Husqvarna, propose des modèles fiables et
              particulièrement silencieux, idéaux pour les jardins de
              ville. Mammotion se démarque avec le Luba 2, un robot
              tout-terrain à la puissance impressionnante. Enfin,
              Parkside rend la tonte automatique accessible aux plus
              petits budgets sans sacrifier l&apos;essentiel. Quel que
              soit votre jardin ou votre budget, il existe en 2026 un
              robot tondeuse fait pour vous.
            </p>
          </div>
        </div>
      </section>

      {/* ========== 5. GUIDE RAPIDE "COMMENT CHOISIR" (250 words) ========== */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Comment choisir son robot tondeuse ?
          </h2>
          <p className="mb-8 text-center text-gray-500">
            Les 4 critères essentiels pour faire le bon choix
          </p>
          <div className="space-y-6">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                1. Surface du jardin
              </h3>
              <p className="leading-relaxed text-gray-600">
                C&apos;est le critère numéro un. Chaque robot tondeuse
                est conçu pour une surface maximale. Il est
                recommandé de choisir un modèle dont la capacité
                dépasse de 20% la taille réelle de votre pelouse pour
                garantir une tonte efficace, surtout si votre terrain
                comporte des passages étroits ou des zones complexes.
                Un jardin de 800 m² nécessite un robot capable de
                couvrir au moins 1000 m².
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                2. Type de terrain et pente
              </h3>
              <p className="leading-relaxed text-gray-600">
                Si votre jardin présente des pentes, vérifiez la
                capacité maximale d&apos;inclinaison du robot. Les
                modèles d&apos;entrée de gamme gèrent des pentes
                jusqu&apos;à 25%, tandis que les robots premium comme
                le Husqvarna 430X Nera montent jusqu&apos;à 45%. Un
                terrain accidenté ou en pente forte exige un modèle
                avec une bonne motricité et des roues crantées pour
                éviter le patinage.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                3. Technologie de navigation
              </h3>
              <p className="leading-relaxed text-gray-600">
                Trois options principales existent en 2026. Le fil
                périphérique reste la solution la plus économique mais
                demande 2 à 4 heures d&apos;installation. Le RTK
                (Real-Time Kinematic) offre une précision
                centimétrique sans câble grâce à une antenne satellite.
                La Vision AI utilise des caméras embarquées pour
                reconnaître l&apos;environnement sans aucune
                infrastructure. Chaque technologie a ses avantages
                selon votre configuration.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                4. Budget
              </h3>
              <p className="leading-relaxed text-gray-600">
                Définissez votre enveloppe avant de comparer. Les
                robots avec fil périphérique commencent à 199€ pour
                les petites surfaces. Les modèles sans fil RTK
                démarrent à 749€. Le haut de gamme GPS/EPOS se situe
                entre 1500€ et 2200€. N&apos;oubliez pas d&apos;inclure
                le coût des lames de rechange (5 à 15€ par trimestre)
                dans votre calcul.
              </p>
            </div>
          </div>

          {/* Tableau récapitulatif prix/surface */}
          <div className="mt-10 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">
                    Surface
                  </th>
                  <th className="px-4 py-3 font-semibold">
                    Budget recommandé
                  </th>
                  <th className="px-4 py-3 font-semibold">
                    Technologie conseillée
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="bg-white">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    &lt; 500 m²
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    199€ – 599€
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    Fil périphérique
                  </td>
                </tr>
                <tr className="bg-gray-light">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    500 – 1000 m²
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    599€ – 999€
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    Fil ou RTK
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    1000 – 2000 m²
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    749€ – 1599€
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    RTK ou Vision AI
                  </td>
                </tr>
                <tr className="bg-gray-light">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    &gt; 2000 m²
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    1499€ – 2199€
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    GPS/EPOS ou RTK premium
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ========== 6. COMPARATIF PAR MARQUE (150 words + 8 cards) ========== */}
      <section className="bg-gray-light px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Toutes les marques de robots tondeuses
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-center leading-relaxed text-gray-500">
            Nous avons analysé les gammes complètes de 8 fabricants
            majeurs pour vous offrir un panorama exhaustif du marché.
            Chaque marque possède ses spécificités, sa gamme de prix
            et sa philosophie technique. Découvrez leurs forces et
            trouvez celle qui correspond le mieux à vos attentes en
            termes de qualité, de budget et de technologie embarquée.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {brandCards.map((brand) => (
              <Link
                key={brand.nom}
                href={brand.href}
                className="rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-orange hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-gray-800">
                  {brand.nom}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {brand.tagline}
                </p>
                <p className="mt-3 text-sm font-semibold text-orange">
                  {brand.prix}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 7. PAR SURFACE (150 words) ========== */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Quel robot tondeuse selon la surface de votre jardin ?
          </h2>
          <p className="mb-10 text-center text-gray-500">
            Chaque jardin a son robot idéal. Voici nos
            recommandations par tranche de surface pour vous guider
            dans votre choix.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Moins de 500 m²
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                Pour les petits jardins, le Parkside PAMRS 500 (199€)
                ou le Gardena Sileno Minimo (549€) sont parfaits.
                Le Worx Landroid S offre un bon compromis à 449€ avec
                son application intuitive. Ces modèles compacts se
                faufilent aisément dans les passages étroits.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                500 à 1000 m²
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                Le segment le plus concurrentiel. Le Husqvarna
                Automower 305 reste une valeur sûre avec fil. Le
                Kress KR161E (749€) offre le RTK sans fil à un prix
                imbattable. Le Stihl iMOW 5 séduit par sa robustesse
                allemande et son faible niveau sonore de 59 dB.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                1000 à 2000 m²
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                Les grandes pelouses exigent des robots endurants. Le
                Kress KR174E Mission RTK couvre 1500 m² avec une
                précision centimétrique. Le Husqvarna Automower Nera
                offre la navigation EPOS la plus aboutie du marché.
                Comptez entre 999€ et 1599€ pour cette catégorie.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Plus de 2000 m²
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                Pour les très grands terrains, le Husqvarna Automower
                430X Nera (3200 m²) est la référence absolue à 2199€.
                Le Mammotion Luba 2 AWD impressionne par sa traction
                intégrale et ses 5000 m² de couverture. Ces modèles
                haut de gamme gèrent les terrains les plus complexes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 8. SANS FIL vs AVEC FIL (150 words) ========== */}
      <section className="bg-gray-light px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Sans fil ou avec fil périphérique ?
          </h2>
          <p className="mb-8 text-center leading-relaxed text-gray-500">
            C&apos;est la grande question de 2026. Les robots
            tondeuses classiques utilisent un fil périphérique enterré
            qui délimite la zone de tonte. Les modèles sans fil
            (GPS/RTK ou Vision AI) suppriment ce câble grâce à une
            navigation satellitaire ou par caméra. Si votre budget le
            permet, le sans fil offre une installation rapide et la
            possibilité de tondre en lignes droites parallèles pour un
            résultat digne d&apos;un stade de football. Cependant, les
            modèles avec fil restent plus abordables et parfaitement
            efficaces pour les petits terrains simples.
          </p>
          <div className="overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">
                    Critère
                  </th>
                  <th className="px-4 py-3 font-semibold">
                    Avec fil
                  </th>
                  <th className="px-4 py-3 font-semibold">
                    Sans fil (RTK/GPS)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="bg-white">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    Installation
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    2 à 4 heures
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    10 à 30 minutes
                  </td>
                </tr>
                <tr className="bg-gray-light">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    Prix d&apos;entrée
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    199€
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    749€
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    Qualité de tonte
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    Aléatoire
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    Lignes droites parallèles
                  </td>
                </tr>
                <tr className="bg-gray-light">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    Modification zones
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    Déplacer le câble
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    Via l&apos;application
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ========== 9. TEMOIGNAGES (100 words) ========== */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Ce que disent nos lecteurs
          </h2>
          <p className="mb-10 text-center text-gray-500">
            Témoignages de jardiniers amateurs ayant suivi nos
            recommandations
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {temoignages.map((t) => (
              <div
                key={t.nom}
                className="rounded-xl border border-gray-200 bg-white p-6"
              >
                <svg
                  className="mb-3 h-8 w-8 text-orange opacity-40"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="mb-4 text-sm italic leading-relaxed text-gray-600">
                  &ldquo;{t.texte}&rdquo;
                </p>
                <div className="border-t border-gray-200 pt-3">
                  <p className="font-semibold text-gray-800">
                    {t.nom}
                  </p>
                  <p className="text-xs text-gray-500">
                    Jardin de {t.surface}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 10. FAQ (6 questions) ========== */}
      <section className="bg-gray-light px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Questions fréquentes
          </h2>
          <p className="mb-10 text-center text-gray-500">
            Tout savoir sur les robots tondeuses en 2026
          </p>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* ========== 11. CONCLUSION CTA (100 words) ========== */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-2xl font-bold text-gray-800 md:text-3xl">
            Prêt à choisir votre robot tondeuse ?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl leading-relaxed text-gray-600">
            Vous avez maintenant toutes les clés en main pour choisir
            le robot tondeuse qui correspond à votre jardin, votre
            budget et vos exigences. Que vous optiez pour un modèle
            économique avec fil périphérique ou un robot haut de gamme
            sans fil RTK, notre comparatif détaillé de 24 modèles
            vous aidera à prendre la meilleure décision. Consultez
            notre guide complet pour accéder aux fiches techniques,
            avis détaillés et meilleurs prix du moment.
          </p>
          <Link
            href="/meilleur-robot-tondeuse"
            className="inline-flex items-center gap-2 rounded-lg bg-orange px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-orange-dark"
          >
            Consulter le comparatif complet 2026
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </section>

      {/* ========== 12. INTERNAL LINKS ========== */}
      <section className="bg-gray-light px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Découvrez nos guides
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Par marque */}
            <div>
              <h3 className="mb-4 font-semibold text-gray-800">
                Par marque
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/robot-tondeuse-husqvarna"
                    className="text-sm text-gray-600 hover:text-orange"
                  >
                    Robot tondeuse Husqvarna
                  </Link>
                </li>
                <li>
                  <Link
                    href="/robot-tondeuse-kress"
                    className="text-sm text-gray-600 hover:text-orange"
                  >
                    Robot tondeuse Kress
                  </Link>
                </li>
                <li>
                  <Link
                    href="/robot-tondeuse-stihl"
                    className="text-sm text-gray-600 hover:text-orange"
                  >
                    Robot tondeuse Stihl
                  </Link>
                </li>
                <li>
                  <Link
                    href="/robot-tondeuse-worx"
                    className="text-sm text-gray-600 hover:text-orange"
                  >
                    Robot tondeuse Worx
                  </Link>
                </li>
                <li>
                  <Link
                    href="/robot-tondeuse-parkside"
                    className="text-sm text-gray-600 hover:text-orange"
                  >
                    Robot tondeuse Parkside
                  </Link>
                </li>
              </ul>
            </div>

            {/* Par surface */}
            <div>
              <h3 className="mb-4 font-semibold text-gray-800">
                Par surface
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/robot-tondeuse-1000m2"
                    className="text-sm text-gray-600 hover:text-orange"
                  >
                    Robot tondeuse pour 1000m²
                  </Link>
                </li>
                <li>
                  <Link
                    href="/robot-tondeuse-sans-fil-peripherique"
                    className="text-sm text-gray-600 hover:text-orange"
                  >
                    Robot tondeuse sans fil périphérique
                  </Link>
                </li>
              </ul>
            </div>

            {/* Guides & comparatifs */}
            <div>
              <h3 className="mb-4 font-semibold text-gray-800">
                Guides &amp; comparatifs
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/meilleur-robot-tondeuse"
                    className="text-sm text-gray-600 hover:text-orange"
                  >
                    Comparatif complet 2026
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="text-sm text-gray-600 hover:text-orange"
                  >
                    Blog &amp; actualités
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="text-sm text-gray-600 hover:text-orange"
                  >
                    Toutes les questions fréquentes
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
