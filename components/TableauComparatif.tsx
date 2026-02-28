import Link from "next/link";
import type { Robot } from "@/data/types";
import NoteEtoiles from "./NoteEtoiles";

interface TableauComparatifProps {
  robots: Robot[];
}

export default function TableauComparatif({ robots }: TableauComparatifProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-light">
          <tr>
            <th className="px-4 py-3 font-semibold text-gray-700 whitespace-nowrap">Modèle</th>
            <th className="px-4 py-3 font-semibold text-gray-700 whitespace-nowrap">Surface</th>
            <th className="px-4 py-3 font-semibold text-gray-700 whitespace-nowrap">Prix</th>
            <th className="px-4 py-3 font-semibold text-gray-700 whitespace-nowrap">Navigation</th>
            <th className="px-4 py-3 font-semibold text-gray-700 whitespace-nowrap">Note</th>
            <th className="px-4 py-3 font-semibold text-gray-700 whitespace-nowrap">Lien Amazon</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {robots.map((robot) => (
            <tr key={robot.id} className="bg-white hover:bg-gray-light/50">
              <td className="px-4 py-3">
                <Link
                  href={`/robot-tondeuse/${robot.slug}`}
                  className="font-medium text-gray-800 hover:text-orange"
                >
                  {robot.nom}
                </Link>
              </td>
              <td className="px-4 py-3 whitespace-nowrap">{robot.surface_m2}m²</td>
              <td className="px-4 py-3 whitespace-nowrap font-semibold">{robot.prix}€</td>
              <td className="px-4 py-3 whitespace-nowrap">{robot.technologie}</td>
              <td className="px-4 py-3">
                <NoteEtoiles note={robot.note} taille={14} />
              </td>
              <td className="px-4 py-3">
                <Link
                  href={robot.lien_amazon}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-block rounded-lg bg-amazon px-3 py-1.5 text-xs font-semibold text-white hover:bg-amazon-dark whitespace-nowrap"
                >
                  Voir le prix
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
