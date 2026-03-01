import type { Metadata } from "next";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "FAQ Robot Tondeuse : Toutes les Réponses à Vos Questions 2026",
  description:
    "Toutes les réponses sur les robots tondeuses : installation, entretien, prix, choix du modèle, sans fil périphérique et budget.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/faq",
  },
};

const faqChoisir = [
  {
    question: "Quel budget prévoir pour un robot tondeuse ?",
    reponse:
      "Comptez entre 199€ pour un modèle d\u2019entrée de gamme Parkside et plus de 2000€ pour un Husqvarna haut de gamme sans fil. Pour un jardin standard de 500 à 1000 m², un budget de 400€ à 800€ permet d\u2019obtenir un robot fiable et performant avec une bonne qualité de tonte.",
  },
  {
    question: "Quelle surface couvre un robot tondeuse ?",
    reponse:
      "Les robots tondeuses couvrent de 250 m² à 3200 m² selon les modèles. Le Gardena Sileno Minimo gère 250 m², tandis que le Husqvarna 430X Nera atteint 3200 m². Choisissez toujours un modèle dont la capacité dépasse de 20% la surface réelle de votre pelouse pour des performances optimales.",
  },
  {
    question: "Robot tondeuse avec ou sans fil : quel est le mieux ?",
    reponse:
      "Le fil périphérique est éprouvé et moins cher (dès 199€), idéal pour les petits budgets. Le sans fil (GPS, RTK, Vision AI) offre une installation rapide, une tonte en lignes plus esthétique et plus de flexibilité, mais coûte plus cher (dès 749€). Pour un nouveau jardin, le sans fil est recommandé.",
  },
  {
    question: "Quelle est la meilleure marque de robot tondeuse ?",
    reponse:
      "Husqvarna est la référence du marché avec la meilleure fiabilité et un SAV reconnu. Stihl offre une qualité allemande premium. Kress se distingue par ses prix agressifs en technologie RTK. Worx propose des robots modulaires innovants. Gardena, filiale de Husqvarna, offre un excellent rapport qualité-prix sur les petites surfaces.",
  },
  {
    question: "Combien de temps dure la garantie d\u2019un robot tondeuse ?",
    reponse:
      "La garantie standard est de 2 ans conformément à la législation européenne. Husqvarna et Stihl proposent souvent des extensions à 3 ans via l\u2019enregistrement en ligne. Certaines enseignes offrent des garanties complémentaires payantes allant jusqu\u2019à 5 ans. Les batteries sont généralement couvertes 2 ans.",
  },
];

const faqInstallation = [
  {
    question: "Comment installer le fil périphérique d\u2019un robot tondeuse ?",
    reponse:
      "Le fil périphérique se pose en surface avec des piquets ou s\u2019enterre à 3-5 cm de profondeur le long des bordures de votre pelouse. Il délimite la zone de tonte et les obstacles. Le fil doit former une boucle fermée reliée à la station de charge. Un plan précis du tracé est essentiel avant de commencer.",
  },
  {
    question: "Combien de temps faut-il pour installer un robot tondeuse ?",
    reponse:
      "Pour un modèle à fil périphérique, comptez 3 à 5 heures pour un jardin de 500 m², incluant la pose du câble et la configuration. Les modèles sans fil GPS ou RTK s\u2019installent en 30 minutes à 2 heures. Les robots Vision AI comme le Worx Landroid Vision sont opérationnels en moins de 10 minutes.",
  },
  {
    question: "Peut-on installer un robot tondeuse soi-même ?",
    reponse:
      "Oui, l\u2019installation est accessible à tous. Les modèles sans fil sont particulièrement simples : il suffit de poser la station de charge et de lancer la cartographie via l\u2019application. Pour les modèles à fil, prévoyez une demi-journée et suivez attentivement le guide fourni pour tracer le périmètre correctement.",
  },
  {
    question: "Combien coûte une installation professionnelle de robot tondeuse ?",
    reponse:
      "Une installation professionnelle coûte entre 200€ et 600€ selon la surface et la complexité du terrain. Ce tarif inclut la pose du fil périphérique, la configuration du robot et les réglages initiaux. Husqvarna et Stihl proposent ce service via leur réseau de revendeurs agréés. C\u2019est recommandé pour les grands jardins.",
  },
  {
    question: "Quelle prise électrique faut-il pour un robot tondeuse ?",
    reponse:
      "Une simple prise électrique 230V standard suffit pour alimenter la station de charge. Elle doit être protégée par un disjoncteur différentiel 30 mA et idéalement abritée de la pluie. Si aucune prise n\u2019existe près de l\u2019emplacement choisi, faites installer une prise extérieure étanche par un électricien.",
  },
];

const faqUtilisation = [
  {
    question: "Combien de fois par semaine un robot tondeuse tond-il ?",
    reponse:
      "Un robot tondeuse tond généralement tous les jours ou tous les deux jours, coupant quelques millimètres à chaque passage. Cette tonte fréquente favorise un gazon dense et sain grâce au mulching. La fréquence se programme via l\u2019application ou le panneau de commande selon la saison et la pousse de l\u2019herbe.",
  },
  {
    question: "Un robot tondeuse peut-il couper sous la pluie ?",
    reponse:
      "Oui, la plupart des robots tondeuses sont conçus pour fonctionner sous la pluie avec une certification IPX5 minimum. Cependant, la tonte sur herbe mouillée est moins efficace et peut encrasser les lames plus vite. Certains modèles disposent d\u2019un capteur de pluie qui les renvoie à la base automatiquement.",
  },
  {
    question: "Un robot tondeuse fait-il les bordures ?",
    reponse:
      "Les robots tondeuses standard laissent une bande non tondue de 5 à 15 cm le long des bordures. Le Stihl iMOW 5 Evo intègre un coupe-bordure pour tondre jusqu\u2019au bord. Le Worx Landroid dispose d\u2019une coupe latérale qui réduit cette bande. Pour des bordures parfaites, un passage manuel reste souvent nécessaire.",
  },
  {
    question: "Que fait un robot tondeuse face aux obstacles ?",
    reponse:
      "Les robots tondeuses sont équipés de capteurs de collision et/ou ultrasons qui détectent les obstacles. Les modèles basiques ralentissent et changent de direction au contact. Les modèles avancés (Vision AI, ultrasons) détectent et contournent les obstacles avant de les toucher, protégeant les jouets, animaux et mobilier de jardin.",
  },
  {
    question: "Combien consomme un robot tondeuse en électricité ?",
    reponse:
      "Un robot tondeuse consomme en moyenne 20 à 50 kWh par an, soit environ 5 à 12€ d\u2019électricité annuelle. C\u2019est nettement moins qu\u2019une tondeuse thermique en carburant. La consommation dépend de la surface, de la fréquence de tonte et du modèle. Les robots sont donc très économiques à l\u2019usage.",
  },
];

const faqEntretien = [
  {
    question: "Quand faut-il changer les lames d\u2019un robot tondeuse ?",
    reponse:
      "Les lames doivent être changées toutes les 4 à 12 semaines selon l\u2019utilisation et le type de gazon. Des lames émoussées laissent des pointes jaunies sur l\u2019herbe. Le remplacement est simple et rapide : comptez 5 minutes et environ 10 à 20€ pour un jeu de lames. Vérifiez leur état régulièrement.",
  },
  {
    question: "Comment nettoyer son robot tondeuse ?",
    reponse:
      "Nettoyez le dessous du robot toutes les 1 à 2 semaines avec une brosse sèche ou un jet d\u2019eau doux pour retirer les résidus d\u2019herbe. Évitez le nettoyeur haute pression. Nettoyez aussi les roues et les capteurs avec un chiffon humide. Un robot propre fonctionne mieux et dure plus longtemps.",
  },
  {
    question: "Mon robot tondeuse ne rentre pas à sa base, que faire ?",
    reponse:
      "Vérifiez d\u2019abord que la station de charge est alimentée et que le signal du fil guide n\u2019est pas interrompu. Contrôlez l\u2019état des contacts de charge sur le robot et la base. Redémarrez le robot et la station. Si le problème persiste, vérifiez que le fil périphérique n\u2019est pas coupé avec un testeur.",
  },
  {
    question: "Combien de temps dure la batterie d\u2019un robot tondeuse ?",
    reponse:
      "La batterie lithium-ion dure généralement 3 à 5 ans avant de perdre significativement en capacité. Une session de tonte dure 60 à 90 minutes selon le modèle, suivie d\u2019une recharge de 45 à 75 minutes. Le remplacement de batterie coûte entre 100€ et 300€ selon la marque et la capacité.",
  },
  {
    question: "La garantie couvre-t-elle les pièces d\u2019usure du robot tondeuse ?",
    reponse:
      "Non, les pièces d\u2019usure comme les lames, les roues et la batterie ne sont généralement pas couvertes par la garantie constructeur. Seuls les défauts de fabrication sont pris en charge. Certains revendeurs proposent des contrats d\u2019entretien incluant le remplacement périodique des consommables pour un forfait annuel.",
  },
];

const faqTechnologies = [
  {
    question: "Comment fonctionne le GPS sur un robot tondeuse ?",
    reponse:
      "Le robot utilise les signaux de plusieurs satellites GNSS pour se localiser avec une précision de 1 à 3 mètres. Cette position permet de cartographier le jardin, de créer des zones virtuelles et de tondre de manière systématique en lignes. Le GPS remplace le fil périphérique pour délimiter la zone de tonte.",
  },
  {
    question: "RTK, c\u2019est quoi exactement sur un robot tondeuse ?",
    reponse:
      "Le RTK (Real-Time Kinematic) est une technologie de positionnement par satellite offrant une précision centimétrique de 2 cm. Une station de référence fixe corrige en temps réel les erreurs du signal GPS. Le robot connaît ainsi sa position exacte, permettant une tonte en lignes parfaitement parallèles et une couverture à 100%.",
  },
  {
    question: "Un robot tondeuse sans fil a-t-il besoin d\u2019une connexion internet ?",
    reponse:
      "La connexion internet n\u2019est pas indispensable pour la tonte elle-même. Le robot fonctionne de manière autonome une fois configuré. Cependant, le WiFi est nécessaire pour le contrôle à distance via l\u2019application, les mises à jour du firmware et certaines fonctionnalités comme les alertes et le suivi GPS en temps réel.",
  },
  {
    question: "Un robot tondeuse peut-il gérer plusieurs zones séparées ?",
    reponse:
      "Oui, la plupart des robots sans fil gèrent plusieurs zones séparées avec des programmations différentes. Les modèles à fil nécessitent un passage reliant les zones. Les robots GPS et RTK permettent de définir jusqu\u2019à 10 zones indépendantes via l\u2019application, chacune avec sa propre fréquence et hauteur de coupe.",
  },
  {
    question: "Quelle est la précision du GPS sur un robot tondeuse ?",
    reponse:
      "Le GPS standard offre une précision de 1 à 3 mètres, suffisante pour la navigation générale. Le GPS amélioré (EPOS Husqvarna) atteint 10 à 30 cm. Le RTK (Kress, Mammotion) offre 2 cm de précision, le maximum actuel. La Vision AI (Worx, Ecovacs) utilise des caméras pour une précision visuelle complémentaire au GPS.",
  },
];

const faqPrix = [
  {
    question: "Combien coûte un bon robot tondeuse ?",
    reponse:
      "Un bon robot tondeuse avec fil périphérique coûte entre 400€ et 800€ pour 500 à 1000 m². En sans fil périphérique, comptez 749€ à 1500€ pour des modèles GPS ou RTK performants. Les marques premium comme Husqvarna et Stihl se situent dans le haut de la fourchette avec une qualité et un SAV supérieurs.",
  },
  {
    question: "Vaut-il mieux louer ou acheter un robot tondeuse ?",
    reponse:
      "L\u2019achat est plus rentable sur le long terme. Un robot tondeuse dure 8 à 10 ans avec un bon entretien. La location (environ 30 à 50€ par mois) revient plus cher dès la troisième année. L\u2019achat est recommandé si vous êtes propriétaire. La location convient aux locataires ou pour tester avant d\u2019acheter.",
  },
  {
    question: "Y a-t-il une TVA réduite pour les robots tondeuses ?",
    reponse:
      "Non, les robots tondeuses sont soumis au taux de TVA standard de 20% en France. Il n\u2019existe pas de taux réduit pour ce type d\u2019équipement de jardin. Cependant, certains modèles sont éligibles au paiement en plusieurs fois sans frais proposé par les revendeurs et les sites marchands comme Amazon.",
  },
  {
    question: "Quel est le meilleur rapport qualité-prix en robot tondeuse ?",
    reponse:
      "En modèle à fil, le Husqvarna Automower 305 à 499€ offre le meilleur compromis fiabilité-prix pour 1000 m². En sans fil, le Kress KR161E Mission RTK à 749€ est imbattable avec sa précision RTK centimétrique. Pour les petits budgets, le Parkside PAMRS 500 A1 à 199€ est le choix le plus économique du marché.",
  },
  {
    question: "Un robot tondeuse est-il rentable ?",
    reponse:
      "Oui, un robot tondeuse est rentable par rapport à un jardinier professionnel (60 à 100€ par passage). Il s\u2019amortit en 1 à 2 ans. Par rapport à une tondeuse thermique, l\u2019économie porte sur le carburant (5€ vs 100€ par an) et le temps gagné (5 à 10 heures par mois). Le gazon est aussi plus beau grâce au mulching.",
  },
];

export default function FAQPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-4">
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "FAQ" },
          ]}
        />
      </div>

      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
            Questions Fréquentes sur les{" "}
            <span className="text-orange">Robots Tondeuses</span>
          </h1>
          <p className="text-lg text-green-200">
            Retrouvez toutes les réponses à vos questions sur le choix,
            l&apos;installation, l&apos;utilisation et l&apos;entretien des
            robots tondeuses.
          </p>
        </div>
      </section>

      {/* Choisir son robot tondeuse */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Choisir son robot tondeuse
          </h2>
          <FAQ items={faqChoisir} />
        </div>
      </section>

      {/* Installation et mise en route */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Installation et mise en route
          </h2>
          <FAQ items={faqInstallation} />
        </div>
      </section>

      {/* Utilisation quotidienne */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Utilisation quotidienne
          </h2>
          <FAQ items={faqUtilisation} />
        </div>
      </section>

      {/* Entretien et dépannage */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Entretien et dépannage
          </h2>
          <FAQ items={faqEntretien} />
        </div>
      </section>

      {/* Technologies sans fil */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Technologies sans fil
          </h2>
          <FAQ items={faqTechnologies} />
        </div>
      </section>

      {/* Prix et budget */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Prix et budget
          </h2>
          <FAQ items={faqPrix} />
        </div>
      </section>

      {/* Liens internes */}
      <section className="bg-white px-4 py-12">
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
              href="/robot-tondeuse-sans-fil-peripherique"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Sans fil périphérique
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
              href="/robot-tondeuse-stihl"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Stihl
            </Link>
            <Link
              href="/robot-tondeuse-worx"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Worx
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
