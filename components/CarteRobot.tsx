import Link from "next/link";
import type { Robot } from "@/data/types";
import NoteEtoiles from "./NoteEtoiles";
import BoutonAmazon from "./BoutonAmazon";

const badgeConfig: Record<string, {bg:string;text:string}> = {
  "Meilleur rapport qualité-prix": {bg:"bg-green-500",text:"text-white"},
  "Choix Premium": {bg:"bg-blue-600",text:"text-white"},
  "Petit prix": {bg:"bg-gray-500",text:"text-white"},
  "Sans fil GPS": {bg:"bg-orange-500",text:"text-white"},
  "RTK précision 2cm": {bg:"bg-orange-600",text:"text-white"},
  "AWD 4x4": {bg:"bg-red-600",text:"text-white"},
  "Vision AI": {bg:"bg-purple-600",text:"text-white"},
  "Sans fil Gardena": {bg:"bg-teal-600",text:"text-white"},
  "Top Kress": {bg:"bg-green-600",text:"text-white"},
  "Coupe-bordure intégré": {bg:"bg-blue-500",text:"text-white"},
  "Qualité Stihl": {bg:"bg-orange-700",text:"text-white"},
  "Modulaire": {bg:"bg-blue-700",text:"text-white"},
  "Ultra-compact": {bg:"bg-teal-500",text:"text-white"},
};
const defaultBadge = {bg:"bg-gray-400",text:"text-white"};

export default function CarteRobot({ robot }: { robot: Robot }) {
  const badge = robot.badge ? (badgeConfig[robot.badge] ?? defaultBadge) : null;
  return (
    <article className="flex flex-col bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
      {badge && robot.badge && (
        <div className={`${badge.bg} ${badge.text} text-xs font-bold text-center py-1.5 tracking-wide`}>
          {robot.badge}
        </div>
      )}

      <Link href={`/robot-tondeuse/${robot.slug}`} className="relative bg-gray-50 h-48 flex items-center justify-center overflow-hidden group">
        {robot.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={robot.image} alt={robot.nom} className="h-full w-full object-contain p-4 group-hover:scale-105 transition-transform duration-300" loading="lazy"/>
        ) : (
          <span className="text-6xl">🤖</span>
        )}
      </Link>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">{robot.marque}</p>
        <Link href={`/robot-tondeuse/${robot.slug}`}>
          <h3 className="text-lg font-extrabold text-gray-900 leading-snug hover:text-green-700">{robot.nom}</h3>
        </Link>
        <NoteEtoiles note={robot.note} taille={16}/>

        <p className="text-3xl font-extrabold text-gray-900">
          {robot.prix.toLocaleString("fr-FR")} <span className="text-xl font-bold">€</span>
        </p>

        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="flex items-center gap-1">🌿 {robot.surface_m2} m²</span>
          <span className="flex items-center gap-1">🔊 {robot.niveau_bruit_db} dB</span>
          {robot.sans_fil && <span className="px-2 py-0.5 rounded-full font-medium" style={{background:"#fff3e0",color:"#FF6B00"}}>Sans fil</span>}
        </div>

        <ul className="space-y-1.5 mt-1">
          {robot.avantages.slice(0,3).map((av,i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="mt-px">✅</span><span>{av}</span>
            </li>
          ))}
        </ul>

        <p className="text-sm text-gray-500 italic mt-auto pt-2 border-t border-gray-100">
          <span className="not-italic font-semibold text-gray-600">Technologie : </span>
          {robot.technologie} — pentes jusqu&apos;à {robot.pente_max}%
        </p>

        <BoutonAmazon href={robot.lien_amazon} className="mt-1"/>
      </div>
    </article>
  );
}
