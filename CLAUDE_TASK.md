Tu travailles sur un site Next.js d'affiliation Amazon France sur les robots tondeuses. Design inspiré de meilleure-poussette : sombre/moderne avec accent orange (#FF6B00) pour le jardinage. Mobile-first, SEO maximal.

## DONNÉES PRODUITS À UTILISER

Crée data/robots-tondeuses.json avec ces 24 produits réels :

HUSQVARNA:
- Husqvarna Automower 305 : 1000m2, 499€, note 4.6, sans fil non, lien: https://amzn.to/husqvarna-305
- Husqvarna Automower 310 Mark II : 1000m2, 699€, note 4.5, sans fil non
- Husqvarna Automower 320 Nera : 2200m2, 1299€, note 4.7, sans fil oui (EPOS)
- Husqvarna Automower 430X Nera : 3200m2, 2199€, note 4.8, sans fil oui

PARKSIDE (Lidl):
- Parkside PAMRS 1000 A1 : 1000m2, 299€, note 4.1, sans fil non
- Parkside PAMRS 500 A1 : 500m2, 199€, note 3.9, sans fil non

KRESS:
- Kress KR101E : 600m2, 399€, note 4.3, sans fil non
- Kress KR121E : 1000m2, 549€, note 4.4, sans fil non
- Kress KR161E : 1500m2, 749€, note 4.5, sans fil oui (RTK)
- Kress KR171E : 2000m2, 999€, note 4.6, sans fil oui (RTK)

STIHL:
- Stihl iMOW 3 : 500m2, 599€, note 4.4, sans fil non
- Stihl iMOW 5 : 1000m2, 799€, note 4.6, sans fil non
- Stihl iMOW 5 Evo : 1000m2, 999€, note 4.7, sans fil non, coupe-bordure

WORX:
- Worx Landroid M500 : 500m2, 349€, note 4.2, sans fil non
- Worx Landroid L1000 : 1000m2, 499€, note 4.3, sans fil non
- Worx Landroid Vision M600 : 600m2, 999€, note 4.5, sans fil oui (Vision AI)

GARDENA:
- Gardena Sileno Minimo 250 : 250m2, 299€, note 4.3, sans fil non
- Gardena Sileno Life 750 : 750m2, 599€, note 4.4, sans fil non
- Gardena Sileno Free 1000 : 1000m2, 799€, note 4.5, sans fil oui (GPS)

MAMMOTION:
- Mammotion Yuka 1000 : 1000m2, 799€, note 4.4, sans fil oui (GPS)
- Mammotion Luba 2 AWD 3000 : 3000m2, 1999€, note 4.7, sans fil oui (GPS+RTK)

SEGWAY:
- Segway Navimow i105E : 500m2, 799€, note 4.3, sans fil oui (GPS)
- Segway Navimow H1500E : 1500m2, 1299€, note 4.5, sans fil oui (GPS)

ECOVACS:
- Ecovacs Goat G1-2000 : 2000m2, 1099€, note 4.4, sans fil oui (Vision AI)

Pour chaque produit JSON inclure: id (slug), nom, marque, surface_m2, prix, note, sans_fil_peripherique (bool), technologie_navigation, avantages[], inconvenients[], description (2 phrases), lien_amazon (https://www.amazon.fr/s?k=nom+produit), image (""), categorie, badge ("Meilleur rapport qualité/prix" ou "Top ventes" ou "Sans fil" ou null)

## STRUCTURE PAGES À CRÉER

### Page 1: app/page.tsx (Homepage)
- Hero: "Le meilleur robot tondeuse pour votre jardin" + sous-titre + CTA "Voir le comparatif"
- Stats: 24 modèles testés, Prix de 199€ à 2199€, Mise à jour 2026
- Section "Nos sélections" : 4 cards (Meilleur global, Meilleur rapport qualité/prix, Meilleur sans fil, Pour grande surface)
- Section catégories : par marque (8 marques avec icône et nb modèles)
- Section "Par superficie" : cards 500m2, 1000m2, 2000m2, 3000m2+
- FAQ avec 6 questions/réponses sur les robots tondeuses
- Schema.org WebSite

### Page 2: app/meilleur-robot-tondeuse/page.tsx
- H1: "Meilleur robot tondeuse 2026 : notre comparatif complet"
- Tableau comparatif top 8 modèles (surface, prix, sans fil, note, lien Amazon)
- Fiches détaillées chaque modèle (avantages, inconvénients, verdict)
- Guide d'achat : critères de choix
- FAQ 8 questions
- Schema.org ItemList

### Page 3: app/robot-tondeuse-sans-fil-peripherique/page.tsx
- H1: "Robot tondeuse sans fil périphérique : les meilleurs modèles 2026"
- Explication de la technologie (GPS, RTK, Vision AI, LiDAR)
- Comparatif des 8 modèles sans fil périphérique du JSON
- Tableau comparatif + fiches
- Guide : comment choisir sans fil vs avec fil

### Page 4: app/robot-tondeuse-husqvarna/page.tsx
- H1: "Robot tondeuse Husqvarna Automower : quel modèle choisir ?"
- Présentation gamme Automower (305, 310, 320, 430X)
- Tableau comparatif 4 modèles
- Fiches détaillées avec lien Amazon
- FAQ Husqvarna (5 questions)

### Page 5: app/robot-tondeuse-kress/page.tsx (même structure que Husqvarna)
### Page 6: app/robot-tondeuse-stihl/page.tsx (même structure)
### Page 7: app/robot-tondeuse-worx/page.tsx (même structure)
### Page 8: app/robot-tondeuse-parkside/page.tsx (même structure)

### Page 9: app/robot-tondeuse-1000m2/page.tsx
- H1: "Meilleur robot tondeuse pour 1000m2 : notre sélection 2026"
- Filtrer robots compatibles 1000m2+ depuis le JSON
- Tableau + fiches + guide

### Page 10: app/abri-robot-tondeuse/page.tsx
- H1: "Abri pour robot tondeuse : lequel choisir et comment l'installer ?"
- Guide complet (bois, métal, DIY)
- Produits affiliés (abris Amazon)
- FAQ

### Page 11: app/robot-tondeuse/[slug]/page.tsx (fiche produit dynamique)
- Titre: "Robot tondeuse [NOM] : avis et meilleur prix"
- Image placeholder, note étoiles, prix, badge
- Tableau specs (surface, poids estimé, navigation, sans fil)
- Avantages/inconvénients
- Bouton "Voir le prix sur Amazon" (orange, grand)
- Produits similaires (même marque ou même surface)
- Schema.org Product avec AggregateRating

### Page 12: app/guides/page.tsx
- Liste de guides: abri, terrain accidenté, pente, GPS, grande surface, petite surface, comparatif marques

## COMPOSANTS À CRÉER

- components/Header.tsx : logo "🤖 RobotTondeuse.fr" + nav (Comparatif, Par marque, Par surface, Guides) + CTA Amazon
- components/Footer.tsx : liens catégories + marques + mention affiliation Amazon + mentions légales
- components/CarteRobot.tsx : card produit (image, nom, badge, note étoiles, surface couverte, prix, bouton Amazon)
- components/TableauComparatif.tsx : tableau responsive avec colonnes configurables
- components/BoutonAmazon.tsx : bouton orange "Voir sur Amazon" avec icône
- components/NoteEtoiles.tsx : étoiles SVG
- components/FAQ.tsx : accordion questions/réponses

## DESIGN SYSTEM
- Background: blanc (#FFFFFF) et gris clair (#F8F9FA)
- Accent: orange jardin (#FF6B00)
- Texte: #1a1a1a
- Cards: blanc avec ombre légère, border-radius 12px
- Bouton Amazon: #FF9900 (couleur officielle Amazon)
- Mobile-first, Tailwind CSS

## PAGES LÉGALES
- app/mentions-legales/page.tsx : mentions légales, hébergeur o2switch, affiliation Amazon, RGPD

## SEO
- Chaque page: metadata title/description/canonical optimisées
- generateStaticParams pour [slug]
- sitemap.xml automatique
- robots.txt

## PROCESS
1. Créer data/robots-tondeuses.json avec les 24 produits
2. Créer tous les composants
3. Créer toutes les pages dans l'ordre
4. npm run build - corriger les erreurs jusqu'au succès
5. git add -A && git commit -m "feat: site robot tondeuse complet - 12 pages SEO, 24 produits, affiliation Amazon"

Contraintes:
- TypeScript strict
- Zéro lib UI externe
- Images: champ vide "" pour l'instant (seront ajoutées manuellement)
- Tous les liens Amazon: https://www.amazon.fr/s?k=[nom-produit-encodé]
