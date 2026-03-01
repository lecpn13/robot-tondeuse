import type { Metadata } from "next";
import Link from "next/link";
import articles from "@/data/articles.json";
import type { Article } from "@/data/article-types";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Blog Robot Tondeuse : Conseils, Guides et Actualités 2026",
  description:
    "Tous nos guides et conseils sur les robots tondeuses : comment choisir, installer, entretenir. Comparatifs, tutoriels et actualités 2026.",
  alternates: { canonical: "https://www.robottondeuse.fr/blog" },
};

const typedArticles = articles as Article[];

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Blog Robot Tondeuse",
  description:
    "Tous nos guides et conseils sur les robots tondeuses : comment choisir, installer, entretenir. Comparatifs, tutoriels et actualités 2026.",
  url: "https://www.robottondeuse.fr/blog",
  publisher: {
    "@type": "Organization",
    name: "RobotTondeuse.fr",
    url: "https://www.robottondeuse.fr",
  },
  blogPost: typedArticles.map((article) => ({
    "@type": "BlogPosting",
    headline: article.titre,
    description: article.description,
    datePublished: article.date,
    url: `https://www.robottondeuse.fr/blog/${article.slug}`,
    author: {
      "@type": "Organization",
      name: "RobotTondeuse.fr",
    },
  })),
};

const internalLinks = [
  {
    texte: "Comparatif des meilleurs robots tondeuses 2026",
    href: "/meilleur-robot-tondeuse",
  },
  {
    texte: "Robots tondeuses sans fil périphérique",
    href: "/robot-tondeuse-sans-fil-peripherique",
  },
  {
    texte: "Les meilleurs robots Husqvarna",
    href: "/robot-tondeuse-husqvarna",
  },
  { texte: "Robots tondeuses Kress", href: "/robot-tondeuse-kress" },
  { texte: "Robot tondeuse pour 1000m2", href: "/robot-tondeuse-1000m2" },
];

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      <div className="mx-auto max-w-5xl px-4 py-10">
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "Blog" },
          ]}
        />

      </div>

      <section className="text-white py-12 px-4" style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-extrabold mb-3">Blog Robot Tondeuse</h1>
          <p className="text-green-200">Guides, conseils et tutoriels pour bien choisir et entretenir votre robot tondeuse.</p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-10">
        {/* Articles Grid */}
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {typedArticles.map((article) => (
            <article
              key={article.slug}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <Link href={`/blog/${article.slug}`}>
                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-green-50 to-green-100 overflow-hidden">
                  {article.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={article.image}
                      alt={article.titre}
                      className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-6xl" role="img" aria-label="Article">📝</span>
                  )}
                </div>
              </Link>

              <div className="p-6">
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <time dateTime={article.date}>
                    {new Date(article.date).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <span className="text-gray-300">|</span>
                  <span>{article.temps_lecture}</span>
                </div>

                <h2 className="mt-3 text-xl font-bold text-gray-800 group-hover:text-orange transition-colors">
                  <Link href={`/blog/${article.slug}`}>{article.titre}</Link>
                </h2>

                <p className="mt-2 text-gray-600 leading-relaxed">
                  {article.description.length > 150
                    ? article.description.slice(0, 150) + "..."
                    : article.description}
                </p>

                <Link
                  href={`/blog/${article.slug}`}
                  className="mt-4 inline-block font-semibold text-orange hover:text-orange-dark transition-colors"
                >
                  Lire l&apos;article →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Internal Links Section */}
        <section className="mt-16 rounded-2xl bg-gray-light p-8">
          <h2 className="text-2xl font-bold text-gray-800">
            Nos guides et comparatifs
          </h2>
          <p className="mt-2 text-gray-600">
            Consultez également nos pages dédiées pour approfondir votre recherche
            de robot tondeuse.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {internalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-orange hover:text-orange"
              >
                {link.texte}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
