# REDESIGN — Robot Tondeuse sur le modèle meilleure-poussette

Refais le site robot-tondeuse en t'inspirant EXACTEMENT du design et de la structure du site meilleure-poussette.

## Palette de couleurs (robot-tondeuse)
- Primary dark : #1a3c1a (vert forêt foncé)
- Primary mid  : #2d6a2d (vert moyen)
- Accent       : #FF6B00 (orange → couleur "orange" déjà définie dans tailwind.config.js)
- Amazon orange: #FF9900
- Fond sections alternées : #f8f9fa et #ffffff

---

## 1. HEADER — Refaire entièrement sur le modèle meilleure-poussette

Fichier : `components/Header.tsx`

```tsx
// Navigation links
const navLinks = [
  { href: "/meilleur-robot-tondeuse",             label: "Comparatif"    },
  { href: "/robot-tondeuse-sans-fil-peripherique", label: "Sans fil"      },
  { href: "/robot-tondeuse-husqvarna",            label: "Husqvarna"     },
  { href: "/robot-tondeuse-kress",                label: "Kress"         },
  { href: "/blog",                                label: "Blog"          },
  { href: "/faq",                                 label: "FAQ"           },
];
```

Logo :
- Fond gradient vert : `linear-gradient(135deg, #1a3c1a 0%, #2d6a2d 100%)`
- Icône : 🌿 (emoji)
- Texte : "Robot**Tondeuse**" avec ".fr" en orange (#FF9900)
- Sous-titre : "Comparatif 2026"

CTA button : "Voir le comparatif" en orange dégradé `linear-gradient(135deg, #FF6B00 0%, #e55b00 100%)`

Même structure exacte que meilleure-poussette/components/Header.tsx (sticky, shadow, burger mobile).

---

## 2. HOMEPAGE — Refaire entièrement sur le modèle meilleure-poussette

Fichier : `app/page.tsx`

### Section HERO (même structure que poussette)
- Fond gradient vert : `linear-gradient(135deg, #1a3c1a 0%, #2d6a2d 100%)`
- H1 : "Trouvez le Meilleur" puis "**Robot Tondeuse 2026**" en orange
- Sous-titre : "Comparatifs honnêtes, avis détaillés et meilleurs prix Amazon — pour choisir le robot tondeuse idéal sans vous perdre dans la jungle des marques."
- Badges : "24 modèles testés / 8 marques analysées / 100% avis indépendants"
- Image hero à droite : Husqvarna Automower 320 Nera → `/images/produits/husqvarna-automower-320-nera.jpg`
- Badge live : "Mis à jour en 2026 — 24 modèles analysés"
- Ronds décoratifs blanc opacity 10% (idem poussette)

### Section CONFIANCE (idem poussette, 3 items)
- 🔍 "Comparatifs indépendants" — Aucun partenariat marque. Nos classements sont basés sur des critères objectifs.
- 💰 "Meilleurs prix Amazon" — Tous nos liens pointent vers Amazon France pour les meilleures offres.
- ✅ "24 modèles analysés" — Chaque robot est évalué sur la surface, le bruit, les pentes et la technologie.

### Section CATÉGORIES PAR TECHNOLOGIE (grille 2×2 comme poussette)
```tsx
const categories = [
  {
    href: "/meilleur-robot-tondeuse",
    emoji: "🏆",
    titre: "Meilleur Robot Tondeuse",
    description: "Notre sélection des 5 meilleurs robots toutes catégories confondues.",
    borderColor: "#FF6B00",
    badge: "bg-orange-100 text-orange-800",
    image: "/images/produits/husqvarna-automower-310-mark-ii.jpg",
    imageAlt: "Husqvarna Automower 310 — meilleur robot tondeuse",
  },
  {
    href: "/robot-tondeuse-sans-fil-peripherique",
    emoji: "📡",
    titre: "Sans Fil Périphérique",
    description: "GPS, RTK et Vision AI : les robots qui se passent du câble à enterrer.",
    borderColor: "#2d6a2d",
    badge: "bg-green-100 text-green-800",
    image: "/images/produits/husqvarna-automower-320-nera.jpg",
    imageAlt: "Husqvarna 320 Nera — robot sans fil GPS",
  },
  {
    href: "/robot-tondeuse-500m2",
    emoji: "🏡",
    titre: "Petit Jardin (≤ 500m²)",
    description: "Modèles compacts et abordables pour les petites surfaces.",
    borderColor: "#0891b2",
    badge: "bg-cyan-100 text-cyan-800",
    image: "/images/produits/parkside-pamrs-500-a1.jpg",
    imageAlt: "Parkside PAMRS 500 — robot pour petit jardin",
  },
  {
    href: "/robot-tondeuse-1000m2",
    emoji: "🌿",
    titre: "Jardin Moyen (1000m²)",
    description: "Le segment le plus populaire, excellent rapport qualité/prix.",
    borderColor: "#7c3aed",
    badge: "bg-purple-100 text-purple-800",
    image: "/images/produits/kress-kr121e-mission.svg",
    imageAlt: "Kress KR121E — robot pour 1000m²",
  },
];
```
Même composant Link que poussette avec border-top coloré, hover shadow xl, hover -translate-y-1, image h-48 object-contain, badge compte modèles, flèche "Voir le comparatif →"

### Section MARQUES (grille 2×4 ou 4×2)
Titre : "Comparer par Marque"
8 cards marque cliquables :
- Husqvarna → /robot-tondeuse-husqvarna | couleur #1a3c1a
- Kress → /robot-tondeuse-kress | couleur #16a34a
- Stihl → /robot-tondeuse-stihl | couleur #ea580c
- Worx → /robot-tondeuse-worx | couleur #2563eb
- Parkside → /robot-tondeuse-parkside | couleur #dc2626
- Gardena → /robot-tondeuse-gardena | couleur #059669
- Mammotion → /robot-tondeuse-mammotion | couleur #0891b2
- Segway → /robot-tondeuse-segway | couleur #7c3aed

Chaque card : logo/emoji marque + nom + "X modèles" + prix depuis X€ + hover effect

### Section TOP 5 PRODUITS
Titre : "Notre Sélection 2026"
5 CarteRobot côte à côte (les 5 meilleurs scores)

### Section DISCLAIMER (idem poussette, fond amber-50)
Texte affiliation Amazon standard

### JSON-LD Schema WebSite

---

## 3. CARTE ROBOT — Améliorer sur le modèle CartePoussette

Fichier : `components/CarteRobot.tsx`

Reprendre EXACTEMENT la structure de CartePoussette :
- Badge coloré en haut (pleine largeur) si robot.badge existe
  - "Meilleur rapport qualité-prix" → bg-green-500 text-white
  - "Choix Premium" → bg-blue-600 text-white
  - "Petit prix" → bg-gray-500 text-white
  - "Sans fil GPS" / "RTK précision 2cm" / "AWD 4x4" → bg-orange text-white
  - Autres → bg-gray-400 text-white
- Image h-48 bg-gray-100 object-contain p-4 (avec SVG placeholder si pas d'image)
- Contenu p-5 :
  - Nom h3 font-extrabold text-gray-900
  - NoteEtoiles
  - Prix en gros (3xl font-extrabold)
  - Infos rapides : Surface m² + Technologie + Sans fil (badge orange)
  - 3 avantages avec ✅
  - "Pour qui :" en italic (généré depuis description_courte)
  - BoutonAmazon en bas

---

## 4. PIED DE PAGE — Refaire sur le modèle poussette

Fichier : `components/Footer.tsx`

Reprendre la structure du footer meilleure-poussette :
- Fond sombre : #1a3c1a
- Logo vert + slogan
- 4 colonnes : Comparatifs | Par marque | Par surface | À propos
- Liens dans chaque colonne
- Bas : copyright + disclaimer affiliation + lien mentions légales
- Texte blanc/gris clair

---

## 5. COMPOSANT BoutonAmazon

Fichier : `components/BoutonAmazon.tsx`

Refaire sur le modèle poussette :
```tsx
export default function BoutonAmazon({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl font-bold text-white text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
      style={{ background: "linear-gradient(135deg, #FF9900 0%, #e67e22 100%)" }}
    >
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.958 10.09c0 1.232.029 2.256-.591 3.351-.502.891-1.301 1.438-2.186 1.438-1.214 0-1.922-.924-1.922-2.292 0-2.692 2.415-3.182 4.699-3.182v.685zm3.186 7.705c-.209.189-.512.201-.745.076-1.045-.869-1.232-1.272-1.808-2.099-1.728 1.763-2.952 2.291-5.19 2.291-2.652 0-4.714-1.637-4.714-4.913 0-2.558 1.388-4.297 3.363-5.148 1.714-.754 4.11-.891 5.942-1.097v-.41c0-.753.06-1.642-.384-2.294-.385-.583-1.124-.824-1.778-.824-1.207 0-2.284.62-2.548 1.905-.054.285-.261.567-.548.582l-3.061-.333c-.259-.056-.548-.266-.472-.661.701-3.695 4.044-4.81 7.033-4.81 1.528 0 3.527.408 4.732 1.567 1.527 1.427 1.381 3.329 1.381 5.403v4.889c0 1.469.609 2.115 1.181 2.91.2.282.245.619-.01.824-.641.533-1.782 1.527-2.408 2.084l-.008-.013z"/>
      </svg>
      Voir sur Amazon
    </a>
  );
}
```

---

## ORDRE D'EXÉCUTION

1. `components/BoutonAmazon.tsx` — refaire (format url → href)
2. `components/CarteRobot.tsx` — refaire sur modèle CartePoussette
3. `components/Header.tsx` — refaire complet
4. `components/Footer.tsx` — refaire complet
5. `app/page.tsx` — refaire complet (hero + confiance + catégories + marques + top5 + disclaimer)
6. `npm run build` — vérifier 0 erreur
7. Corriger tout TypeScript / ESLint
8. `git add -A && git commit -m "feat: redesign complet sur modèle meilleure-poussette - hero, cards, header, footer, homepage"`
9. `openclaw system event --text "Robot-tondeuse redesign terminé - build OK" --mode now`

