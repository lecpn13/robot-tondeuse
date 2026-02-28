import Link from "next/link";

interface BoutonAmazonProps {
  href: string;
  texte?: string;
  grand?: boolean;
}

export default function BoutonAmazon({ href, texte = "Voir le prix sur Amazon ↗", grand = false }: BoutonAmazonProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-amazon font-bold text-white transition-all hover:bg-amazon-dark hover:shadow-lg active:scale-95 ${
        grand ? "px-8 py-4 text-lg" : "px-5 py-2.5 text-sm"
      }`}
    >
      {texte}
    </Link>
  );
}
