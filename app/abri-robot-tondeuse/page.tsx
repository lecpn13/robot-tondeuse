import type { Metadata } from "next";
import Link from "next/link";
import BoutonAmazon from "@/components/BoutonAmazon";
import Breadcrumb from "@/components/Breadcrumb";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title:
    "Abri Robot Tondeuse 2026 : Les Meilleurs Mod\u00E8les + Guide Installation",
  description:
    "Comment choisir un abri pour robot tondeuse ? Guide complet : types (bois, m\u00E9tal, r\u00E9sine), dimensions, installation et top 5 des meilleurs abris 2026.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/abri-robot-tondeuse",
  },
};

const abris = [
  {
    nom: "Abri Robot Tondeuse en Bois Trait\u00E9",
    materiau: "Bois trait\u00E9 autoclave",
    prix: 49,
    description:
      "Abri en bois trait\u00E9 autoclave pour prot\u00E9ger votre robot tondeuse. Esth\u00E9tique naturelle qui s\u0027int\u00E8gre parfaitement dans votre jardin. Toit inclin\u00E9 pour l\u0027\u00E9vacuation de l\u0027eau de pluie.",
    lien: "https://www.amazon.fr/s?k=abri-robot-tondeuse-bois",
  },
  {
    nom: "Garage Robot Tondeuse Aluminium",
    materiau: "Aluminium anodis\u00E9",
    prix: 89,
    description:
      "Garage en aluminium robuste et durable. R\u00E9sistant \u00E0 la corrosion et aux UV. Design moderne avec ouverture facile pour la maintenance.",
    lien: "https://www.amazon.fr/s?k=abri-robot-tondeuse-aluminium",
  },
  {
    nom: "Abri Polycarbonate Universel",
    materiau: "Polycarbonate transparent",
    prix: 35,
    description:
      "Abri l\u00E9ger en polycarbonate transparent. Solution \u00E9conomique et universelle compatible avec la majorit\u00E9 des robots tondeuses. Montage rapide en 15 minutes.",
    lien: "https://www.amazon.fr/s?k=abri-robot-tondeuse-polycarbonate",
  },
  {
    nom: "Abri Robot Tondeuse en R\u00E9sine",
    materiau: "R\u00E9sine haute densit\u00E9",
    prix: 45,
    description:
      "Abri en r\u00E9sine haute densit\u00E9 imitation bois. L\u00E9ger, r\u00E9sistant aux intemp\u00E9ries et ne n\u00E9cessite aucun entretien. Bonne alternative au bois naturel.",
    lien: "https://www.amazon.fr/s?k=abri-robot-tondeuse-resine",
  },
  {
    nom: "Garage Premium Inox Robot Tondeuse",
    materiau: "Acier inoxydable bross\u00E9",
    prix: 119,
    description:
      "Garage haut de gamme en acier inoxydable bross\u00E9. Protection maximale contre le vol, les intemp\u00E9ries et les UV. Finition premium avec syst\u00E8me de ventilation int\u00E9gr\u00E9.",
    lien: "https://www.amazon.fr/s?k=abri-robot-tondeuse-inox-premium",
  },
];

const faqItems = [
  {
    question:
      "Un abri pour robot tondeuse est-il indispensable ?",
    reponse:
      "Non, un abri n\u0027est pas indispensable car la plupart des robots tondeuses sont con\u00E7us pour r\u00E9sister aux intemp\u00E9ries (norme IPX5 minimum). Cependant, un abri prolonge significativement la dur\u00E9e de vie de votre robot en le prot\u00E9geant du soleil direct (UV), de la gr\u00EAle, des d\u00E9bris v\u00E9g\u00E9taux et r\u00E9duit le risque de vol. C\u0027est un investissement recommand\u00E9 pour proteger un appareil valant plusieurs centaines d\u0027euros.",
  },
  {
    question: "Quel mat\u00E9riau choisir pour un abri robot tondeuse ?",
    reponse:
      "Le bois trait\u00E9 (30-80\u20AC) offre un aspect naturel et esth\u00E9tique mais n\u00E9cessite un entretien r\u00E9gulier. Le m\u00E9tal ou l\u0027aluminium (50-120\u20AC) est le plus r\u00E9sistant et durable, id\u00E9al pour les r\u00E9gions venteuses. La r\u00E9sine ou le polycarbonate (20-60\u20AC) est la solution la plus \u00E9conomique et la plus l\u00E9g\u00E8re, sans entretien. Le choix d\u00E9pend de votre budget, de votre esth\u00E9tique de jardin et des conditions climatiques locales.",
  },
  {
    question:
      "Quelle taille d\u0027abri pour mon robot tondeuse ?",
    reponse:
      "Mesurez votre robot tondeuse et sa station de charge ensemble, puis ajoutez 10 cm de chaque c\u00F4t\u00E9 pour une circulation d\u0027air suffisante. Les dimensions courantes sont 80x60x45 cm pour les petits robots et 100x80x50 cm pour les grands mod\u00E8les. V\u00E9rifiez \u00E9galement que la hauteur permet l\u0027ouverture du capot pour la maintenance.",
  },
  {
    question: "Comment installer un abri robot tondeuse ?",
    reponse:
      "L\u0027installation est g\u00E9n\u00E9ralement simple : posez l\u0027abri au-dessus de la station de charge sur un sol plat et stable. Fixez-le au sol avec des piquets ou des vis selon le mod\u00E8le. Assurez-vous que l\u0027ouverture est align\u00E9e avec la sortie du robot. La plupart des abris se montent en 15 \u00E0 30 minutes avec des outils basiques (tournevis, visseuse).",
  },
  {
    question: "Combien co\u00FBte un abri pour robot tondeuse ?",
    reponse:
      "Les prix varient de 20\u20AC pour un abri basique en polycarbonate \u00E0 plus de 120\u20AC pour un garage premium en inox. En moyenne, un bon abri en bois trait\u00E9 co\u00FBte entre 40\u20AC et 60\u20AC. C\u0027est un investissement minime compar\u00E9 au prix de votre robot tondeuse (199\u20AC \u00E0 2200\u20AC) et qui peut prolonger sa dur\u00E9e de vie de plusieurs ann\u00E9es.",
  },
  {
    question:
      "Peut-on fabriquer soi-m\u00EAme un abri pour robot tondeuse ?",
    reponse:
      "Oui, c\u0027est tout \u00E0 fait possible et \u00E9conomique. Avec quelques planches de bois trait\u00E9, des vis inox et un toit en pente, vous pouvez r\u00E9aliser un abri fonctionnel pour moins de 20\u20AC de mat\u00E9riaux. De nombreux tutoriels existent en ligne. L\u0027essentiel est de pr\u00E9voir une bonne \u00E9vacuation d\u0027eau, une ventilation suffisante et des dimensions adapt\u00E9es \u00E0 votre robot.",
  },
  {
    question:
      "Un abri robot tondeuse est-il universel ?",
    reponse:
      "La plupart des abris sont con\u00E7us pour \u00EAtre universels et compatibles avec les principales marques (Husqvarna, Gardena, Worx, Kress, Stihl). Cependant, v\u00E9rifiez toujours les dimensions int\u00E9rieures de l\u0027abri par rapport \u00E0 votre robot et sa station de charge. Certains fabricants comme Husqvarna proposent \u00E9galement des abris sp\u00E9cifiques \u00E0 leurs mod\u00E8les.",
  },
  {
    question: "Comment entretenir un abri robot tondeuse ?",
    reponse:
      "L\u0027entretien d\u00E9pend du mat\u00E9riau. Un abri en bois n\u00E9cessite une couche de lasure ou de vernis tous les 2-3 ans. Un abri en m\u00E9tal ou r\u00E9sine se nettoie simplement au jet d\u0027eau une \u00E0 deux fois par an. Dans tous les cas, v\u00E9rifiez r\u00E9guli\u00E8rement que les fixations au sol sont stables, que le toit \u00E9vacue bien l\u0027eau et que l\u0027int\u00E9rieur est propre et sec.",
  },
];

export default function AbriRobotTondeuse() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline:
              "Abri pour Robot Tondeuse : Comment Choisir et Bien Installer",
            description:
              "Guide complet pour choisir et installer un abri pour robot tondeuse. Types, dimensions, installation et top 5 des meilleurs abris 2026.",
            datePublished: "2026-01-15",
            dateModified: "2026-02-28",
            author: {
              "@type": "Organization",
              name: "RobotTondeuse.fr",
            },
          }),
        }}
      />

      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-4">
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "Abri Robot Tondeuse" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
            Abri pour Robot Tondeuse : Comment{" "}
            <span className="text-orange">Choisir</span> et Bien Installer
          </h1>
          <p className="text-lg text-green-200">
            Guide complet 2026 : types d&apos;abris, dimensions, installation pas &agrave;
            pas et s&eacute;lection des 5 meilleurs mod&egrave;les.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Votre robot tondeuse travaille dur toute l&apos;ann&eacute;e pour maintenir
              votre pelouse impeccable. Mais m&ecirc;me si la plupart des mod&egrave;les sont
              con&ccedil;us pour r&eacute;sister aux intemp&eacute;ries, une exposition prolonge&eacute;e au
              soleil, &agrave; la pluie et au gel peut r&eacute;duire significativement leur
              dur&eacute;e de vie. Un abri pour robot tondeuse est la solution
              id&eacute;ale pour prot&eacute;ger votre investissement.
            </p>
            <p>
              En prot&eacute;geant votre robot des rayons UV qui d&eacute;gradent les
              plastiques, de la pluie battante qui peut infiltrer les joints &agrave; long
              terme, et des variations de temp&eacute;rature extr&ecirc;mes, un abri peut
              prolonger la dur&eacute;e de vie de votre appareil de 2 &agrave; 3 ans. Il offre
              &eacute;galement une protection suppl&eacute;mentaire contre le vol en masquant
              votre robot des regards indiscrets. Pour un investissement de 20 &agrave;
              120&euro;, c&apos;est une assurance peu co&ucirc;teuse pour un appareil valant
              souvent plus de 500&euro;.
            </p>
            <p>
              Dans ce guide, nous passons en revue les diff&eacute;rents types d&apos;abris
              disponibles, les crit&egrave;res de choix essentiels, les &eacute;tapes
              d&apos;installation, et notre s&eacute;lection des 5 meilleurs abris pour robot
              tondeuse en 2026. Que vous poss&eacute;diez un{" "}
              <Link
                href="/robot-tondeuse-husqvarna"
                className="text-orange hover:underline"
              >
                Husqvarna Automower
              </Link>
              , un{" "}
              <Link
                href="/robot-tondeuse-kress"
                className="text-orange hover:underline"
              >
                Kress Mission
              </Link>{" "}
              ou tout autre mod&egrave;le, vous trouverez l&apos;abri adapt&eacute; &agrave; vos besoins.
            </p>
          </div>
        </div>
      </section>

      {/* Les 3 types d'abris */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Les 3 types d&apos;abris pour robot tondeuse
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {/* Bois */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-3xl">
                🪵
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-800">Bois</h3>
              <p className="mb-3 text-sm font-semibold text-orange">30 - 80&euro;</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                L&apos;abri en bois trait&eacute; (pin autoclave, c&egrave;dre) est le choix le plus
                esth&eacute;tique. Il s&apos;int&egrave;gre naturellement dans votre jardin et offre une
                excellente isolation thermique. Le bois trait&eacute; autoclave r&eacute;siste aux
                insectes et &agrave; l&apos;humidit&eacute;. Pr&eacute;voyez une couche de lasure tous les 2-3
                ans pour maintenir sa protection. Id&eacute;al pour les jardins
                traditionnels et les amateurs de mati&egrave;res naturelles.
              </p>
              <ul className="mt-3 space-y-1 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">+</span> Esth&eacute;tique naturelle
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">+</span> Bonne isolation
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-400">-</span> Entretien r&eacute;gulier
                </li>
              </ul>
            </div>

            {/* Métal / Alu */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-200 text-3xl">
                🔩
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-800">
                M&eacute;tal / Aluminium
              </h3>
              <p className="mb-3 text-sm font-semibold text-orange">50 - 120&euro;</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                L&apos;abri en m&eacute;tal (aluminium anodis&eacute;, acier galvanis&eacute; ou inox) est le
                plus r&eacute;sistant et le plus durable. Insensible aux UV, &agrave; la pluie et
                au vent, il ne n&eacute;cessite quasiment aucun entretien. L&apos;aluminium est
                l&eacute;ger et ne rouille pas, tandis que l&apos;acier inox offre une
                protection maximale y compris contre le vol. Son design moderne
                s&apos;adapte aux jardins contemporains.
              </p>
              <ul className="mt-3 space-y-1 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">+</span> Tr&egrave;s r&eacute;sistant
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">+</span> Sans entretien
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-400">-</span> Prix plus &eacute;lev&eacute;
                </li>
              </ul>
            </div>

            {/* Résine / Polycarbonate */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
                🛡️
              </div>
              <h3 className="mb-2 text-xl font-bold text-gray-800">
                R&eacute;sine / Polycarbonate
              </h3>
              <p className="mb-3 text-sm font-semibold text-orange">20 - 60&euro;</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                L&apos;abri en r&eacute;sine ou polycarbonate est la solution la plus
                &eacute;conomique et la plus l&eacute;g&egrave;re. Facile &agrave; d&eacute;placer et &agrave; nettoyer, il
                offre une protection efficace contre la pluie et le soleil. Le
                polycarbonate transparent laisse passer la lumi&egrave;re tout en bloquant
                les UV. La r&eacute;sine imitation bois combine esth&eacute;tique et praticit&eacute;
                sans aucun entretien.
              </p>
              <ul className="mt-3 space-y-1 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">+</span> &Eacute;conomique
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">+</span> L&eacute;ger, sans entretien
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-400">-</span> Moins robuste
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Dimensions */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Comment choisir les bonnes dimensions
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Le choix des dimensions est crucial pour que votre abri soit
              fonctionnel. Un abri trop petit emp&ecirc;chera votre robot de sortir
              correctement, tandis qu&apos;un abri trop grand sera in&eacute;l&eacute;gant et
              n&apos;offrira pas une protection optimale. Voici la m&eacute;thode simple pour
              d&eacute;terminer les dimensions id&eacute;ales.
            </p>
            <div className="rounded-xl border border-gray-200 bg-gray-light/30 p-6">
              <h3 className="mb-3 text-lg font-semibold text-gray-800">
                M&eacute;thode de calcul en 3 &eacute;tapes
              </h3>
              <ol className="space-y-2 text-sm">
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange text-xs font-bold text-white">
                    1
                  </span>
                  <span>
                    <strong>Mesurez votre robot + station de charge</strong>{" "}
                    ensemble, en position d&apos;accostage. Notez la longueur, la
                    largeur et la hauteur totale.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange text-xs font-bold text-white">
                    2
                  </span>
                  <span>
                    <strong>Ajoutez 10 cm de chaque c&ocirc;t&eacute;</strong> pour la
                    circulation d&apos;air, la ventilation et faciliter le passage du
                    robot.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange text-xs font-bold text-white">
                    3
                  </span>
                  <span>
                    <strong>V&eacute;rifiez la hauteur</strong> : pr&eacute;voyez assez
                    d&apos;espace pour ouvrir le capot du robot (maintenance, nettoyage
                    des lames).
                  </span>
                </li>
              </ol>
            </div>
            <p>
              En pratique, les dimensions les plus courantes sont <strong>80 x 60 x 45 cm</strong>{" "}
              pour les petits robots (Gardena Sileno Minimo, Parkside) et{" "}
              <strong>100 x 80 x 50 cm</strong> pour les mod&egrave;les plus grands (Husqvarna
              Automower 430X, Mammotion Luba). Si vous h&eacute;sitez entre deux tailles,
              prenez toujours la plus grande.
            </p>
          </div>
        </div>
      </section>

      {/* Guide d'installation */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Guide d&apos;installation pas &agrave; pas
          </h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange text-lg font-bold text-white">
                1
              </div>
              <div>
                <h3 className="mb-1 text-lg font-semibold text-gray-800">
                  Pr&eacute;parer le terrain
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Nivelez le sol autour de la station de charge. Si le terrain est
                  meuble, posez une dalle b&eacute;ton ou des pavés autostabilisés pour
                  cr&eacute;er une surface plane et stable. Assurez-vous que l&apos;eau de
                  pluie s&apos;&eacute;vacue correctement et ne stagne pas.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange text-lg font-bold text-white">
                2
              </div>
              <div>
                <h3 className="mb-1 text-lg font-semibold text-gray-800">
                  Positionner la station de charge
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Placez votre station de charge &agrave; l&apos;emplacement souhait&eacute;, en
                  respectant les recommandations du fabricant de votre robot
                  (distance des murs, d&eacute;gagement lat&eacute;ral). V&eacute;rifiez que le c&acirc;ble
                  d&apos;alimentation atteint la prise &eacute;lectrique la plus proche.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange text-lg font-bold text-white">
                3
              </div>
              <div>
                <h3 className="mb-1 text-lg font-semibold text-gray-800">
                  Assembler l&apos;abri
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Suivez les instructions du fabricant pour assembler l&apos;abri.
                  G&eacute;n&eacute;ralement, il suffit de visser quelques panneaux ensemble.
                  Utilisez des vis en inox pour &eacute;viter la rouille. Comptez 15 &agrave; 30
                  minutes pour le montage selon le mod&egrave;le.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange text-lg font-bold text-white">
                4
              </div>
              <div>
                <h3 className="mb-1 text-lg font-semibold text-gray-800">
                  Fixer l&apos;abri au sol
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Ancrez solidement l&apos;abri au sol avec les fixations fournies
                  (piquets, chevilles, vis). V&eacute;rifiez que l&apos;abri ne bouge pas en
                  cas de vent fort. L&apos;ouverture doit &ecirc;tre parfaitement align&eacute;e avec
                  la trajectoire de sortie du robot.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange text-lg font-bold text-white">
                5
              </div>
              <div>
                <h3 className="mb-1 text-lg font-semibold text-gray-800">
                  Tester le fonctionnement
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Lancez votre robot pour v&eacute;rifier qu&apos;il entre et sort de l&apos;abri
                  sans difficult&eacute;. Ajustez la position si n&eacute;cessaire. V&eacute;rifiez
                  &eacute;galement que le signal GPS ou RTK (pour les mod&egrave;les sans fil) ne
                  soit pas perturb&eacute; par le toit de l&apos;abri.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top 5 des meilleurs abris */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Top 5 des meilleurs abris robot tondeuse
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {abris.map((abri, index) => (
              <div
                key={index}
                className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative bg-green-100 p-6">
                  <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-orange text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <div className="flex h-32 items-center justify-center text-5xl">
                    🏠
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="mb-1 text-lg font-bold text-gray-800">
                    {abri.nom}
                  </h3>
                  <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
                    {abri.materiau}
                  </p>
                  <p className="mb-3 text-sm text-gray-600 leading-relaxed">
                    {abri.description}
                  </p>
                  <div className="mt-auto">
                    <p className="mb-3 text-2xl font-bold text-gray-800">
                      ~{abri.prix}&euro;
                    </p>
                    <BoutonAmazon href={abri.lien} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIY */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Construire son abri soi-m&ecirc;me
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Si vous &ecirc;tes bricoleur, fabriquer un abri pour robot tondeuse est un
              projet accessible m&ecirc;me aux d&eacute;butants. Avec quelques planches de bois
              trait&eacute; autoclave (disponibles en grande surface de bricolage pour
              moins de 20&euro;), des vis inox et un toit en pente l&eacute;g&egrave;re (10 &agrave; 15
              degr&eacute;s), vous pouvez r&eacute;aliser un abri fonctionnel en un apr&egrave;s-midi.
            </p>
            <p>
              L&apos;essentiel est de respecter trois r&egrave;gles : pr&eacute;voir une pente de
              toit suffisante pour l&apos;&eacute;vacuation de l&apos;eau, laisser l&apos;ouverture
              avant d&eacute;gag&eacute;e pour le passage du robot, et traiter le bois contre
              l&apos;humidit&eacute; et les insectes. Un fond ouvert (sans plancher) facilite
              l&apos;&eacute;vacuation de l&apos;eau et le passage des c&acirc;bles. Vous pouvez
              &eacute;galement ajouter un feutre bitum&eacute; sur le toit pour une
              &eacute;tanch&eacute;it&eacute; parfaite.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions fr&eacute;quentes sur les abris robot tondeuse
          </h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* Liens internes */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Continuez votre recherche
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/meilleur-robot-tondeuse"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Meilleur robot tondeuse 2026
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
              href="/robot-tondeuse-1000m2"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse 1000 m&sup2;
            </Link>
            <Link
              href="/robot-tondeuse-sans-fil-peripherique"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Sans fil p&eacute;riph&eacute;rique
            </Link>
            <Link
              href="/blog/abri-robot-tondeuse-diy"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              DIY : fabriquer son abri
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
