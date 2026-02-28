import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import articles from "@/data/articles.json";
import type { Article } from "@/data/article-types";
import FAQ from "@/components/FAQ";
import Breadcrumb from "@/components/Breadcrumb";

const typedArticles = articles as Article[];

export function generateStaticParams() {
  return typedArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = typedArticles.find((a) => a.slug === slug);

  if (!article) {
    return { title: "Article non trouvé" };
  }

  return {
    title: article.titre,
    description: article.description,
    alternates: {
      canonical: `https://www.robottondeuse.fr/blog/${article.slug}`,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = typedArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const paragraphs = article.contenu.split("\n\n");
  const midIndex = Math.floor(paragraphs.length / 2);

  const autresArticles = typedArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.titre,
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    author: {
      "@type": "Organization",
      name: "RobotTondeuse.fr",
      url: "https://www.robottondeuse.fr",
    },
    publisher: {
      "@type": "Organization",
      name: "RobotTondeuse.fr",
      url: "https://www.robottondeuse.fr",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.robottondeuse.fr/blog/${article.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="mx-auto max-w-4xl px-4 py-10">
        <Breadcrumb
          items={[
            { label: "Accueil", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: article.titre },
          ]}
        />

        {/* Header */}
        <header className="mt-6">
          <h1 className="text-3xl font-extrabold text-gray-800 leading-tight md:text-4xl">
            {article.titre}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-sm font-medium text-green-700">
              <time dateTime={article.date}>
                {new Date(article.date).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
            </span>
            <span className="inline-flex items-center rounded-full bg-orange/10 px-3 py-1 text-sm font-medium text-orange">
              {article.temps_lecture}
            </span>
          </div>
        </header>

        {/* Article Content */}
        <div className="mt-10 space-y-6 text-gray-700 leading-relaxed text-lg">
          {paragraphs.slice(0, midIndex).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          {/* Mid-article CTA */}
          <div className="my-10 rounded-2xl bg-orange/10 border border-orange/20 p-6 text-center md:p-8">
            <p className="text-lg font-bold text-gray-800">
              Vous cherchez le robot tondeuse idéal pour votre jardin ?
            </p>
            <p className="mt-2 text-gray-600">
              Consultez notre comparatif complet pour trouver le modèle parfait.
            </p>
            <Link
              href="/meilleur-robot-tondeuse"
              className="mt-4 inline-block rounded-lg bg-orange px-6 py-3 font-bold text-white transition-colors hover:bg-orange-dark"
            >
              Découvrez notre comparatif complet des meilleurs robots tondeuses 2026
            </Link>
          </div>

          {paragraphs.slice(midIndex).map((paragraph, index) => (
            <p key={midIndex + index}>{paragraph}</p>
          ))}
        </div>

        {/* Internal Links */}
        <section className="mt-12 rounded-2xl bg-gray-light p-6 md:p-8">
          <h2 className="text-xl font-bold text-gray-800">
            Articles et guides connexes
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {article.liens_internes.map((lien) => (
              <Link
                key={lien.href}
                href={lien.href}
                className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-orange hover:text-orange"
              >
                {lien.texte}
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-800">
            Questions fréquentes
          </h2>
          <div className="mt-6">
            <FAQ items={article.faq} />
          </div>
        </section>

        {/* End CTA */}
        <div className="mt-12 rounded-2xl bg-orange/10 border border-orange/20 p-6 text-center md:p-8">
          <p className="text-lg font-bold text-gray-800">
            Prêt à choisir votre robot tondeuse ?
          </p>
          <p className="mt-2 text-gray-600">
            Notre comparatif détaillé vous aide à trouver le meilleur modèle
            selon votre surface, votre budget et vos besoins.
          </p>
          <Link
            href="/meilleur-robot-tondeuse"
            className="mt-4 inline-block rounded-lg bg-orange px-6 py-3 font-bold text-white transition-colors hover:bg-orange-dark"
          >
            Voir le comparatif des meilleurs robots tondeuses 2026
          </Link>
        </div>

        {/* Other Articles */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-800">Autres articles</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {autresArticles.map((autre) => (
              <article
                key={autre.slug}
                className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <Link href={`/blog/${autre.slug}`}>
                  <div className="flex h-32 items-center justify-center bg-gradient-to-br from-green-50 to-green-100">
                    <span
                      className="text-4xl"
                      role="img"
                      aria-label="Article"
                    >
                      📝
                    </span>
                  </div>
                </Link>
                <div className="p-4">
                  <div className="text-xs text-gray-500">
                    <time dateTime={autre.date}>
                      {new Date(autre.date).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </time>
                    <span className="mx-1">|</span>
                    <span>{autre.temps_lecture}</span>
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-gray-800 group-hover:text-orange transition-colors leading-snug">
                    <Link href={`/blog/${autre.slug}`}>{autre.titre}</Link>
                  </h3>
                  <Link
                    href={`/blog/${autre.slug}`}
                    className="mt-2 inline-block text-sm font-semibold text-orange hover:text-orange-dark transition-colors"
                  >
                    Lire l&apos;article →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
