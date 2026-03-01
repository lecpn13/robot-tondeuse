import type { Robot } from "@/data/types";
import NoteEtoiles from "./NoteEtoiles";
import BoutonAmazon from "./BoutonAmazon";

interface CarteRobotProps {
  robot: Robot;
}

const badgeConfig: Record<string, { bg: string; text: string }> = {
  "Meilleur rapport qualité-prix": { bg: "bg-green-500", text: "text-white" },
  "Choix Premium":                 { bg: "bg-blue-600",  text: "text-white" },
  "Petit prix":                    { bg: "bg-gray-500",  text: "text-white" },
  "Sans fil GPS":                  { bg: "bg-orange",    text: "text-white" },
  "RTK précision 2cm":            { bg: "bg-orange",    text: "text-white" },
  "AWD 4x4":                      { bg: "bg-orange",    text: "text-white" },
};

const defaultBadge = { bg: "bg-gray-400", text: "text-white" };

export default function CarteRobot({ robot }: CarteRobotProps) {
  const badge = robot.badge
    ? (badgeConfig[robot.badge] ?? defaultBadge)
    : null;

  return (
    <article className="flex flex-col bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
      {/* Badge */}
      {badge && robot.badge && (
        <div className={`${badge.bg} ${badge.text} text-xs font-bold text-center py-1.5 tracking-wide`}>
          {robot.badge}
        </div>
      )}

      {/* Image / Placeholder */}
      <div className="relative bg-gray-100 h-48 flex items-center justify-center">
        {robot.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={robot.image}
            alt={robot.nom}
            className="h-full w-full object-contain p-4"
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-gray-400 px-4 text-center select-none">
            <svg
              className="w-12 h-12 text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth={1.5} />
              <circle cx="8.5" cy="8.5" r="1.5" strokeWidth={1.5} />
              <path strokeLinecap="round" strokeWidth={1.5} d="M21 15l-5-5L5 21" />
            </svg>
            <span className="text-sm font-medium">{robot.nom}</span>
          </div>
        )}
      </div>

      {/* Contenu */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Nom */}
        <h3 className="text-lg font-extrabold text-gray-900 leading-snug">
          {robot.nom}
        </h3>

        {/* Note */}
        <NoteEtoiles note={robot.note} taille={16} />

        {/* Prix */}
        <p className="text-3xl font-extrabold text-gray-900">
          {robot.prix.toLocaleString("fr-FR")}{" "}
          <span className="text-xl font-bold">€</span>
        </p>

        {/* Infos rapides */}
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            {robot.surface_m2}m²
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {robot.technologie}
          </span>
          {robot.sans_fil && (
            <span className="rounded-full bg-orange/10 px-2.5 py-0.5 text-xs font-medium text-orange">
              Sans fil
            </span>
          )}
        </div>

        {/* Avantages */}
        <ul className="space-y-1.5 mt-1">
          {robot.avantages.slice(0, 3).map((av, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="mt-px" aria-hidden="true">✅</span>
              <span>{av}</span>
            </li>
          ))}
        </ul>

        {/* Pour qui */}
        <p className="text-sm text-gray-500 italic mt-auto pt-2 border-t border-gray-100">
          <span className="not-italic font-semibold text-gray-600">Pour qui : </span>
          {robot.description_courte}
        </p>

        {/* CTA */}
        <BoutonAmazon href={robot.lien_amazon} className="mt-1" />
      </div>
    </article>
  );
}
