import type { Metadata } from "next";
import Link from "next/link";
import robots from "@/data/robots.json";
import type { Robot } from "@/data/types";
import TableauComparatif from "@/components/TableauComparatif";
import CarteRobot from "@/components/CarteRobot";
import FAQ from "@/components/FAQ";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Meilleur Robot Tondeuse pour 1000m2 en 2026 : Notre TOP 5",
  description:
    "Quel robot tondeuse choisir pour un jardin de 1000m2 ? Notre sélection des meilleurs modèles 2026 avec comparatif, avis et guide d'achat pour les jardins de 1000m2.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/robot-tondeuse-1000m2",
  },
};

const typedRobots = robots as Robot[];

const robots1000 = typedRobots
  .filter((r) => r.surface_m2 >= 1000)
  .sort((a, b) => b.note - a.note || a.prix - b.prix);

const faqItems = [
  {
    question: "Quel est le meilleur robot tondeuse pour 1000m2 ?",
    reponse:
      "Pour un jardin de 1000 m², nous recommandons le Husqvarna Automower 305 (499€) pour son excellent rapport qualité-prix et sa fiabilité légendaire. Si votre budget le permet, le Stihl iMOW 5 (799€) offre une qualité de fabrication allemande supérieure. Pour un modèle sans fil, le Gardena Sileno Free 1000 (799€) est un excellent choix avec navigation GPS.",
  },
  {
    question: "Faut-il choisir un robot prévu pour exactement 1000m2 ?",
    reponse:
      "Non, il est recommandé de choisir un robot dont la capacité maximale est légèrement supérieure à votre surface réelle. Un jardin de 1000 m² nécessite idéalement un robot prévu pour 1200 à 1500 m². Les fabricants indiquent la surface maximale dans des conditions idéales (terrain plat, sans obstacles), donc prévoyez toujours une marge de sécurité d'environ 20 à 30%.",
  },
  {
    question: "Quel budget prévoir pour un robot tondeuse 1000m2 ?",
    reponse:
      "Pour un jardin de 1000 m², comptez entre 299€ (Parkside PAMRS 1000 A1, entrée de gamme) et 999€ (Stihl iMOW 5 Evo ou Kress KR171E RTK). Le budget moyen se situe autour de 500-800€. Les modèles sans fil périphérique sont généralement plus chers mais offrent un confort d'installation et d'utilisation supérieur.",
  },
  {
    question: "Un robot tondeuse pour 1000m2 peut-il gérer les pentes ?",
    reponse:
      "Oui, la plupart des robots tondeuses pour 1000 m² gèrent des pentes de 20 à 35% selon les modèles. Le Stihl iMOW 5 gère 30%, le Kress KR161E RTK monte à 35%. Si votre terrain est très pentu, orientez-vous vers des modèles à capacité supérieure comme le Mammotion Luba 2 AWD qui gère jusqu'à 75% de pente.",
  },
  {
    question: "Combien de temps met un robot tondeuse pour tondre 1000m2 ?",
    reponse:
      "Un robot tondeuse ne tond pas 1000 m² en une seule session. Il fonctionne par cycles de 60 à 90 minutes suivis de recharges automatiques. En général, il faut 2 à 4 jours de tonte régulière pour couvrir l'ensemble de la surface. Le robot tond un peu chaque jour, ce qui maintient une pelouse toujours impeccable grâce au mulching continu.",
  },
  {
    question: "Robot tondeuse avec fil ou sans fil pour 1000m2 ?",
    reponse:
      "Les deux options sont viables pour 1000 m². Le fil périphérique est moins cher (dès 299€) mais nécessite 3 à 5 heures d'installation. Le sans fil (GPS/RTK) s'installe en moins d'une heure et offre une tonte plus esthétique en lignes, mais coûte plus cher (dès 749€). Consultez notre guide sans fil périphérique pour plus de détails.",
  },
  {
    question: "Comment calculer la surface de mon jardin ?",
    reponse:
      "Utilisez Google Maps en mode satellite pour dessiner le contour de votre pelouse et obtenir une estimation précise. Vous pouvez aussi mesurer la longueur et la largeur pour un terrain rectangulaire (L x l = surface). N'oubliez pas de soustraire les surfaces non engazonnées (terrasse, allées, massifs). Ajoutez 20% de marge au résultat pour le choix du robot.",
  },
];

export default function RobotTondeuse1000m2() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Meilleurs robots tondeuses pour 1000m2",
            description:
              "Sélection des meilleurs robots tondeuses pour les jardins de 1000m2 et plus",
            numberOfItems: robots1000.length,
            itemListElement: robots1000.map((robot, index) => ({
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
            { label: "Robot Tondeuse pour 1000m²" },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
            Robot Tondeuse pour <span className="text-orange">1000m²</span> :
            Quel Modèle Choisir ?
          </h1>
          <p className="text-lg text-green-200">
            Découvrez les robots tondeuses les plus adaptés aux jardins de
            1000 m² et plus. Comparatif, avis et guide d&apos;achat complet.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Bien choisir son robot tondeuse pour 1000 m²
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Un jardin de 1000 m² est une surface courante en France qui
              correspond à un terrain de taille moyenne. Pour cette superficie,
              le choix de robots tondeuses est particulièrement large : du
              Parkside PAMRS 1000 A1 à 299€ au Stihl iMOW 5 Evo à 999€, en
              passant par le{" "}
              <Link
                href="/robot-tondeuse-husqvarna"
                className="text-orange hover:underline"
              >
                Husqvarna Automower 305
              </Link>{" "}
              à 499€. Le critère essentiel est de toujours prévoir une marge :
              pour 1000 m², choisissez un robot capable de couvrir au moins
              1200 m² pour des performances optimales.
            </p>
            <p>
              Vous pouvez opter pour un modèle classique avec fil périphérique
              (moins cher, éprouvé) ou un modèle{" "}
              <Link
                href="/robot-tondeuse-sans-fil-peripherique"
                className="text-orange hover:underline"
              >
                sans fil périphérique
              </Link>{" "}
              (GPS, RTK) pour une installation plus rapide et une tonte en
              lignes esthétiques. Consultez notre{" "}
              <Link
                href="/meilleur-robot-tondeuse"
                className="text-orange hover:underline"
              >
                comparatif complet
              </Link>{" "}
              pour une vue d&apos;ensemble de tous les modèles disponibles.
            </p>
          </div>
        </div>
      </section>

      {/* Tableau comparatif */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Comparatif des robots tondeuses pour 1000 m²
          </h2>
          <TableauComparatif robots={robots1000} />
        </div>
      </section>

      {/* Fiches en grille */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Tous les modèles pour 1000 m² et plus
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {robots1000.map((robot) => (
              <CarteRobot key={robot.id} robot={robot} />
            ))}
          </div>
        </div>
      </section>

      {/* Guide */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Guide d&apos;achat : choisir un robot tondeuse pour 1000 m²
          </h2>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                1. Prévoyez une marge de surface
              </h3>
              <p>
                Ne choisissez jamais un robot tondeuse dont la capacité maximale
                correspond exactement à votre surface. Les fabricants indiquent
                la surface maximale dans des conditions idéales : terrain plat,
                pelouse régulière, sans obstacles. Pour un jardin de 1000 m²,
                privilégiez un robot capable de couvrir 1200 à 1500 m² pour des
                performances optimales en toutes circonstances.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                2. Avec ou sans fil périphérique
              </h3>
              <p>
                Pour 1000 m², vous avez le choix entre les modèles classiques
                avec fil périphérique (dès 299€ avec le{" "}
                <Link
                  href="/robot-tondeuse-parkside"
                  className="text-orange hover:underline"
                >
                  Parkside
                </Link>
                ) et les modèles sans fil GPS ou RTK (dès 749€ avec le{" "}
                <Link
                  href="/robot-tondeuse-kress"
                  className="text-orange hover:underline"
                >
                  Kress KR161E
                </Link>
                ). Le fil périphérique est moins cher mais nécessite 3 à 5
                heures d&apos;installation. Les modèles sans fil s&apos;installent en 30
                minutes et offrent une tonte en lignes plus esthétique.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                3. La gestion des pentes
              </h3>
              <p>
                Si votre terrain de 1000 m² comporte des pentes, vérifiez la
                capacité de pente du robot. Les modèles d&apos;entrée de gamme gèrent
                20-25% de pente, tandis que les modèles premium montent à
                30-45%. Pour des terrains très vallonnés, envisagez un modèle à
                capacité supérieure avec traction renforcée.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                4. La connectivité et l&apos;application
              </h3>
              <p>
                À ce niveau de surface, une application smartphone est quasi
                indispensable pour programmer les horaires de tonte, suivre
                l&apos;activité du robot et recevoir des alertes. Vérifiez la
                compatibilité Bluetooth, Wi-Fi ou 4G selon vos besoins de
                contrôle à distance.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                5. Le niveau sonore
              </h3>
              <p>
                Un robot tondeuse pour 1000 m² fonctionne plusieurs heures par
                jour. Privilégiez un modèle silencieux (moins de 60 dB) si vous
                souhaitez qu&apos;il tonde le soir ou tôt le matin. Les{" "}
                <Link
                  href="/robot-tondeuse-husqvarna"
                  className="text-orange hover:underline"
                >
                  Husqvarna
                </Link>{" "}
                et Gardena sont particulièrement silencieux, entre 57 et 59 dB.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions fréquentes : robot tondeuse 1000 m²
          </h2>
          <FAQ items={faqItems} />
        </div>
      </section>

      {/* Liens internes */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Découvrez aussi
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link href="/meilleur-robot-tondeuse" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Comparatif complet 2026</Link>
            <Link href="/robot-tondeuse-sans-fil-peripherique" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robots sans fil périphérique</Link>
            <Link href="/robot-tondeuse-husqvarna" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Husqvarna</Link>
            <Link href="/robot-tondeuse-stihl" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Stihl</Link>
            <Link href="/robot-tondeuse-kress" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Robot tondeuse Kress</Link>
            <Link href="/abri-robot-tondeuse" className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange">Abri robot tondeuse</Link>
          </div>
        </div>
      </section>
    </>
  );
}
