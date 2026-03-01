import Link from "next/link";

const comparatifs = [
  { href: "/meilleur-robot-tondeuse",              label: "Meilleur Robot Tondeuse"  },
  { href: "/robot-tondeuse-sans-fil-peripherique",  label: "Sans Fil Périphérique"    },
  { href: "/robot-tondeuse-500m2",                  label: "Petit Jardin (≤ 500m²)" },
  { href: "/robot-tondeuse-1000m2",                 label: "Jardin Moyen (1000m²)"  },
];

const marques = [
  { href: "/robot-tondeuse-husqvarna",  label: "Husqvarna"  },
  { href: "/robot-tondeuse-kress",      label: "Kress"      },
  { href: "/robot-tondeuse-stihl",      label: "Stihl"      },
  { href: "/robot-tondeuse-worx",       label: "Worx"       },
  { href: "/robot-tondeuse-gardena",    label: "Gardena"    },
  { href: "/robot-tondeuse-mammotion",  label: "Mammotion"  },
];

const surfaces = [
  { href: "/robot-tondeuse-500m2",   label: "Jusqu'à 500m²"   },
  { href: "/robot-tondeuse-1000m2",  label: "Jusqu'à 1000m²" },
  { href: "/robot-tondeuse-2000m2",  label: "Jusqu'à 2000m²" },
  { href: "/robot-tondeuse-3000m2",  label: "Plus de 2000m²"  },
];

const apropos = [
  { href: "/blog",              label: "Blog"             },
  { href: "/faq",               label: "FAQ"              },
  { href: "/mentions-legales",  label: "Mentions légales" },
];

const GREEN_DARK = "#1a3c1a";

function FooterList({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="text-sm text-white/60 hover:text-[#FF9900] transition-colors flex items-center gap-2 group"
          >
            <svg
              className="w-3 h-3 text-white/20 group-hover:text-[#FF9900] transition-colors flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer style={{ backgroundColor: GREEN_DARK }} className="text-white/70 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">

        {/* ── Grille principale ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-white/10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5 group">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md"
                style={{ background: "linear-gradient(135deg, #2d6a2d 0%, #3a8a3a 100%)" }}
              >
                <span className="text-xl" aria-hidden="true">🌿</span>
              </div>
              <span className="font-extrabold text-lg text-white leading-tight">
                RobotTondeuse<span style={{ color: "#FF9900" }}>.fr</span>
                <span className="block text-xs font-medium text-white/40">Comparatif 2026</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-white/60 mb-4">
              Votre guide indépendant pour choisir le meilleur robot tondeuse.
              Comparatifs mis à jour régulièrement, sans langue de bois.
            </p>
            <p className="text-xs text-white/35 italic leading-relaxed">
              &ldquo;En tant que Partenaire Amazon, je réalise un bénéfice sur les achats
              remplissant les conditions requises.&rdquo;
            </p>
          </div>

          {/* Comparatifs */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">
              Comparatifs
            </h3>
            <FooterList items={comparatifs} />
          </div>

          {/* Par marque */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">
              Par Marque
            </h3>
            <FooterList items={marques} />
          </div>

          {/* Par surface */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">
              Par Surface
            </h3>
            <FooterList items={surfaces} />
          </div>

          {/* À propos */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">
              À propos
            </h3>
            <FooterList items={apropos} />
            <div className="mt-5">
              <p className="text-xs text-white/35 leading-relaxed">
                Ce site participe au Programme Partenaires d&apos;Amazon EU.
                Les prix indiqués sont susceptibles de varier — vérifiez le prix
                actuel directement sur Amazon avant tout achat.
              </p>
            </div>
          </div>

        </div>

        {/* ── Barre de bas ── */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <p>© {new Date().getFullYear()} RobotTondeuse.fr — Tous droits réservés</p>
          <div className="flex gap-4">
            <Link href="/mentions-legales" className="hover:text-white/60 transition-colors">Mentions légales</Link>
            <span>•</span>
            <p>Site participant au Programme Partenaires d&apos;Amazon EU</p>
          </div>
        </div>

      </div>
    </footer>
  );
}
