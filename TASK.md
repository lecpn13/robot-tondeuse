Tu es expert SEO et développeur Next.js. Objectif : créer un site d'affiliation Amazon France sur les robots tondeuses qui rankera premier sur Google France.

## SEO TECHNIQUE REQUIS SUR CHAQUE PAGE
- Title tag : mot-clé principal + année + intention (ex: "Meilleur Robot Tondeuse 2026 : Top 10 Comparatif & Avis")
- Meta description : 150-160 chars avec mot-clé + bénéfice + CTA
- H1 unique avec mot-clé exact
- H2/H3 avec variations sémantiques et longue traîne
- Schema.org JSON-LD (WebSite homepage, ItemList catégories, Product fiches, Article guides, FAQPage partout)
- Canonical URL sur chaque page
- Breadcrumb Schema sur toutes les pages sauf homepage
- OpenGraph complet
- Internal linking dense entre toutes les pages
- Contenu : minimum 800 mots par page catégorie, 600 mots par fiche produit
- FAQ avec 6-8 vraies questions longue traîne tirées des mots-clés

## MOTS-CLÉS CIBLES PRINCIPAUX (volumes confirmés)
- "meilleur robot tondeuse" - 3600/mois KD23
- "robot tondeuse sans fil périphérique" - 22200/mois KD33
- "robot tondeuse husqvarna" - 14800/mois KD26
- "robot tondeuse parkside" - 12100/mois KD27
- "robot tondeuse kress" - 4400/mois KD22
- "robot tondeuse stihl" - 4400/mois KD18
- "robot tondeuse worx" - 3600/mois KD28
- "abri robot tondeuse" - 3600/mois KD24
- "robot tondeuse 1000m2" - 1600/mois KD13
- "comparatif robot tondeuse" - 1900/mois KD28

## ÉTAPE 1 - Données produits
Créer data/robots.json avec 24 robots tondeuses réels :

Husqvarna: Automower 305 (1000m2, 499€, 4.6★), 310 Mark II (1000m2, 699€, 4.5★), 320 Nera (2200m2, 1299€, 4.7★, sans fil GPS), 430X Nera (3200m2, 2199€, 4.8★, sans fil GPS)
Parkside: PAMRS 1000 A1 (1000m2, 299€, 4.1★), PAMRS 500 A1 (500m2, 199€, 3.9★)
Kress: KR101E (600m2, 399€, 4.3★), KR121E (1000m2, 549€, 4.4★), KR161E (1500m2, 749€, 4.5★, RTK), KR171E (2000m2, 999€, 4.6★, RTK)
Stihl: iMOW 3 (500m2, 599€, 4.4★), iMOW 5 (1000m2, 799€, 4.6★), iMOW 5 Evo (1000m2, 999€, 4.7★, coupe-bordure)
Worx: Landroid M500 (500m2, 349€, 4.2★), Landroid L1000 (1000m2, 499€, 4.3★), Landroid Vision M600 (600m2, 999€, 4.5★, Vision AI)
Gardena: Sileno Minimo 250 (250m2, 299€, 4.3★), Sileno Life 750 (750m2, 599€, 4.4★), Sileno Free 1000 (1000m2, 799€, 4.5★, GPS)
Mammotion: Yuka 1000 (1000m2, 799€, 4.4★, GPS), Luba 2 AWD 3000 (3000m2, 1999€, 4.7★, GPS+RTK)
Segway: Navimow i105E (500m2, 799€, 4.3★, GPS), Navimow H1500E (1500m2, 1299€, 4.5★, GPS)
Ecovacs: Goat G1-2000 (2000m2, 1099€, 4.4★, Vision AI)

Chaque produit: id, nom, marque, slug, surface_m2, prix, note, sans_fil (bool), technologie (GPS/RTK/Vision AI/Fil périphérique), avantages[5], inconvenients[3], description_courte, description_longue (150 mots), lien_amazon (https://www.amazon.fr/s?k=SLUG), image(""), badge, poids_kg, largeur_coupe_cm, niveau_bruit_db, pente_max

## ÉTAPE 2 - Composants
components/Header.tsx: Logo "🤖 RobotTondeuse.fr" + nav desktop (Comparatif, Par marque dropdown, Par surface dropdown, Guides) + mobile burger. Fond blanc, border-bottom, sticky.
components/Footer.tsx: 4 colonnes (Comparatifs, Par marque, Par surface, Info) + disclaimer affiliation Amazon + © + liens légaux
components/CarteRobot.tsx: Image placeholder vert clair, badge (absolute), marque en petit, nom en H3, étoiles, surface couverte, prix en gros, technologie badge, bouton Amazon orange
components/BoutonAmazon.tsx: Bouton #FF9900, texte "Voir le prix sur Amazon ↗", hover effect
components/NoteEtoiles.tsx: SVG étoiles pleines/demi/vides
components/TableauComparatif.tsx: Table responsive, colonnes: Modèle/Surface/Prix/Navigation/Note/Lien, scroll horizontal mobile
components/FAQ.tsx: Accordion avec chevron, Schema.org FAQPage intégré
components/Breadcrumb.tsx: fil d'ariane + Schema.org BreadcrumbList

## ÉTAPE 3 - Pages (par ordre d'importance SEO)

### app/page.tsx - Homepage
Title: "Meilleur Robot Tondeuse 2026 : Comparatif & Guide d'Achat Complet"
Description: "Quel robot tondeuse choisir en 2026 ? Comparatif de 24 modèles testés : Husqvarna, Kress, Stihl, Worx... Prix, avis et conseils d'experts pour trouver le meilleur."
Contenu:
- Hero: H1 "Meilleur Robot Tondeuse 2026 : Notre Comparatif Complet", sous-titre, stats (24 modèles, 8 marques, mis à jour fév. 2026)
- Top 3 produits recommandés (cards mise en avant)
- Grille 8 catégories: Husqvarna, Kress, Stihl, Worx, Sans fil, 1000m2, Comparatif, Abri
- Intro 200 mots sur le marché des robots tondeuses en 2026
- FAQ 6 questions (schema FAQPage)
- Schema: WebSite + SiteNavigationElement

### app/meilleur-robot-tondeuse/page.tsx
Title: "Meilleur Robot Tondeuse 2026 : TOP 10 Comparatif Complet [Avis d'Experts]"
H1: "Meilleur Robot Tondeuse 2026 : Notre Sélection et Comparatif"
Texte intro 300 mots sur comment choisir, critères importants
Top 10 tableau comparatif
Fiches détaillées pour top 5 (chaque fiche: 150 mots + avantages/inconvénients)
Guide achat 400 mots: surface, pente, technologie, budget
FAQ 8 questions longue traîne
Schema: ItemList + FAQPage

### app/robot-tondeuse-sans-fil-peripherique/page.tsx
Title: "Robot Tondeuse Sans Fil Périphérique 2026 : Les Meilleurs Modèles GPS & RTK"
H1: "Robot Tondeuse Sans Fil Périphérique : Comparatif des 8 Meilleurs Modèles"
Explication détaillée: GPS, RTK, Vision AI, LiDAR (chaque technologie 80 mots)
Tableau des 8 modèles sans fil
Fiches top 4 détaillées
Comparatif avec/sans fil: tableau avantages/inconvénients
FAQ 8 questions sur la technologie
Schema: ItemList + FAQPage

### app/robot-tondeuse-husqvarna/page.tsx
Title: "Robot Tondeuse Husqvarna Automower 2026 : Quel Modèle Choisir ?"
H1: "Robot Tondeuse Husqvarna : Comparatif de Toute la Gamme Automower 2026"
Intro marque 150 mots (fondée 1689, leader mondial, technologie EPOS)
Tableau comparatif 4 modèles
Fiches détaillées chaque modèle (200 mots chacune)
Guide: quel Automower pour quelle surface ?
FAQ 6 questions sur Husqvarna
Liens internes vers pages surface compatibles

### app/robot-tondeuse-parkside/page.tsx (même structure, 2 modèles)
### app/robot-tondeuse-kress/page.tsx (même structure, 4 modèles)
### app/robot-tondeuse-stihl/page.tsx (même structure, 3 modèles)
### app/robot-tondeuse-worx/page.tsx (même structure, 3 modèles)

### app/robot-tondeuse-1000m2/page.tsx
Title: "Meilleur Robot Tondeuse pour 1000m2 en 2026 : Notre TOP 5"
H1: "Robot Tondeuse pour 1000m2 : Quel Modèle Choisir ?"
Filtrer robots avec surface_m2 >= 1000
Guide: comment calculer sa surface, critères pour 1000m2
Tableau + fiches
FAQ: combien ça coûte, sans fil ou avec fil pour 1000m2...

### app/abri-robot-tondeuse/page.tsx
Title: "Abri Robot Tondeuse 2026 : Les Meilleurs Modèles + Guide Installation"
H1: "Abri pour Robot Tondeuse : Comment Choisir et Bien Installer"
Guide complet (pourquoi un abri, types bois/métal/résine, dimensions, DIY)
Top 5 abris recommandés (avec liens Amazon génériques)
FAQ 8 questions
Schema: Article + FAQPage

### app/robot-tondeuse/[slug]/page.tsx - Fiche produit
Title: "[Nom] : Avis Complet, Prix et Meilleure Offre Amazon 2026"
H1: "[Nom] : Notre Avis Complet et Meilleur Prix"
Breadcrumb: Accueil > [Marque] > [Nom]
Specs complètes en tableau
Description longue (150 mots)
Avantages/inconvénients
Verdict 100 mots
Bouton Amazon (grand, orange)
Produits similaires (même marque ou même surface, 3 produits)
Schema: Product + AggregateRating + BreadcrumbList

### app/sitemap.xml/route.ts (sitemap dynamique)
### app/robots.txt/route.ts

### app/mentions-legales/page.tsx
Hébergeur o2switch, responsable Loïc, affiliation Amazon France, RGPD, cookies

## CONTRAINTES
- TypeScript strict
- Tailwind CSS (installé)
- Zero lib UI externe
- Images: placeholder div vert clair avec icône 🤖 (les vraies images seront ajoutées plus tard)
- Texte réel partout (ZERO lorem ipsum)
- Liens Amazon: https://www.amazon.fr/s?k=[nom-slug]
- Maillage interne : chaque page doit linker vers au moins 5 autres pages

## BUILD
npm run build jusqu'à 0 erreur.
git add -A && git commit -m "feat: RobotTondeuse.fr - site complet SEO - 24 produits 12 pages"
echo "BUILD_SUCCESS"

## ÉTAPE SUPPLÉMENTAIRE - BLOG

### app/blog/page.tsx - Index blog
Title: "Blog Robot Tondeuse : Conseils, Guides et Actualités 2026"
H1: "Blog Robot Tondeuse : Tous Nos Guides et Conseils"
Liste de tous les articles avec image placeholder, titre, extrait, date, lien
Schema: Blog

### app/blog/[slug]/page.tsx - Article dynamique
Créer data/articles.json avec 8 articles complets :

1. slug: "comment-choisir-robot-tondeuse", titre: "Comment Choisir Son Robot Tondeuse : Le Guide Complet 2026"
   Mots-clés: "comment choisir robot tondeuse" (480/mois KD23)
   Contenu 1000 mots: surface, pente, budget, avec/sans fil, marques, critères

2. slug: "robot-tondeuse-sans-fil-vs-avec-fil", titre: "Robot Tondeuse Sans Fil vs Avec Fil Périphérique : Lequel Choisir ?"
   Mots-clés: "robot tondeuse sans fil périphérique" (22200/mois)
   Contenu 900 mots: avantages/inconvénients chaque technologie, tableau comparatif, recommandations

3. slug: "installer-robot-tondeuse", titre: "Comment Installer un Robot Tondeuse : Guide Pas à Pas"
   Mots-clés: "installer robot tondeuse" (480/mois KD13)
   Contenu 900 mots: étapes installation fil, station de charge, paramétrage, tests

4. slug: "robot-tondeuse-pente", titre: "Robot Tondeuse sur Terrain en Pente : Les Meilleurs Modèles 2026"
   Mots-clés: "robot tondeuse pente" (260/mois KD15)
   Contenu 800 mots: pentes maximales, critères 4x4, top modèles, conseils

5. slug: "entretien-robot-tondeuse", titre: "Entretien Robot Tondeuse : Tout Ce Qu'il Faut Savoir"
   Mots-clés: "entretien robot tondeuse" (110/mois KD12)
   Contenu 800 mots: changement lames, nettoyage, hivernage, batterie, dépannage basique

6. slug: "abri-robot-tondeuse-diy", titre: "Fabriquer un Abri pour Robot Tondeuse : Plans et Tutoriel DIY"
   Mots-clés: "fabriquer abri robot tondeuse" (590/mois KD21)
   Contenu 900 mots: plans, matériaux, étapes construction, dimensions selon modèle

7. slug: "robot-tondeuse-grande-surface", titre: "Meilleur Robot Tondeuse Grande Surface : Notre Sélection pour 2000m2 et Plus"
   Mots-clés: "robot tondeuse grande surface" (880/mois KD11)
   Contenu 800 mots: critères grande surface, top 5, prix, technologie GPS/RTK

8. slug: "hivernage-robot-tondeuse", titre: "Hivernage Robot Tondeuse : Comment Préparer Son Robot pour l'Hiver"
   Mots-clés: "hivernage robot tondeuse" (170/mois KD14)
   Contenu 700 mots: quand hiverner, nettoyage, stockage batterie, remise en route printemps

Chaque article doit avoir:
- Métadonnées SEO optimisées (title, description, canonical)
- Breadcrumb (Accueil > Blog > Article)
- Date de publication (28 février 2026)
- Temps de lecture estimé
- 3-5 liens internes vers pages produits/comparatifs
- FAQ 4 questions en fin d'article (Schema FAQPage)
- Schema.org Article avec datePublished, author, description
- CTA vers page comparatif en milieu et fin d'article

## PAGE FAQ GLOBALE

### app/faq/page.tsx
Title: "FAQ Robot Tondeuse : Toutes les Réponses à Vos Questions 2026"
H1: "Questions Fréquentes sur les Robots Tondeuses"
Description: "Toutes les réponses sur les robots tondeuses : installation, entretien, prix, choix du modèle..."

Organiser en 6 catégories avec 5 questions chacune (30 questions total) :
1. "Choisir son robot tondeuse" : quel budget, quelle surface, avec/sans fil, meilleure marque, garanti combien de temps
2. "Installation et mise en route" : comment installer le fil, combien de temps installe-t-on, peut-on installer soi-même, combien ça coûte installer, quelle prise électrique
3. "Utilisation quotidienne" : combien de fois par semaine tond-il, peut-il couper sous la pluie, fait-il les bordures, que fait-il des obstacles, consomme combien d'électricité
4. "Entretien et dépannage" : quand changer les lames, comment nettoyer, mon robot ne rentre pas à sa base, combien dure la batterie, garantie pièces
5. "Sans fil périphérique" : comment fonctionne GPS, RTK c'est quoi, faut-il internet, peut-il gérer plusieurs zones, quelle précision GPS
6. "Prix et budget" : combien coûte un bon robot, location ou achat, TVA déductible, quel rapport qualité/prix

Schema.org FAQPage avec toutes les questions/réponses

## IMPORTANT - PAGE D'ACCUEIL (homepage) MINIMUM 1500 MOTS

La page app/page.tsx doit contenir au moins 1500 mots de contenu textuel réel (pas de lorem ipsum).

Structure détaillée homepage :

1. HERO (100 mots) : H1 accrocheur, sous-titre rassurant, stats (24 modèles comparés, 8 marques testées, mis à jour fév. 2026), 2 CTA

2. TOP 3 SÉLECTIONS (200 mots) : Meilleur global, Meilleur rapport qualité/prix, Meilleur sans fil périphérique - chaque carte avec nom, prix, pourquoi on l'aime (2-3 phrases)

3. INTRODUCTION ÉDITORIALE (300 mots) : Pourquoi un robot tondeuse en 2026 ? Marché en plein essor, gain de temps, pelouse parfaite, économies long terme, nouvelles technologies GPS/RTK. Ton expert, chiffres concrets.

4. GUIDE RAPIDE "COMMENT CHOISIR" (250 mots) : 4 critères clés avec icône et explication (Surface du jardin, Type de terrain, Technologie navigation, Budget), tableau récapitulatif prix/surface

5. COMPARATIF PAR MARQUE (150 mots intro + 8 cards marques) : Husqvarna, Kress, Stihl, Worx, Parkside, Gardena, Mammotion, Segway - chaque card: logo lettre, slogan 1 phrase, gamme de prix, point fort

6. COMPARATIF PAR SURFACE (150 mots) : Petit jardin <500m2, Jardin moyen 500-1000m2, Grand jardin 1000-2000m2, Très grand 2000m2+

7. SANS FIL vs AVEC FIL (150 mots) : Explication simple des 2 technologies, avantages/inconvénients, tableau comparatif rapide

8. TÉMOIGNAGES/AVIS (100 mots) : 3 avis fictifs réalistes de jardiniers amateurs

9. FAQ (250 mots minimum, 6 questions) : questions exactes tirées des recherches Google (quel est le meilleur robot tondeuse, combien ça coûte installer, robot tondeuse sans fil c'est quoi, quelle surface peut couvrir un robot tondeuse, peut-on l'utiliser sous la pluie, combien consomme-t-il en électricité)

10. CONCLUSION CTA (100 mots) : récapitulatif, invitation à consulter le comparatif complet

Total visé : 1500-2000 mots. Texte naturel, varié, expert mais accessible.
