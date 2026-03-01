import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import robots from "@/data/robots.json";
import type { Robot } from "@/data/types";
import CarteRobot from "@/components/CarteRobot";

export const metadata: Metadata = {
  title: "Meilleur Robot Tondeuse 2026 — Comparatif Indépendant | RobotTondeuse.fr",
  description:
    "Comparez les meilleurs robots tondeuses 2026 : Husqvarna, Kress, Stihl, Worx. Comparatifs honnêtes, avis détaillés et meilleurs prix Amazon France.",
  alternates: { canonical: "https://www.robottondeuse.fr" },
};

const typedRobots = robots as Robot[];

const top5 = [...typedRobots].sort((a, b) => b.note - a.note).slice(0, 5);

const trustItems = [
  {
    icon: "🔍",
    titre: "Comparatifs indépendants",
    desc: "Aucun partenariat marque. Nos classements sont basés sur des critères objectifs.",
  },
  {
    icon: "💰",
    titre: "Meilleurs prix Amazon",
    desc: "Tous nos liens pointent vers Amazon France pour les meilleures offres.",
  },
  {
    icon: "✅",
    titre: `${typedRobots.length} modèles analysés`,
    desc: "Chaque robot est évalué sur la surface, le bruit, les pentes et la technologie.",
  },
];

const categories = [
  {
    href: "/meilleur-robot-tondeuse",
    emoji: "🏆",
    titre: "Meilleur Robot Tondeuse",
    description: "Notre sélection des 5 meilleurs robots toutes catégories confondues.",
    borderColor: "#FF6B00",
    badge: "bg-orange-100 text-orange-800",
    image: "/images/produits/husqvarna-automower-310-mark-ii.jpg",
    imageAlt: "Husqvarna Automower 310 — meilleur robot tondeuse",
  },
  {
    href: "/robot-tondeuse-sans-fil-peripherique",
    emoji: "📡",
    titre: "Sans Fil Périphérique",
    description: "GPS, RTK et Vision AI : les robots qui se passent du câble à enterrer.",
    borderColor: "#2d6a2d",
    badge: "bg-green-100 text-green-800",
    image: "/images/produits/husqvarna-automower-320-nera.jpg",
    imageAlt: "Husqvarna 320 Nera — robot sans fil GPS",
  },
  {
    href: "/robot-tondeuse-500m2",
    emoji: "🏡",
    titre: "Petit Jardin (≤ 500m²)",
    description: "Modèles compacts et abordables pour les petites surfaces.",
    borderColor: "#0891b2",
    badge: "bg-cyan-100 text-cyan-800",
    image: "/images/produits/parkside-pamrs-500-a1.jpg",
    imageAlt: "Parkside PAMRS 500 — robot pour petit jardin",
  },
  {
    href: "/robot-tondeuse-1000m2",
    emoji: "🌿",
    titre: "Jardin Moyen (1000m²)",
    description: "Le segment le plus populaire, excellent rapport qualité/prix.",
    borderColor: "#7c3aed",
    badge: "bg-purple-100 text-purple-800",
    image: "/images/produits/kress-kr121e-mission.svg",
    imageAlt: "Kress KR121E — robot pour 1000m²",
  },
];

const brandCards = [
  { nom: "Husqvarna",  emoji: "🟢", href: "/robot-tondeuse-husqvarna",  color: "#1a3c1a", count: "4 modèles", prix: "499€"  },
  { nom: "Kress",      emoji: "🟩", href: "/robot-tondeuse-kress",      color: "#16a34a", count: "4 modèles", prix: "399€"  },
  { nom: "Stihl",      emoji: "🟠", href: "/robot-tondeuse-stihl",      color: "#ea580c", count: "3 modèles", prix: "599€"  },
  { nom: "Worx",       emoji: "🔵", href: "/robot-tondeuse-worx",       color: "#2563eb", count: "3 modèles", prix: "349€"  },
  { nom: "Parkside",   emoji: "🔴", href: "/robot-tondeuse-parkside",   color: "#dc2626", count: "2 modèles", prix: "199€"  },
  { nom: "Gardena",    emoji: "🌱", href: "/robot-tondeuse-gardena",    color: "#059669", count: "3 modèles", prix: "299€"  },
  { nom: "Mammotion",  emoji: "🤖", href: "/robot-tondeuse-mammotion",  color: "#0891b2", count: "2 modèles", prix: "799€"  },
  { nom: "Segway",     emoji: "🛴", href: "/robot-tondeuse-segway",     color: "#7c3aed", count: "2 modèles", prix: "799€"  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ color: "#333" }}>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden text-white"
        style={{ background: "linear-gradient(135deg, #1a3c1a 0%, #2d6a2d 100%)" }}
      >
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none -translate-y-1/3 translate-x-1/3" style={{ backgroundColor: "white" }} aria-hidden="true" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 pointer-events-none translate-y-1/3 -translate-x-1/3" style={{ backgroundColor: "white" }} aria-hidden="true" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

            {/* Texte */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-8 border border-white/20">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Mis à jour en 2026 — {typedRobots.length} modèles analysés
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6 text-white">
                Trouvez le Meilleur
                <br />
                <span style={{ color: "#FF9900" }}>Robot Tondeuse 2026</span>
              </h1>

              <p className="text-lg sm:text-xl text-white/75 leading-relaxed max-w-2xl mb-10">
                Comparatifs honnêtes, avis détaillés et meilleurs prix Amazon — pour choisir
                le robot tondeuse idéal sans vous perdre dans la jungle des marques.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-x-10 gap-y-4">
                {[
                  { val: `${typedRobots.length}`, label: "modèles testés" },
                  { val: "8",                      label: "marques analysées" },
                  { val: "100%",                   label: "avis indépendants" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="text-3xl font-extrabold text-white">{s.val}</p>
                    <p className="text-sm text-white/55 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Image hero */}
            <div className="flex-shrink-0 w-full max-w-xs lg:max-w-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/produits/husqvarna-automower-320-nera.jpg"
                alt="Husqvarna Automower 320 Nera — robot tondeuse premium sans fil"
                className="w-full h-auto"
                style={{ filter: "drop-shadow(0 20px 50px rgba(0,0,0,0.5))" }}
              />
            </div>

          </div>
        </div>
      </section>

      {/* ── POURQUOI NOUS FAIRE CONFIANCE ─────────────────────────────── */}
      <section className="bg-white border-b border-gray-100 py-12 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-10">
            <h2 className="text-2xl font-extrabold mb-3" style={{ color: "#1a3c1a" }}>
              Pourquoi nous faire confiance ?
            </h2>
            <div className="mx-auto w-12 h-1 rounded-full" style={{ backgroundColor: "#FF9900" }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {trustItems.map((item) => (
              <div
                key={item.titre}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-gray-50 border border-gray-100"
              >
                <span className="text-4xl mb-4">{item.icon}</span>
                <h3 className="font-bold mb-2" style={{ color: "#1a3c1a" }}>{item.titre}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#555" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATÉGORIES PAR TECHNOLOGIE ────────────────────────────────── */}
      <section className="py-14 sm:py-20" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3" style={{ color: "#1a3c1a" }}>
              Choisissez votre catégorie
            </h2>
            <div className="mx-auto w-12 h-1 rounded-full mb-4" style={{ backgroundColor: "#FF9900" }} />
            <p className="max-w-xl mx-auto text-sm sm:text-base" style={{ color: "#555" }}>
              Chaque jardin est différent. Trouvez le robot tondeuse
              qui correspond exactement à vos besoins.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="group relative bg-white rounded-2xl border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-xl transition-all duration-200 hover:-translate-y-1 flex flex-col overflow-hidden"
                style={{ borderTop: `4px solid ${cat.borderColor}` }}
              >
                {/* Image de la catégorie */}
                <div className="relative h-48 bg-gray-50 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.image}
                    alt={cat.imageAlt}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Badge */}
                  <span className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full ${cat.badge}`}>
                    Comparatif
                  </span>
                </div>

                {/* Contenu texte */}
                <div className="flex flex-col gap-3 p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                      {cat.emoji}
                    </div>
                    <h3
                      className="text-xl font-extrabold group-hover:text-[#FF9900] transition-colors"
                      style={{ color: "#1a3c1a" }}
                    >
                      {cat.titre}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed" style={{ color: "#555" }}>
                    {cat.description}
                  </p>

                  <div className="flex items-center gap-1.5 text-sm font-semibold text-[#FF9900] group-hover:gap-3 transition-all mt-1">
                    <span>Voir le comparatif</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPARER PAR MARQUE ───────────────────────────────────────── */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3" style={{ color: "#1a3c1a" }}>
              Comparer par Marque
            </h2>
            <div className="mx-auto w-12 h-1 rounded-full" style={{ backgroundColor: "#FF9900" }} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {brandCards.map((brand) => (
              <Link
                key={brand.nom}
                href={brand.href}
                className="group relative bg-white rounded-2xl border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-lg transition-all duration-200 hover:-translate-y-1 p-5 flex flex-col items-center text-center gap-2 overflow-hidden"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: brand.color }}
                />
                <span className="text-3xl">{brand.emoji}</span>
                <h3 className="font-extrabold text-gray-900 group-hover:text-[#FF9900] transition-colors">
                  {brand.nom}
                </h3>
                <p className="text-xs text-gray-500">{brand.count}</p>
                <p className="text-xs font-semibold" style={{ color: brand.color }}>
                  depuis {brand.prix}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── NOTRE SÉLECTION TOP 5 ─────────────────────────────────────── */}
      <section className="py-14 sm:py-20" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-3" style={{ color: "#1a3c1a" }}>
              Notre Sélection 2026
            </h2>
            <div className="mx-auto w-12 h-1 rounded-full mb-4" style={{ backgroundColor: "#FF9900" }} />
            <p className="max-w-xl mx-auto text-sm sm:text-base" style={{ color: "#555" }}>
              Les 5 robots tondeuses les mieux notés de notre comparatif.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {top5.map((robot) => (
              <CarteRobot key={robot.id} robot={robot} />
            ))}
          </div>
        </div>
      </section>

      {/* ── DISCLAIMER AFFILIATION ────────────────────────────────────── */}
      <section className="bg-amber-50 border-t border-amber-100 py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-3">
          <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs text-amber-800 leading-relaxed">
            <strong>Information :</strong> Ce site participe au Programme Partenaires d&apos;Amazon EU.
            En tant que Partenaire Amazon, nous percevons une commission sur les achats qualifiés.
            Cela ne modifie en rien nos avis ni l&apos;objectivité de nos comparatifs.
            Les prix peuvent varier — vérifiez le prix actuel sur Amazon.
          </p>
        </div>
      </section>

      {/* Schema JSON-LD */}
      <Script id="schema-website" type="application/ld+json" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "RobotTondeuse.fr",
        "url": "https://www.robottondeuse.fr",
        "description": "Comparatif indépendant des meilleurs robots tondeuses 2026 — avis, tests et prix Amazon France",
        "inLanguage": "fr-FR",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://www.robottondeuse.fr/?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      }) }} />

    </div>
  );
}
