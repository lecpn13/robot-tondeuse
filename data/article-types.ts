export interface Article {
  slug: string;
  titre: string;
  description: string;
  date: string;
  temps_lecture: string;
  contenu: string;
  faq: { question: string; reponse: string }[];
  liens_internes: { texte: string; href: string }[];
  image?: string;
}
