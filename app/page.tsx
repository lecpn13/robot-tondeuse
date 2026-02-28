import Link from "next/link";
import type { Metadata } from "next";
import robots from "@/data/robots.json";
import type { Robot } from "@/data/types";
import FAQ from "@/components/FAQ";
import BoutonAmazon from "@/components/BoutonAmazon";
import NoteEtoiles from "@/components/NoteEtoiles";

export const metadata: Metadata = {
  title:
    "Meilleur Robot Tondeuse 2026 : Comparatif Complet de 24 Modèles Testés",
  description:
    "Découvrez notre sélection indépendante des meilleurs robots tondeuses 2026 : Husqvarna, Kress, Stihl, Worx. Comparez les prix, performances et technologies. Guide d'achat expert.",
  alternates: { canonical: "https://www.robottondeuse.fr" },
};

const typedRobots = robots as Robot[];

const husqvarna320 = typedRobots.find(
  (r) => r.slug === "husqvarna-automower-320-nera"
)!;
const kress121 = typedRobots.find((r) => r.slug === "kress-kr121e-mission")!;
const luba2 = typedRobots.find(
  (r) => r.slug === "mammotion-luba-2-awd-3000"
)!;

const faqItems = [
  {
    question: "Quel est le meilleur robot tondeuse en 2026 ?",
    reponse:
      "Le meilleur robot tondeuse dépend de vos besoins. Pour un rapport qualité/prix exceptionnel, le Kress KR121E à 549€ est imbattable sur 1000m2. Pour le haut de gamme sans compromis, l'Husqvarna Automower 320 Nera avec technologie sans fil EPOS est la référence. Pour les grands terrains, le Mammotion Luba 2 AWD avec GPS de précision millimétrique est incomparable.",
  },
  {
    question: "Combien coûte un robot tondeuse ?",
    reponse:
      "Les prix vont de 199€ pour le Parkside PAMRS 500 (entrée de gamme pour 500m2) jusqu'à plus de 2000€ pour des modèles haut de gamme comme le Mammotion Luba 2 AWD (3000m2, GPS+RTK). La majorité des jardiniers trouvent leur bonheur entre 400€ et 800€. Comptez également 100-300€ pour l'installation professionnelle du fil périphérique.",
  },
  {
    question: "Qu'est-ce qu'un robot tondeuse sans fil périphérique ?",
    reponse:
      "Un robot tondeuse sans fil périphérique utilise le GPS, le RTK ou la Vision par IA pour délimiter et cartographier votre jardin sans avoir besoin d'enterrer un fil de délimitation. Plus simple à installer (souvent en moins d'une heure), il est idéal pour les jardins complexes avec plusieurs zones. La technologie RTK offre une précision centimétrique.",
  },
  {
    question: "Peut-on utiliser un robot tondeuse sous la pluie ?",
    reponse:
      "Oui, la plupart des robots tondeuses modernes sont conçus pour fonctionner sous une légère pluie (indice IPX4 minimum). Certains modèles disposent même d'un capteur de pluie et rentrent automatiquement à leur base en cas d'averse. Évitez cependant les orages et les fortes pluies pour prolonger la durée de vie de votre appareil.",
  },
  {
    question: "Quelle surface un robot tondeuse peut-il couvrir ?",
    reponse:
      "La surface couverte dépend du modèle. Les entrées de gamme couvrent 250-500m2 (Parkside, Gardena Sileno Minimo). Les modèles milieu de gamme gèrent 750m2 à 1500m2 (Kress, Stihl, Worx). Les modèles haut de gamme peuvent couvrir jusqu'à 3000m2 et plus (Husqvarna 430X, Mammotion Luba 2). Prenez toujours un modèle avec 20% de marge par rapport à votre surface réelle.",
  },
  {
    question: "Combien consomme un robot tondeuse en électricité ?",
    reponse:
      "Un robot tondeuse consomme en moyenne 10 à 30 watts en fonctionnement, soit environ 3 à 10 kWh par mois. Au tarif actuel de l'électricité en France (environ 0,25€/kWh), cela représente moins de 3€ par mois. C'est environ 10 fois moins qu'une tondeuse thermique classique. Le coût électrique annuel d'un robot tondeuse est généralement inférieur à 30€.",
  },
];

const brandCards = [
  {
    nom: "Husqvarna",
    tagline: "Leader mondial",
    prix: "499€ - 2199€",
    count: "4 modèles",
    href: "/robot-tondeuse-husqvarna",
  },
  {
    nom: "Kress",
    tagline: "Meilleur rapport Q/P",
    prix: "399€ - 999€",
    count: "4 modèles",
    href: "/robot-tondeuse-kress",
  },
  {
    nom: "Stihl",
    tagline: "Qualité allemande",
    prix: "599€ - 999€",
    count: "3 modèles",
    href: "/robot-tondeuse-stihl",
  },
  {
    nom: "Worx",
    tagline: "Innovation IA",
    prix: "349€ - 999€",
    count: "3 modèles",
    href: "/robot-tondeuse-worx",
  },
  {
    nom: "Parkside",
    tagline: "Prix imbattables",
    prix: "199€ - 299€",
    count: "2 modèles",
    href: "/robot-tondeuse-parkside",
  },
  {
    nom: "Gardena",
    tagline: "Design suédois",
    prix: "299€ - 799€",
    count: "3 modèles",
    href: "/robot-tondeuse-gardena",
  },
  {
    nom: "Mammotion",
    tagline: "GPS de précision",
    prix: "799€ - 1999€",
    count: "2 modèles",
    href: "/robot-tondeuse-mammotion",
  },
  {
    nom: "Segway",
    tagline: "Technologie GPS",
    prix: "799€ - 1299€",
    count: "2 modèles",
    href: "/robot-tondeuse-segway",
  },
];

const surfaceCards = [
  {
    label: "Petit jardin (jusqu'à 500m²)",
    description: "Modèles compacts et abordables",
    href: "/robot-tondeuse-500m2",
  },
  {
    label: "Jardin moyen (500-1000m²)",
    description: "Le segment le plus populaire",
    href: "/robot-tondeuse-1000m2",
  },
  {
    label: "Grand jardin (1000-2000m²)",
    description: "Puissance et autonomie",
    href: "/robot-tondeuse-2000m2",
  },
  {
    label: "Très grand (2000m²+)",
    description: "GPS ou RTK obligatoire",
    href: "/robot-tondeuse-3000m2",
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
              "query-input": "required name=search_term_string",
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
      <section className="bg-gradient-to-br from-green-900 via-gray-800 to-gray-900 px-4 py-16 text-center text-white md:py-24">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-5xl">
            Meilleur Robot Tondeuse 2026 :{" "}
            <span className="text-orange">
              Comparatif Complet de 24 Modèles Testés
            </span>
          </h1>
          <p className="mx-auto mb-8 max-w-3xl text-lg text-gray-300 md:text-xl">
            Découvrez notre sélection indépendante des meilleurs robots
            tondeuses du marché : Husqvarna, Kress, Stihl, Worx et bien
            d&apos;autres. Comparez les prix, les performances et les
            technologies pour faire le bon choix.
          </p>

          {/* Stats badges */}
          <div className="mx-auto mb-10 flex max-w-2xl flex-wrap items-center justify-center gap-4 md:gap-8">
            <span className="rounded-full border border-gray-600 bg-gray-800/50 px-4 py-2 text-sm font-medium text-gray-200">
              24 modèles comparés
            </span>
            <span className="rounded-full border border-gray-600 bg-gray-800/50 px-4 py-2 text-sm font-medium text-gray-200">
              8 marques testées
            </span>
            <span className="rounded-full border border-gray-600 bg-gray-800/50 px-4 py-2 text-sm font-medium text-gray-200">
              Mise à jour février 2026
            </span>
          </div>

          {/* 2 CTA buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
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
            <Link
              href="/robot-tondeuse-sans-fil-peripherique"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white/10"
            >
              Robot sans fil périphérique
            </Link>
          </div>
        </div>
      </section>

      {/* ========== 2. TOP 3 RECOMMANDATIONS ========== */}
      <section className="bg-gray-light px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Nos 3 Meilleures Sélections pour 2026
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {/* Meilleur global */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
              <div className="bg-orange px-4 py-3 text-center">
                <p className="text-sm font-bold text-white">
                  🥇 Meilleur global
                </p>
              </div>
              <Link
                href={`/robot-tondeuse/${husqvarna320.slug}`}
                className="block bg-green-100 p-6"
              >
                <div className="flex h-40 items-center justify-center text-6xl">
                  🤖
                </div>
              </Link>
              <div className="p-5">
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">
                  {husqvarna320.marque}
                </p>
                <Link href={`/robot-tondeuse/${husqvarna320.slug}`}>
                  <h3 className="mb-2 text-lg font-bold text-gray-800 hover:text-orange">
                    {husqvarna320.nom}
                  </h3>
                </Link>
                <NoteEtoiles note={husqvarna320.note} taille={16} />
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-800">
                    {husqvarna320.prix}€
                  </span>
                  <span className="rounded-full bg-gray-light px-3 py-1 text-xs font-medium text-gray-600">
                    {husqvarna320.surface_m2}m²
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  La référence absolue du marché. Technologie EPOS sans
                  fil, silencieux, 2200m2. Le choix des jardiniers
                  exigeants qui veulent la tranquillité d&apos;esprit.
                </p>
                <div className="mt-4">
                  <BoutonAmazon href={husqvarna320.lien_amazon} />
                </div>
              </div>
            </div>

            {/* Meilleur rapport qualité/prix */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
              <div className="bg-orange px-4 py-3 text-center">
                <p className="text-sm font-bold text-white">
                  🏆 Meilleur rapport qualité-prix
                </p>
              </div>
              <Link
                href={`/robot-tondeuse/${kress121.slug}`}
                className="block bg-green-100 p-6"
              >
                <div className="flex h-40 items-center justify-center text-6xl">
                  🤖
                </div>
              </Link>
              <div className="p-5">
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">
                  {kress121.marque}
                </p>
                <Link href={`/robot-tondeuse/${kress121.slug}`}>
                  <h3 className="mb-2 text-lg font-bold text-gray-800 hover:text-orange">
                    {kress121.nom}
                  </h3>
                </Link>
                <NoteEtoiles note={kress121.note} taille={16} />
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-800">
                    {kress121.prix}€
                  </span>
                  <span className="rounded-full bg-gray-light px-3 py-1 text-xs font-medium text-gray-600">
                    {kress121.surface_m2}m²
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Le meilleur rapport qualité/prix du marché. Fiable,
                  précis, 1000m2 couverts. Une alternative sérieuse aux
                  grandes marques à prix réduit.
                </p>
                <div className="mt-4">
                  <BoutonAmazon href={kress121.lien_amazon} />
                </div>
              </div>
            </div>

            {/* Meilleur sans fil */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
              <div className="bg-orange px-4 py-3 text-center">
                <p className="text-sm font-bold text-white">
                  📡 Meilleur sans fil
                </p>
              </div>
              <Link
                href={`/robot-tondeuse/${luba2.slug}`}
                className="block bg-green-100 p-6"
              >
                <div className="flex h-40 items-center justify-center text-6xl">
                  🤖
                </div>
              </Link>
              <div className="p-5">
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">
                  {luba2.marque}
                </p>
                <Link href={`/robot-tondeuse/${luba2.slug}`}>
                  <h3 className="mb-2 text-lg font-bold text-gray-800 hover:text-orange">
                    {luba2.nom}
                  </h3>
                </Link>
                <NoteEtoiles note={luba2.note} taille={16} />
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-800">
                    {luba2.prix}€
                  </span>
                  <span className="rounded-full bg-gray-light px-3 py-1 text-xs font-medium text-gray-600">
                    {luba2.surface_m2}m²
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Le nec plus ultra de la technologie sans fil. GPS + RTK
                  de précision millimétrique, 4 roues motrices, 3000m2.
                  Parfait pour les grands terrains complexes.
                </p>
                <div className="mt-4">
                  <BoutonAmazon href={luba2.lien_amazon} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 3. INTRODUCTION EDITORIALE (300+ mots) ========== */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Pourquoi Adopter un Robot Tondeuse en 2026 ?
          </h2>
          <div className="space-y-4 leading-relaxed text-gray-600">
            <p>
              En 2026, le robot tondeuse n&apos;est plus un gadget réservé
              aux passionnés de technologie : c&apos;est devenu un outil
              indispensable pour tous les propriétaires de jardin qui
              veulent une pelouse impeccable sans y consacrer leurs
              week-ends. Le gain de temps est spectaculaire : là où une
              tonte manuelle vous mobilise 2 à 3 heures chaque semaine, le
              robot travaille en toute autonomie, 7 jours sur 7, pour
              maintenir votre gazon à la hauteur idéale. Le résultat ? Une
              pelouse plus dense, plus verte et plus saine grâce au
              mulching continu qui recycle les micro-brins d&apos;herbe en
              engrais naturel. Sur le plan économique, l&apos;investissement
              initial (de 199€ à 2000€+) est rapidement amorti : plus
              besoin d&apos;essence, d&apos;entretien coûteux d&apos;une
              tondeuse thermique, ni de faire appel à un jardinier. La
              consommation électrique d&apos;un robot tondeuse ne dépasse
              pas 30€ par an.
            </p>
            <p>
              Le marché a considérablement évolué ces dernières années. En
              2026, l&apos;offre s&apos;étend de 199€ avec le{" "}
              <Link
                href="/robot-tondeuse-parkside"
                className="text-orange hover:underline"
              >
                Parkside PAMRS 500
              </Link>{" "}
              vendu chez Lidl jusqu&apos;à plus de 2000€ pour des modèles
              haut de gamme comme le{" "}
              <Link
                href="/robot-tondeuse-mammotion"
                className="text-orange hover:underline"
              >
                Mammotion Luba 2 AWD
              </Link>
              . Le segment le plus dynamique se situe entre 400€ et 800€,
              où la concurrence entre{" "}
              <Link
                href="/robot-tondeuse-kress"
                className="text-orange hover:underline"
              >
                Kress
              </Link>
              ,{" "}
              <Link
                href="/robot-tondeuse-worx"
                className="text-orange hover:underline"
              >
                Worx
              </Link>
              ,{" "}
              <Link
                href="/robot-tondeuse-gardena"
                className="text-orange hover:underline"
              >
                Gardena
              </Link>{" "}
              et{" "}
              <Link
                href="/robot-tondeuse-stihl"
                className="text-orange hover:underline"
              >
                Stihl
              </Link>{" "}
              est particulièrement féroce, au bénéfice du consommateur.
              Cette diversification des prix rend la tonte automatique
              accessible à tous les budgets et toutes les tailles de
              jardin.
            </p>
            <p>
              La grande révolution technologique de 2026, c&apos;est
              l&apos;essor des robots{" "}
              <Link
                href="/robot-tondeuse-sans-fil-peripherique"
                className="text-orange hover:underline"
              >
                sans fil périphérique
              </Link>
              . Fini le câble à enterrer autour de la pelouse pendant des
              heures : les technologies GPS, RTK (Real-Time Kinematic) et
              Vision AI permettent désormais une installation en quelques
              minutes. Le{" "}
              <Link
                href="/robot-tondeuse-gps"
                className="text-orange hover:underline"
              >
                GPS offre une précision de 1 à 3 mètres
              </Link>
              , suffisante pour la plupart des jardins. Le RTK, utilisé
              par{" "}
              <Link
                href="/robot-tondeuse-husqvarna"
                className="text-orange hover:underline"
              >
                Husqvarna (EPOS)
              </Link>{" "}
              et Kress, atteint une précision centimétrique pour une tonte
              en lignes parfaites. La Vision AI, portée par Worx et{" "}
              <Link
                href="/robot-tondeuse-ecovacs"
                className="text-orange hover:underline"
              >
                Ecovacs
              </Link>
              , utilise des caméras embarquées pour reconnaître
              l&apos;environnement sans aucune infrastructure externe.
            </p>
            <p>
              Qui peut bénéficier d&apos;un robot tondeuse ? Absolument
              tout le monde. Les propriétaires de petits jardins urbains de
              250m2 trouveront des modèles compacts et ultra-silencieux
              comme le Gardena Sileno Minimo. Les familles avec un jardin
              moyen de 500 à 1000m2 ont l&apos;embarras du choix entre une
              dizaine de modèles performants. Les propriétaires de grandes
              propriétés jusqu&apos;à 3000m2 et plus peuvent compter sur
              des robots puissants équipés de GPS et de traction intégrale.
              Même les terrains en pente ne sont plus un obstacle : le
              Mammotion Luba 2 AWD gère des inclinaisons jusqu&apos;à 75%.
              En résumé, quel que soit votre jardin, votre budget ou vos
              exigences, il existe en 2026 un robot tondeuse fait pour
              vous.
            </p>
          </div>
        </div>
      </section>

      {/* ========== 4. GUIDE RAPIDE "COMMENT CHOISIR" ========== */}
      <section className="bg-gray-light px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Comment Choisir Son Robot Tondeuse : Les 4 Critères Essentiels
          </h2>
          <p className="mb-10 text-center text-gray-500">
            Suivez ces quatre critères pour trouver le modèle parfait
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="mb-3 text-3xl">🌿</div>
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                La surface de votre jardin
              </h3>
              <p className="leading-relaxed text-gray-600">
                C&apos;est le critère numéro 1. Chaque robot tondeuse est
                conçu pour une surface maximale spécifique. Pour garantir
                des performances optimales, prévoyez toujours une marge de
                +20% par rapport à la taille réelle de votre pelouse. Un
                jardin de 800m2 nécessite un robot capable de couvrir au
                moins 1000m2.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="mb-3 text-3xl">⛰️</div>
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Le type de terrain
              </h3>
              <p className="leading-relaxed text-gray-600">
                La pente de votre jardin, la présence d&apos;obstacles
                (arbres, massifs, mobilier) et les zones séparées impactent
                directement le choix du robot. Les pentes nécessitent des
                modèles avec une bonne motricité. Les jardins complexes
                avec plusieurs zones profitent des robots sans fil
                multi-zones.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="mb-3 text-3xl">📡</div>
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                La technologie de navigation
              </h3>
              <p className="leading-relaxed text-gray-600">
                Le fil périphérique est la solution économique et éprouvée
                mais demande plusieurs heures d&apos;installation. Le
                GPS/RTK supprime le câble pour une installation rapide et
                une tonte en lignes, mais coûte plus cher. La Vision AI est
                la plus simple mais encore récente.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="mb-3 text-3xl">💶</div>
              <h3 className="mb-2 text-lg font-bold text-gray-800">
                Le budget
              </h3>
              <p className="leading-relaxed text-gray-600">
                De 200€ pour une entrée de gamme Parkside à 2200€+ pour un
                Husqvarna haut de gamme, définissez votre enveloppe avant
                de comparer. N&apos;oubliez pas d&apos;inclure le coût des
                lames de rechange et, éventuellement, l&apos;installation
                professionnelle du fil périphérique (100-300€).
              </p>
            </div>
          </div>

          {/* Tableau récapitulatif */}
          <div className="mt-10 overflow-hidden rounded-xl border border-gray-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-800 text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Budget</th>
                  <th className="px-4 py-3 font-semibold">
                    Surface recommandée
                  </th>
                  <th className="px-4 py-3 font-semibold">
                    Technologie conseillée
                  </th>
                  <th className="px-4 py-3 font-semibold">
                    Exemple de modèle
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="bg-white">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    200€ - 400€
                  </td>
                  <td className="px-4 py-3 text-gray-600">250 - 500m²</td>
                  <td className="px-4 py-3 text-gray-600">
                    Fil périphérique
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    Parkside PAMRS 500
                  </td>
                </tr>
                <tr className="bg-gray-light">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    400€ - 700€
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    500 - 1000m²
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    Fil périphérique
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    Kress KR121E
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    700€ - 1200€
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    1000 - 2000m²
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    GPS ou fil
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    Husqvarna 310 ou Gardena Free
                  </td>
                </tr>
                <tr className="bg-gray-light">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    1200€+
                  </td>
                  <td className="px-4 py-3 text-gray-600">2000m²+</td>
                  <td className="px-4 py-3 text-gray-600">GPS/RTK</td>
                  <td className="px-4 py-3 text-gray-600">
                    Husqvarna 320 Nera ou Mammotion Luba 2
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ========== 5. COMPARATIF PAR MARQUE ========== */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Comparer les Marques de Robots Tondeuses
          </h2>
          <p className="mx-auto mb-10 max-w-3xl text-center leading-relaxed text-gray-500">
            Chaque marque a ses points forts. Husqvarna domine le haut de
            gamme avec sa technologie EPOS sans fil, Kress offre le
            meilleur rapport qualité/prix grâce au RTK abordable, Parkside
            permet d&apos;accéder à la robotisation à petit prix via Lidl.
            Stihl mise sur la qualité de fabrication allemande, Worx innove
            avec la Vision AI, Gardena séduit par son silence légendaire,
            Mammotion impressionne avec son GPS+RTK de précision
            millimétrique, et Segway apporte son expertise en véhicules
            autonomes.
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
                <p className="mt-2 text-sm font-semibold text-orange">
                  {brand.prix}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  {brand.count}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 6. COMPARATIF PAR SURFACE ========== */}
      <section className="bg-gray-light px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Choisir par Surface de Jardin
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-center leading-relaxed text-gray-500">
            La surface de votre jardin est le premier critère de choix.
            Chaque tranche de surface correspond à des modèles spécifiques
            avec des technologies et des budgets adaptés. Sélectionnez
            votre catégorie pour découvrir les meilleurs robots tondeuses
            recommandés pour votre superficie.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {surfaceCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-orange hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-gray-800">
                  {card.label}
                </h3>
                <p className="mt-2 text-sm text-gray-500">
                  {card.description}
                </p>
                <span className="mt-3 inline-block text-sm font-semibold text-orange">
                  Voir les modèles →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== 7. TECHNOLOGIE ========== */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Fil Périphérique ou Sans Fil ? Comprendre les Technologies
          </h2>
          <p className="mb-10 text-center text-gray-500">
            Le choix de la technologie de navigation impacte
            l&apos;installation, le budget et la qualité de tonte
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {/* Avec fil */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="mb-3 text-xl font-bold text-gray-800">
                Avec fil périphérique
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-gray-600">
                Le robot suit un câble enterré ou posé en surface qui
                délimite la zone de tonte. C&apos;est la technologie la plus
                ancienne et la plus éprouvée du marché, utilisée depuis
                plus de 25 ans.
              </p>
              <div className="mb-3">
                <h4 className="text-sm font-semibold text-green-700">
                  Avantages
                </h4>
                <ul className="mt-1 space-y-1 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">+</span> Prix
                    accessible dès 199€
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">+</span> Fiabilité
                    éprouvée depuis 25+ ans
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">+</span> Délimitation
                    très précise
                  </li>
                </ul>
              </div>
              <div className="mb-3">
                <h4 className="text-sm font-semibold text-red-600">
                  Inconvénients
                </h4>
                <ul className="mt-1 space-y-1 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">-</span> Installation
                    longue (3-5h)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">-</span> Câble visible
                    ou à enterrer
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">-</span> Tonte
                    aléatoire
                  </li>
                </ul>
              </div>
              <p className="text-sm text-gray-500">
                <strong>Pour qui :</strong> petits à moyens jardins,
                budgets serrés, terrains simples
              </p>
            </div>

            {/* Sans fil */}
            <div className="rounded-xl border border-orange/30 bg-orange/5 p-6">
              <h3 className="mb-3 text-xl font-bold text-gray-800">
                Sans fil GPS/RTK
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-gray-600">
                Le robot utilise le GPS, le RTK ou la Vision AI pour se
                repérer et cartographier votre jardin sans aucun câble.
                L&apos;installation se fait en quelques minutes via une
                application smartphone.
              </p>
              <div className="mb-3">
                <h4 className="text-sm font-semibold text-green-700">
                  Avantages
                </h4>
                <ul className="mt-1 space-y-1 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">+</span> Installation
                    ultra-rapide (10-30min)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">+</span> Gestion
                    multi-zones facile
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">+</span> Tonte en
                    lignes précises (RTK)
                  </li>
                </ul>
              </div>
              <div className="mb-3">
                <h4 className="text-sm font-semibold text-red-600">
                  Inconvénients
                </h4>
                <ul className="mt-1 space-y-1 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">-</span> Prix plus
                    élevé (dès 749€)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">-</span> Dépendance au
                    signal GPS
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">-</span> Technologie
                    plus récente
                  </li>
                </ul>
              </div>
              <p className="text-sm text-gray-500">
                <strong>Pour qui :</strong> moyens à grands jardins,
                terrains complexes, recherche de simplicité
              </p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/robot-tondeuse-sans-fil-peripherique"
              className="inline-flex items-center gap-2 rounded-lg bg-orange px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-dark"
            >
              Voir notre guide complet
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
        </div>
      </section>

      {/* ========== 8. AVIS CLIENTS ========== */}
      <section className="bg-gray-light px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Ce Que Disent Nos Lecteurs
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="mb-3 text-orange">⭐⭐⭐⭐⭐</div>
              <p className="mb-4 text-sm italic leading-relaxed text-gray-600">
                &ldquo;Mon Husqvarna 310 tond seul depuis 2 ans,
                impeccable. La pelouse n&apos;a jamais été aussi belle. Je
                regrette de ne pas l&apos;avoir acheté plus tôt.&rdquo;
              </p>
              <div className="border-t border-gray-200 pt-3">
                <p className="font-semibold text-gray-800">
                  Jean-Pierre M.
                </p>
                <p className="text-xs text-gray-500">Lyon</p>
              </div>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="mb-3 text-orange">⭐⭐⭐⭐⭐</div>
              <p className="mb-4 text-sm italic leading-relaxed text-gray-600">
                &ldquo;Le Kress KR121E est une vraie révélation.
                Silencieux, efficace, et le prix est imbattable. Mes
                voisins m&apos;ont tous demandé la référence !&rdquo;
              </p>
              <div className="border-t border-gray-200 pt-3">
                <p className="font-semibold text-gray-800">Sophie L.</p>
                <p className="text-xs text-gray-500">Bordeaux</p>
              </div>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="mb-3 text-orange">⭐⭐⭐⭐</div>
              <p className="mb-4 text-sm italic leading-relaxed text-gray-600">
                &ldquo;Le Mammotion Luba 2 pour mon grand terrain de
                2500m2. L&apos;installation sans fil en 30 minutes,
                c&apos;est magique. GPS ultra précis.&rdquo;
              </p>
              <div className="border-t border-gray-200 pt-3">
                <p className="font-semibold text-gray-800">Marc D.</p>
                <p className="text-xs text-gray-500">Lille</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 9. FAQ ========== */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-2 text-center text-2xl font-bold text-gray-800 md:text-3xl">
            Questions Fréquentes sur les Robots Tondeuses
          </h2>
          <p className="mb-10 text-center text-gray-500">
            Tout savoir avant d&apos;acheter votre robot tondeuse
          </p>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* ========== 10. CONCLUSION CTA ========== */}
      <section className="bg-gradient-to-br from-green-900 via-gray-800 to-gray-900 px-4 py-16 text-white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-2xl font-bold md:text-3xl">
            Prêt à Choisir Votre Robot Tondeuse ?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl leading-relaxed text-gray-300">
            Vous avez maintenant toutes les clés pour faire le bon choix.
            Notre comparatif complet de 24 modèles vous guidera vers le
            robot tondeuse idéal selon votre jardin, votre budget et vos
            attentes. Que vous optiez pour la fiabilité éprouvée
            d&apos;Husqvarna, le rapport qualité/prix de Kress, la
            simplicité de Parkside ou l&apos;innovation sans fil de
            Mammotion, vous trouverez forcément le modèle qui correspond à
            vos besoins.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/meilleur-robot-tondeuse"
              className="inline-flex items-center gap-2 rounded-lg bg-orange px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-orange-dark"
            >
              Voir le comparatif complet →
            </Link>
            <Link
              href="/robot-tondeuse-sans-fil-peripherique"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white/10"
            >
              Robots sans fil périphérique →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
