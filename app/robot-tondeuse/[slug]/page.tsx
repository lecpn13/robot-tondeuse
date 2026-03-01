import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import robots from "@/data/robots.json";
import type { Robot } from "@/data/types";
import NoteEtoiles from "@/components/NoteEtoiles";
import BoutonAmazon from "@/components/BoutonAmazon";
import Breadcrumb from "@/components/Breadcrumb";
import CarteRobot from "@/components/CarteRobot";

const typedRobots = robots as Robot[];

const brandPageMap: Record<string, string> = {
  Husqvarna: "/robot-tondeuse-husqvarna",
  Kress: "/robot-tondeuse-kress",
  Stihl: "/robot-tondeuse-stihl",
  Worx: "/robot-tondeuse-worx",
  Parkside: "/robot-tondeuse-parkside",
};

function getBrandPage(marque: string): string {
  return brandPageMap[marque] || "/meilleur-robot-tondeuse";
}

function getSimilarRobots(robot: Robot): Robot[] {
  const sameBrand = typedRobots.filter(
    (r) => r.marque === robot.marque && r.id !== robot.id
  );
  if (sameBrand.length >= 3) return sameBrand.slice(0, 3);

  const sameSurface = typedRobots.filter(
    (r) =>
      r.id !== robot.id &&
      r.surface_m2 >= robot.surface_m2 * 0.5 &&
      r.surface_m2 <= robot.surface_m2 * 1.5
  );
  const combined = [...sameBrand];
  for (const r of sameSurface) {
    if (!combined.find((c) => c.id === r.id)) {
      combined.push(r);
    }
    if (combined.length >= 3) break;
  }
  return combined.slice(0, 3);
}

export function generateStaticParams() {
  return typedRobots.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const robot = typedRobots.find((r) => r.slug === slug);
  if (!robot) return {};

  return {
    title: `${robot.nom} : Avis Complet, Prix et Meilleure Offre Amazon 2026`,
    description: `Avis complet sur le ${robot.nom}. Note ${robot.note}/5, prix ${robot.prix}\u20AC, surface ${robot.surface_m2}m\u00B2. ${robot.description_courte}`,
    alternates: {
      canonical: `https://www.robottondeuse.fr/robot-tondeuse/${slug}`,
    },
  };
}

export default async function RobotTondeusePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const robot = typedRobots.find((r) => r.slug === slug);

  if (!robot) {
    notFound();
  }

  const similaires = getSimilarRobots(robot);
  const brandPage = getBrandPage(robot.marque);
  const brandLabel =
    robot.marque in brandPageMap
      ? `Robot Tondeuse ${robot.marque}`
      : "Meilleur Robot Tondeuse";

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: robot.nom,
    description: robot.description_courte,
    brand: {
      "@type": "Brand",
      name: robot.marque,
    },
    offers: {
      "@type": "Offer",
      price: robot.prix,
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: robot.lien_amazon,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: robot.note,
      bestRating: 5,
      worstRating: 1,
      ratingCount: 42,
    },
    image: robot.image || "https://www.robottondeuse.fr/images/robot-placeholder.jpg",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-4">
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: brandLabel, href: brandPage },
            { label: robot.nom },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="bg-white px-4 py-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Image placeholder */}
            <div className="flex items-center justify-center rounded-2xl bg-gray-50 p-8 overflow-hidden">
              {robot.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={robot.image}
                  alt={`${robot.nom} - robot tondeuse`}
                  className="max-h-80 w-full object-contain"
                />
              ) : (
                <div className="text-center">
                  <div className="text-9xl">🤖</div>
                  <p className="mt-4 text-sm text-gray-500">{robot.nom}</p>
                </div>
              )}
            </div>

            {/* Info principale */}
            <div className="flex flex-col justify-center">
              <h1 className="mb-4 text-2xl font-extrabold text-gray-800 md:text-3xl">
                {robot.nom} : Notre Avis Complet et Meilleur Prix
              </h1>

              <div className="mb-4 flex flex-wrap items-center gap-3">
                <NoteEtoiles note={robot.note} taille={24} />
                <span className="rounded-full bg-gray-light px-3 py-1 text-sm font-medium text-gray-600">
                  {robot.surface_m2} m&sup2;
                </span>
                <span className="rounded-full bg-gray-light px-3 py-1 text-sm font-medium text-gray-600">
                  {robot.technologie}
                </span>
                {robot.sans_fil && (
                  <span className="rounded-full bg-orange/10 px-3 py-1 text-sm font-medium text-orange">
                    Sans fil
                  </span>
                )}
                {robot.badge && (
                  <span className="rounded-full bg-orange px-3 py-1 text-sm font-semibold text-white">
                    {robot.badge}
                  </span>
                )}
              </div>

              <div className="mb-6">
                <span className="text-4xl font-extrabold text-gray-800">
                  {robot.prix}&euro;
                </span>
              </div>

              <BoutonAmazon
                href={robot.lien_amazon}
                texte={`Voir le ${robot.nom} sur Amazon`}
                grand
              />
            </div>
          </div>
        </div>
      </section>

      {/* Fiche technique */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Fiche technique du {robot.nom}
          </h2>
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-3 font-semibold text-gray-700 bg-gray-light/50 w-1/3">
                    Surface
                  </td>
                  <td className="px-6 py-3 text-gray-600">
                    {robot.surface_m2} m&sup2;
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-semibold text-gray-700 bg-gray-light/50">
                    Prix
                  </td>
                  <td className="px-6 py-3 text-gray-600">{robot.prix}&euro;</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-semibold text-gray-700 bg-gray-light/50">
                    Technologie
                  </td>
                  <td className="px-6 py-3 text-gray-600">{robot.technologie}</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-semibold text-gray-700 bg-gray-light/50">
                    Poids
                  </td>
                  <td className="px-6 py-3 text-gray-600">{robot.poids_kg} kg</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-semibold text-gray-700 bg-gray-light/50">
                    Largeur de coupe
                  </td>
                  <td className="px-6 py-3 text-gray-600">
                    {robot.largeur_coupe_cm} cm
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-semibold text-gray-700 bg-gray-light/50">
                    Niveau sonore
                  </td>
                  <td className="px-6 py-3 text-gray-600">
                    {robot.niveau_bruit_db} dB
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-semibold text-gray-700 bg-gray-light/50">
                    Pente max
                  </td>
                  <td className="px-6 py-3 text-gray-600">{robot.pente_max}%</td>
                </tr>
                <tr>
                  <td className="px-6 py-3 font-semibold text-gray-700 bg-gray-light/50">
                    Sans fil
                  </td>
                  <td className="px-6 py-3 text-gray-600">
                    {robot.sans_fil ? "Oui" : "Non"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Avis complet */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Notre avis sur le {robot.nom}
          </h2>
          <p className="text-gray-600 leading-relaxed">{robot.description_longue}</p>
        </div>
      </section>

      {/* Avantages / Inconvénients */}
      <section className="bg-gray-light px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-green-200 bg-white p-6">
              <h3 className="mb-4 text-lg font-bold text-green-700">
                Avantages
              </h3>
              <ul className="space-y-2">
                {robot.avantages.map((a) => (
                  <li
                    key={a}
                    className="flex items-start gap-2 text-sm text-gray-600"
                  >
                    <span className="mt-0.5 font-bold text-green-500">+</span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-red-200 bg-white p-6">
              <h3 className="mb-4 text-lg font-bold text-red-600">
                Inconv&eacute;nients
              </h3>
              <ul className="space-y-2">
                {robot.inconvenients.map((i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-gray-600"
                  >
                    <span className="mt-0.5 font-bold text-red-400">-</span>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Verdict */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Notre verdict
          </h2>
          <div className="rounded-xl border border-gray-200 bg-gray-light/30 p-6 text-gray-600 leading-relaxed">
            <p>
              Le {robot.nom} est un robot tondeuse {robot.sans_fil ? "sans fil" : "avec fil p\u00E9riph\u00E9rique"}{" "}
              de la marque {robot.marque}, con&ccedil;u pour les jardins jusqu&apos;&agrave; {robot.surface_m2} m&sup2;.
              Avec une note de {robot.note}/5, il se positionne comme un choix{" "}
              {robot.note >= 4.7 ? "excellent" : robot.note >= 4.4 ? "tr\u00E8s solide" : "int\u00E9ressant"}{" "}
              dans sa cat&eacute;gorie. Son prix de {robot.prix}&euro; offre un{" "}
              {robot.prix < 400 ? "excellent rapport qualit\u00E9-prix pour les petits budgets" : robot.prix < 800 ? "bon rapport qualit\u00E9-prix pour les fonctionnalit\u00E9s propos\u00E9es" : "niveau de prestations premium justifiant l\u0027investissement"}.
              La technologie {robot.technologie} assure une navigation{" "}
              {robot.sans_fil ? "pr\u00E9cise et moderne sans c\u00E2ble \u00E0 installer" : "fiable et \u00E9prouv\u00E9e"}.
              Sa largeur de coupe de {robot.largeur_coupe_cm} cm et son niveau sonore de {robot.niveau_bruit_db} dB
              en font un appareil {robot.niveau_bruit_db <= 58 ? "tr\u00E8s silencieux" : "relativement discret"},{" "}
              capable de g&eacute;rer des pentes jusqu&apos;&agrave; {robot.pente_max}%.
              Nous recommandons le {robot.nom} aux propri&eacute;taires de jardins{" "}
              {robot.surface_m2 <= 500 ? "de petite taille" : robot.surface_m2 <= 1000 ? "de taille moyenne" : "de grande taille"}{" "}
              recherchant un robot tondeuse {robot.marque} fiable et performant.
            </p>
          </div>

          <div className="mt-8 text-center">
            <BoutonAmazon
              href={robot.lien_amazon}
              texte={`Acheter le ${robot.nom} sur Amazon`}
              grand
            />
          </div>
        </div>
      </section>

      {/* Produits similaires */}
      {similaires.length > 0 && (
        <section className="bg-gray-light px-4 py-12">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-8 text-2xl font-bold text-gray-800">
              Produits similaires
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similaires.map((r) => (
                <CarteRobot key={r.id} robot={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Liens internes */}
      <section className="bg-white px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Continuez votre recherche
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href={brandPage}
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Tous les robots {robot.marque}
            </Link>
            <Link
              href="/meilleur-robot-tondeuse"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Comparatif meilleurs robots tondeuses
            </Link>
            <Link
              href="/robot-tondeuse-sans-fil-peripherique"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robots sans fil p&eacute;riph&eacute;rique
            </Link>
            <Link
              href="/robot-tondeuse-1000m2"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse 1000 m&sup2;
            </Link>
            <Link
              href="/abri-robot-tondeuse"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Abri robot tondeuse
            </Link>
            <Link
              href="/robot-tondeuse-husqvarna"
              className="rounded-xl border border-gray-200 bg-white p-4 font-medium text-gray-800 transition-colors hover:border-orange hover:text-orange"
            >
              Robot tondeuse Husqvarna
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
