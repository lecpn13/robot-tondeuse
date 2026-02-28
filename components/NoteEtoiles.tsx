interface NoteEtoilesProps {
  note: number;
  taille?: number;
}

export default function NoteEtoiles({ note, taille = 20 }: NoteEtoilesProps) {
  const etoilesPleines = Math.floor(note);
  const demiEtoile = note % 1 >= 0.3;
  const etoilesVides = 5 - etoilesPleines - (demiEtoile ? 1 : 0);

  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {Array.from({ length: etoilesPleines }).map((_, i) => (
          <svg
            key={`full-${i}`}
            width={taille}
            height={taille}
            viewBox="0 0 24 24"
            fill="#FF6B00"
            stroke="#FF6B00"
            strokeWidth="1"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
        {demiEtoile && (
          <svg
            width={taille}
            height={taille}
            viewBox="0 0 24 24"
            stroke="#FF6B00"
            strokeWidth="1"
          >
            <defs>
              <linearGradient id={`half-${note}`}>
                <stop offset="50%" stopColor="#FF6B00" />
                <stop offset="50%" stopColor="transparent" />
              </linearGradient>
            </defs>
            <polygon
              points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
              fill={`url(#half-${note})`}
            />
          </svg>
        )}
        {Array.from({ length: etoilesVides }).map((_, i) => (
          <svg
            key={`empty-${i}`}
            width={taille}
            height={taille}
            viewBox="0 0 24 24"
            fill="none"
            stroke="#D1D5DB"
            strokeWidth="1"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>
      <span className="text-sm font-semibold text-gray-700">{note}/5</span>
    </div>
  );
}
