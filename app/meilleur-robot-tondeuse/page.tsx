import type { Metadata } from "next";
import Link from "next/link";
import robots from "@/data/robots.json";
import type { Robot } from "@/data/types";
import TableauComparatif from "@/components/TableauComparatif";
import FAQ from "@/components/FAQ";
import BoutonAmazon from "@/components/BoutonAmazon";
import NoteEtoiles from "@/components/NoteEtoiles";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "Meilleur Robot Tondeuse 2026 : TOP 10 Comparatif Complet [Avis d'Experts]",
  description:
    "Quel est le meilleur robot tondeuse en 2026 ? Notre top 10 comparatif avec avis d'experts, fiches détaillées et guide d'achat. Husqvarna, Kress, Stihl, Worx.",
  alternates: {
    canonical: "https://www.robottondeuse.fr/meilleur-robot-tondeuse",
  },
};

const typedRobots = robots as Robot[];

const top10 = typedRobots
  .sort((a, b) => b.note - a.note || a.prix - b.prix)
  .slice(0, 10);

const faqItems = [
  {
    question: "Quel est le meilleur robot tondeuse en 2026 ?",
    reponse:
      "Le Husqvarna Automower 430X Nera est notre choix numéro 1 grâce à sa technologie EPOS sans fil, sa couverture de 3200 m² et sa note de 4.8/5. Pour un budget plus réduit, le Kress KR161E Mission RTK à 749€ offre le meilleur rapport qualité-prix en sans fil périphérique.",
  },
  {
    question: "Quelle marque de robot tondeuse choisir ?",
    reponse:
      "Husqvarna est la référence du marché avec la meilleure fiabilité et le meilleur SAV. Gardena (groupe Husqvarna) et Stihl offrent aussi une excellente qualité. Kress se distingue par ses tarifs agressifs en technologie RTK. Worx et Parkside sont idéaux pour les petits budgets.",
  },
  {
    question: "Robot tondeuse avec fil ou sans fil périphérique ?",
    reponse:
      "Le fil périphérique est la technologie la plus éprouvée et la moins chère (dès 199€). Le sans fil périphérique (GPS, RTK, Vision AI) est plus confortable à installer et offre une tonte en lignes plus esthétique, mais coûte plus cher (dès 749€). Pour un nouveau jardin, le sans fil est recommandé.",
  },
  {
    question: "Faut-il ramasser l'herbe avec un robot tondeuse ?",
    reponse:
      "Non, les robots tondeuses pratiquent le mulching : ils coupent l'herbe en très fines particules qui se décomposent rapidement et nourrissent le sol. C'est un engrais naturel qui renforce votre pelouse. Le Mammotion Yuka est le seul à proposer un bac de ramassage optionnel.",
  },
  {
    question: "Peut-on utiliser un robot tondeuse sur un terrain en pente ?",
    reponse:
      "Oui, la plupart des robots tondeuses gèrent des pentes de 25 à 45%. Les modèles haut de gamme comme le Mammotion Luba 2 AWD gèrent jusqu'à 75% de pente grâce à sa traction intégrale quatre roues motrices. Vérifiez toujours la capacité de pente maximale du modèle choisi.",
  },
  {
    question: "Comment protéger son robot tondeuse du vol ?",
    reponse:
      "La plupart des robots tondeuses modernes intègrent un code PIN, une alarme et un suivi GPS. Certains modèles se bloquent automatiquement s'ils sont soulevés. Un abri pour robot tondeuse offre une protection supplémentaire contre le vol et les intempéries.",
  },
  {
    question: "Quelle surface maximum pour un robot tondeuse ?",
    reponse:
      "Les modèles grand public les plus puissants couvrent jusqu'à 3200 m² (Husqvarna 430X Nera) voire 3000 m² pour le Mammotion Luba 2 AWD. Pour les très grands terrains, il est possible d'utiliser plusieurs robots en parallèle avec des zones dédiées.",
  },
  {
    question: "Combien de temps dure l'installation d'un robot tondeuse ?",
    reponse:
      "Pour un modèle avec fil périphérique, comptez 3 à 5 heures pour un jardin de 500 m². Les modèles sans fil (GPS, RTK) s'installent en 30 minutes à 2 heures selon la technologie. Les modèles Vision AI comme le Worx Landroid Vision s'installent en moins de 10 minutes.",
  },
];

export default function MeilleurRobotTondeuse() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Meilleur robot tondeuse 2026",
            description:
              "Comparatif des meilleurs robots tondeuses 2026 - Top 10",
            numberOfItems: top10.length,
            itemListElement: top10.map((robot, index) => ({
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
            { label: "Meilleur Robot Tondeuse 2026" },
          ]}
        />
      </div>

      <section className="px-4 py-12 text-white md:py-16" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-4xl">
            Meilleur Robot Tondeuse 2026 : Notre Sélection et{" "}
            <span className="text-orange">Comparatif</span>
          </h1>
          <p className="text-lg text-green-200">
            Nous avons analysé et comparé 24 modèles de 8 marques différentes
            pour vous aider à trouver le robot tondeuse parfait pour votre
            jardin.
          </p>
        </div>
      </section>

      {/* Intro text */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Comment choisir le meilleur robot tondeuse en 2026 ?
          </h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Le marché des robots tondeuses a considérablement évolué ces
              dernières années. En 2026, le choix est plus vaste que jamais avec
              des modèles allant de 199€ à plus de 2000€, couvrant des surfaces
              de 250 m² à 3200 m². La grande révolution de ces derniers mois est
              l&apos;essor des technologies sans fil périphérique : GPS, RTK et
              Vision AI remplacent progressivement le câble enterré
              traditionnel.
            </p>
            <p>
              Pour établir notre classement, nous avons évalué chaque robot
              selon cinq critères principaux : la qualité de tonte, la
              facilité d&apos;installation et d&apos;utilisation, le rapport
              qualité-prix, la fiabilité de la marque et du SAV, et enfin les
              technologies embarquées. Nous avons également pris en compte les
              retours d&apos;utilisateurs et les tests indépendants pour vous
              offrir un comparatif aussi objectif que possible.
            </p>
            <p>
              Que vous cherchiez un robot tondeuse pour un petit jardin de ville
              ou un grand terrain de plusieurs milliers de mètres carrés, que
              votre budget soit serré ou illimité, notre sélection couvre tous
              les besoins. Consultez notre{" "}
              <Link
                href="/robot-tondeuse-sans-fil-peripherique"
                className="text-orange hover:underline"
              >
                guide des robots sans fil périphérique
              </Link>{" "}
              si vous recherchez spécifiquement cette technologie, ou explorez
              nos comparatifs par marque :{" "}
              <Link
                href="/robot-tondeuse-husqvarna"
                className="text-orange hover:underline"
              >
                Husqvarna
              </Link>
              ,{" "}
              <Link
                href="/robot-tondeuse-kress"
                className="text-orange hover:underline"
              >
                Kress
              </Link>
              ,{" "}
              <Link
                href="/robot-tondeuse-stihl"
                className="text-orange hover:underline"
              >
                Stihl
              </Link>
              ,{" "}
              <Link
                href="/robot-tondeuse-worx"
                className="text-orange hover:underline"
              >
                Worx
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Tableau comparatif top 10 */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Top 10 des meilleurs robots tondeuses 2026
          </h2>
          <TableauComparatif robots={top10} />
        </div>
      </section>

      {/* Fiches détaillées top 5 */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Fiches détaillées : notre Top 5
          </h2>
          <div className="space-y-8">
            {top10.slice(0, 5).map((robot, index) => (
              <div
                key={robot.id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white"
              >
                <div className="flex items-center gap-3 bg-gray-800 px-6 py-3 text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange text-sm font-bold">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-bold">
                    <Link
                      href={`/robot-tondeuse/${robot.slug}`}
                      className="hover:text-orange"
                    >
                      {robot.nom}
                    </Link>
                  </h3>
                  {robot.badge && (
                    <span className="rounded-full bg-orange/20 px-3 py-0.5 text-xs font-medium text-orange">
                      {robot.badge}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <div className="mb-4 flex flex-wrap items-center gap-4">
                    <NoteEtoiles note={robot.note} />
                    <span className="text-2xl font-bold text-gray-800">
                      {robot.prix}€
                    </span>
                    <span className="rounded-full bg-gray-light px-3 py-1 text-sm text-gray-600">
                      {robot.surface_m2} m²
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
                        Inconvénients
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

      {/* Guide d'achat */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-bold text-gray-800">
            Guide d&apos;achat : comment choisir son robot tondeuse ?
          </h2>
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                1. La surface de votre jardin
              </h3>
              <p>
                C&apos;est le critère numéro 1. Choisissez toujours un robot
                dont la capacité est légèrement supérieure à votre surface
                réelle. Un jardin de 800 m² nécessite un robot de 1000 m² pour
                une tonte optimale. Les fabricants indiquent la surface maximale
                dans des conditions idéales (terrain plat, sans obstacles).
                Consultez notre guide{" "}
                <Link
                  href="/robot-tondeuse-1000m2"
                  className="text-orange hover:underline"
                >
                  robot tondeuse pour 1000 m²
                </Link>{" "}
                pour des recommandations spécifiques.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                2. Avec ou sans fil périphérique
              </h3>
              <p>
                Le fil périphérique est la technologie traditionnelle : un câble
                enterré délimite la zone de tonte. Les nouvelles technologies
                (GPS, RTK, Vision AI) suppriment ce fil, facilitant
                l&apos;installation et permettant une tonte en lignes parallèles
                plus esthétique. Découvrez tous les détails dans notre{" "}
                <Link
                  href="/robot-tondeuse-sans-fil-peripherique"
                  className="text-orange hover:underline"
                >
                  guide sans fil périphérique
                </Link>
                .
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                3. La capacité de pente
              </h3>
              <p>
                Si votre terrain est en pente, vérifiez la capacité maximale du
                robot. Les modèles standard gèrent 25-35%, les bons modèles
                40-45%, et les meilleurs comme le Mammotion Luba 2 AWD vont
                jusqu&apos;à 75% grâce à ses quatre roues motrices.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                4. Le budget
              </h3>
              <p>
                Les prix vont de 199€ (
                <Link
                  href="/robot-tondeuse-parkside"
                  className="text-orange hover:underline"
                >
                  Parkside
                </Link>
                ) à plus de 2000€ (Husqvarna 430X Nera). Un bon robot tondeuse
                pour un jardin standard (500-1000 m²) coûte entre 400€ et 800€.
                Les modèles sans fil périphérique sont généralement plus chers
                mais offrent plus de confort.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-800">
                5. La technologie de navigation
              </h3>
              <p>
                La navigation influence directement la qualité de tonte.
                Navigation aléatoire (fil), GPS (1-3 m de précision), RTK (2 cm
                de précision) ou Vision AI (caméra embarquée). Chaque
                technologie a ses avantages selon la complexité de votre jardin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-800">
            Questions fréquentes sur les robots tondeuses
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
            <Link
              href="/robot-tondeuse-sans-fil-peripherique"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Sans fil périphérique
            </Link>
            <Link
              href="/robot-tondeuse-1000m2"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse 1000 m²
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
