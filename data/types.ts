export interface Robot {
  id: number;
  nom: string;
  marque: string;
  slug: string;
  surface_m2: number;
  prix: number;
  note: number;
  sans_fil: boolean;
  technologie: string;
  avantages: string[];
  inconvenients: string[];
  description_courte: string;
  description_longue: string;
  lien_amazon: string;
  image: string;
  badge: string;
  poids_kg: number;
  largeur_coupe_cm: number;
  niveau_bruit_db: number;
  pente_max: number;
}
