import Link from "next/link";

const cols = [
  { titre: "Comparatifs", liens: [
    {href:"/meilleur-robot-tondeuse", label:"Meilleur robot tondeuse"},
    {href:"/robot-tondeuse-sans-fil-peripherique", label:"Sans fil périphérique"},
    {href:"/robot-tondeuse-gps", label:"Robot tondeuse GPS"},
    {href:"/meilleur-robot-tondeuse", label:"Comparatif général"},
  ]},
  { titre: "Par marque", liens: [
    {href:"/robot-tondeuse-husqvarna", label:"Husqvarna Automower"},
    {href:"/robot-tondeuse-kress", label:"Kress Mission RTK"},
    {href:"/robot-tondeuse-stihl", label:"Stihl iMOW"},
    {href:"/robot-tondeuse-worx", label:"Worx Landroid"},
    {href:"/robot-tondeuse-gardena", label:"Gardena Sileno"},
    {href:"/robot-tondeuse-mammotion", label:"Mammotion Luba"},
  ]},
  { titre: "Par surface", liens: [
    {href:"/robot-tondeuse-500m2", label:"Jusqu'à 500m²"},
    {href:"/robot-tondeuse-1000m2", label:"Jusqu'à 1000m²"},
    {href:"/robot-tondeuse-2000m2", label:"Jusqu'à 2000m²"},
    {href:"/robot-tondeuse-3000m2", label:"Grands terrains 3000m²+"},
  ]},
  { titre: "Ressources", liens: [
    {href:"/blog", label:"Blog & guides"},
    {href:"/faq", label:"FAQ"},
    {href:"/abri-robot-tondeuse", label:"Abri robot tondeuse"},
    {href:"/mentions-legales", label:"Mentions légales"},
  ]},
];

export default function Footer() {
  return (
    <footer style={{backgroundColor:"#1a3c1a"}} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Logo + tagline */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{background:"rgba(255,255,255,0.15)"}}>
              <span style={{fontSize:"20px"}}>🌿</span>
            </div>
            <span className="font-extrabold text-xl">
              Robot<span style={{color:"#FF6B00"}}>Tondeuse</span>.fr
            </span>
          </div>
          <p className="text-green-200 text-sm max-w-md">
            Comparatifs indépendants des meilleurs robots tondeuses 2026. Guide d&apos;achat, avis experts et meilleurs prix Amazon France.
          </p>
        </div>

        {/* Colonnes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {cols.map(col => (
            <div key={col.titre}>
              <h3 className="font-bold text-sm mb-3 text-green-300 uppercase tracking-wide">{col.titre}</h3>
              <ul className="space-y-1.5">
                {col.liens.map(l => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-sm text-green-100 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bas */}
        <div className="border-t border-green-800 pt-6 space-y-2">
          <p className="text-xs text-green-300">
            © {new Date().getFullYear()} RobotTondeuse.fr — Tous droits réservés
          </p>
          <p className="text-xs text-green-400">
            Ce site participe au Programme Partenaires d&apos;Amazon EU. En tant que Partenaire Amazon, nous percevons une commission sur les achats qualifiés. Cela ne modifie en rien l&apos;objectivité de nos comparatifs.
          </p>
        </div>
      </div>
    </footer>
  );
}
