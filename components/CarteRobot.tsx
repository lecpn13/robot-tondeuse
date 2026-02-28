import Link from "next/link";
import type { Robot } from "@/data/types";
import NoteEtoiles from "./NoteEtoiles";
import BoutonAmazon from "./BoutonAmazon";

interface CarteRobotProps {
  robot: Robot;
}

export default function CarteRobot({ robot }: CarteRobotProps) {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/robot-tondeuse/${robot.slug}`} className="relative block bg-green-100 p-6">
        {robot.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-orange px-3 py-1 text-xs font-semibold text-white">
            {robot.badge}
          </span>
        )}
        <div className="flex h-40 items-center justify-center text-6xl">
          🤖
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">
          {robot.marque}
        </p>
        <Link href={`/robot-tondeuse/${robot.slug}`}>
          <h3 className="mb-2 text-lg font-bold text-gray-800 hover:text-orange">
            {robot.nom}
          </h3>
        </Link>
        <NoteEtoiles note={robot.note} taille={16} />

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-gray-light px-3 py-1 text-xs font-medium text-gray-600">
            {robot.surface_m2}m²
          </span>
          <span className="rounded-full bg-gray-light px-3 py-1 text-xs font-medium text-gray-600">
            {robot.technologie}
          </span>
          {robot.sans_fil && (
            <span className="rounded-full bg-orange/10 px-3 py-1 text-xs font-medium text-orange">
              Sans fil
            </span>
          )}
        </div>

        <div className="mt-4">
          <span className="text-2xl font-bold text-gray-800">{robot.prix}€</span>
        </div>

        <div className="mt-4">
          <BoutonAmazon href={robot.lien_amazon} />
        </div>
      </div>
    </div>
  );
}
