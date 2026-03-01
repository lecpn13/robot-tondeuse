"use client";
import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/meilleur-robot-tondeuse", label: "Comparatif" },
  { href: "/robot-tondeuse-sans-fil-peripherique", label: "Sans fil" },
  { href: "/robot-tondeuse-husqvarna", label: "Husqvarna" },
  { href: "/robot-tondeuse-kress", label: "Kress" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100" style={{boxShadow:"0 2px 12px rgba(26,60,26,0.1)"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md" style={{background:"linear-gradient(135deg,#1a3c1a,#2d6a2d)"}}>
              <span style={{fontSize:"20px"}}>🌿</span>
            </div>
            <div className="leading-tight">
              <span className="font-extrabold text-lg leading-none block" style={{color:"#1a3c1a"}}>
                Robot<span style={{color:"#FF6B00"}}>Tondeuse</span><span style={{color:"#1a3c1a"}}>.fr</span>
              </span>
              <span className="text-xs text-gray-400 leading-none font-medium">Comparatif 2026</span>
            </div>
          </Link>

          {/* Nav desktop */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map(l => (
              <Link key={l.href} href={l.href} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-green-800 hover:bg-green-50 rounded-lg transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* CTA desktop */}
          <Link href="/meilleur-robot-tondeuse" className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-white text-sm font-bold rounded-xl transition-all shadow-md" style={{background:"linear-gradient(135deg,#FF6B00,#e55b00)"}}>
            Voir le comparatif
          </Link>

          {/* Burger mobile */}
          <button onClick={()=>setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100">
            <span style={{fontSize:"22px"}}>{mobileOpen ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* Menu mobile */}
        {mobileOpen && (
          <div className="lg:hidden py-3 border-t border-gray-100">
            {navLinks.map(l => (
              <Link key={l.href} href={l.href} onClick={()=>setMobileOpen(false)} className="block px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-green-50 hover:text-green-800 rounded-lg">
                {l.label}
              </Link>
            ))}
            <Link href="/meilleur-robot-tondeuse" className="mt-2 flex items-center justify-center px-4 py-3 text-white font-bold rounded-xl" style={{background:"linear-gradient(135deg,#FF6B00,#e55b00)"}}>
              Voir le comparatif →
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
