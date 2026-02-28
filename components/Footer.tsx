import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-800 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
              <span className="text-xl">🤖</span>
              Robot<span className="text-orange">Tondeuse</span>.fr
            </Link>
            <p className="text-sm leading-relaxed">
              Comparatif indépendant des meilleurs robots tondeuses. Nous vous aidons à trouver le modèle idéal pour votre jardin.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Guides</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/meilleur-robot-tondeuse" className="hover:text-orange">Meilleur robot tondeuse</Link></li>
              <li><Link href="/robot-tondeuse-sans-fil-peripherique" className="hover:text-orange">Sans fil périphérique</Link></li>
              <li><Link href="/robot-tondeuse-gps" className="hover:text-orange">Robot tondeuse GPS</Link></li>
              <li><Link href="/robot-tondeuse-500m2" className="hover:text-orange">Pour 500m²</Link></li>
              <li><Link href="/robot-tondeuse-1000m2" className="hover:text-orange">Pour 1000m²</Link></li>
              <li><Link href="/robot-tondeuse-2000m2" className="hover:text-orange">Pour 2000m²</Link></li>
              <li><Link href="/robot-tondeuse-3000m2" className="hover:text-orange">Pour 3000m²+</Link></li>
              <li><Link href="/abri-robot-tondeuse" className="hover:text-orange">Abri robot tondeuse</Link></li>
              <li><Link href="/blog" className="hover:text-orange">Blog</Link></li>
              <li><Link href="/faq" className="hover:text-orange">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Marques</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/robot-tondeuse-husqvarna" className="hover:text-orange">Husqvarna</Link></li>
              <li><Link href="/robot-tondeuse-kress" className="hover:text-orange">Kress</Link></li>
              <li><Link href="/robot-tondeuse-stihl" className="hover:text-orange">Stihl</Link></li>
              <li><Link href="/robot-tondeuse-worx" className="hover:text-orange">Worx</Link></li>
              <li><Link href="/robot-tondeuse-parkside" className="hover:text-orange">Parkside</Link></li>
              <li><Link href="/robot-tondeuse-gardena" className="hover:text-orange">Gardena</Link></li>
              <li><Link href="/robot-tondeuse-mammotion" className="hover:text-orange">Mammotion</Link></li>
              <li><Link href="/robot-tondeuse-segway" className="hover:text-orange">Segway</Link></li>
              <li><Link href="/robot-tondeuse-ecovacs" className="hover:text-orange">Ecovacs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Informations</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/mentions-legales" className="hover:text-orange">Mentions légales</Link></li>
              <li><Link href="/faq" className="hover:text-orange">FAQ</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-xs">
          <p className="mb-2">
            En tant que Partenaire Amazon, nous réalisons un bénéfice sur les achats remplissant les conditions requises.
          </p>
          <p>&copy; {new Date().getFullYear()} RobotTondeuse.fr - Tous droits réservés</p>
        </div>
      </div>
    </footer>
  );
}
