"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/meilleur-robot-tondeuse", label: "Comparatif" },
  {
    href: "#",
    label: "Par marque",
    sous: [
      { href: "/robot-tondeuse-husqvarna", label: "Husqvarna" },
      { href: "/robot-tondeuse-kress", label: "Kress" },
      { href: "/robot-tondeuse-stihl", label: "Stihl" },
      { href: "/robot-tondeuse-worx", label: "Worx" },
      { href: "/robot-tondeuse-parkside", label: "Parkside" },
      { href: "/robot-tondeuse-gardena", label: "Gardena" },
      { href: "/robot-tondeuse-mammotion", label: "Mammotion" },
      { href: "/robot-tondeuse-segway", label: "Segway" },
      { href: "/robot-tondeuse-ecovacs", label: "Ecovacs" },
    ],
  },
  {
    href: "#",
    label: "Par surface",
    sous: [
      { href: "/robot-tondeuse-500m2", label: "500m²" },
      { href: "/robot-tondeuse-1000m2", label: "1000m²" },
      { href: "/robot-tondeuse-2000m2", label: "2000m²" },
      { href: "/robot-tondeuse-3000m2", label: "3000m²+" },
      { href: "/robot-tondeuse-sans-fil-peripherique", label: "Sans fil" },
      { href: "/robot-tondeuse-gps", label: "GPS / RTK" },
    ],
  },
  {
    href: "#",
    label: "Guides",
    sous: [
      { href: "/abri-robot-tondeuse", label: "Abri robot tondeuse" },
      { href: "/blog", label: "Blog" },
      { href: "/faq", label: "FAQ" },
    ],
  },
];

export default function Header() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [sousMenuOuvert, setSousMenuOuvert] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-foreground">
          <span className="text-2xl">🤖</span>
          <span>
            Robot<span className="text-orange">Tondeuse</span>.fr
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) =>
            link.sous ? (
              <div
                key={link.label}
                className="group relative"
                onMouseEnter={() => setSousMenuOuvert(link.label)}
                onMouseLeave={() => setSousMenuOuvert(null)}
              >
                <button className="flex items-center gap-1 text-sm font-medium text-gray-700 transition-colors hover:text-orange">
                  {link.label}
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {sousMenuOuvert === link.label && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="rounded-lg border border-gray-200 bg-white py-2 shadow-lg">
                      {link.sous.map((sousLien) => (
                        <Link
                          key={sousLien.href}
                          href={sousLien.href}
                          className="block whitespace-nowrap px-4 py-2 text-sm text-gray-700 hover:bg-gray-light hover:text-orange"
                        >
                          {sousLien.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-700 transition-colors hover:text-orange"
              >
                {link.label}
              </Link>
            )
          )}
          <Link
            href="/meilleur-robot-tondeuse"
            className="rounded-lg bg-orange px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-orange-dark"
          >
            Voir le comparatif
          </Link>
        </nav>

        <button
          onClick={() => setMenuOuvert(!menuOuvert)}
          className="lg:hidden"
          aria-label="Menu"
        >
          <svg className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            {menuOuvert ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOuvert && (
        <div className="border-t border-gray-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) =>
              link.sous ? (
                <div key={link.label}>
                  <button
                    onClick={() =>
                      setSousMenuOuvert(sousMenuOuvert === link.label ? null : link.label)
                    }
                    className="flex w-full items-center justify-between py-2 text-sm font-medium text-gray-700"
                  >
                    {link.label}
                    <svg
                      className={`h-4 w-4 transition-transform ${sousMenuOuvert === link.label ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {sousMenuOuvert === link.label && (
                    <div className="ml-4 flex flex-col gap-1">
                      {link.sous.map((sousLien) => (
                        <Link
                          key={sousLien.href}
                          href={sousLien.href}
                          className="py-1.5 text-sm text-gray-600 hover:text-orange"
                          onClick={() => setMenuOuvert(false)}
                        >
                          {sousLien.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-2 text-sm font-medium text-gray-700 hover:text-orange"
                  onClick={() => setMenuOuvert(false)}
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              href="/meilleur-robot-tondeuse"
              className="mt-2 rounded-lg bg-orange px-4 py-2.5 text-center text-sm font-semibold text-white"
              onClick={() => setMenuOuvert(false)}
            >
              Voir le comparatif
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
