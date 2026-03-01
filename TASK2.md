Tu travailles sur le site Next.js robot-tondeuse. Voici ce qui MANQUE et doit être créé.

Design : blanc/vert jardin, accent #FF6B00 (orange), boutons Amazon #FF9900. Tailwind CSS. Mobile-first. TypeScript strict.
Données produits : data/robots-tondeuses.json (24 produits déjà là)
Composants existants : Header, Footer, CarteRobot, BoutonAmazon, NoteEtoiles, TableauComparatif, FAQ, Breadcrumb

## TACHE 1 — Refaire app/page.tsx (homepage 1500+ mots OBLIGATOIRE)

Contenu obligatoire en ordre :

1. HERO (balise section) :
H1 : "Meilleur Robot Tondeuse 2026 : Comparatif Complet de 24 Modèles Testés"
Sous-titre : "Découvrez notre sélection indépendante des meilleurs robots tondeuses du marché : Husqvarna, Kress, Stihl, Worx et bien d'autres. Comparez les prix, les performances et les technologies pour faire le bon choix."
Stats : 3 badges (24 modèles comparés | 8 marques testées | Mise à jour février 2026)
2 boutons CTA : "Voir le comparatif complet" → /meilleur-robot-tondeuse | "Robot sans fil périphérique" → /robot-tondeuse-sans-fil-peripherique

2. TOP 3 RECOMMANDATIONS (section) :
Titre H2 : "Nos 3 Meilleures Sélections pour 2026"
3 cards avec badge (🥇 Meilleur global / 🏆 Meilleur rapport qualité-prix / 📡 Meilleur sans fil) :
- Meilleur global : Husqvarna Automower 320 Nera, 1299€, "La référence absolue du marché. Technologie EPOS sans fil, silencieux, 2200m2. Le choix des jardiniers exigeants qui veulent la tranquillité d'esprit."
- Rapport qualité/prix : Kress KR121E, 549€, "Le meilleur rapport qualité/prix du marché. Fiable, précis, 1000m2 couverts. Une alternative sérieuse aux grandes marques à prix réduit."
- Sans fil : Mammotion Luba 2 AWD 3000, 1999€, "Le nec plus ultra de la technologie sans fil. GPS + RTK de précision millimétrique, 4 roues motrices, 3000m2. Parfait pour les grands terrains complexes."
Bouton BoutonAmazon pour chaque

3. INTRODUCTION EDITORIALE (300 mots minimum) :
Paragraphes sur : pourquoi adopter un robot tondeuse en 2026 (gain de temps, pelouse parfaite, économies à long terme), évolution du marché (de 200€ à 2000€+), nouvelles technologies (GPS/RTK/Vision AI), qui peut en bénéficier (petit jardin 250m2 jusqu'aux grandes propriétés). Ton expert mais accessible.

4. GUIDE RAPIDE "COMMENT CHOISIR" (section, 200 mots) :
H2 : "Comment Choisir Son Robot Tondeuse : Les 4 Critères Essentiels"
4 cards avec icône emoji et titre + explication 2-3 phrases :
🌿 La surface de votre jardin — critère numéro 1, chaque modèle a une surface max, prévoir +20% de marge
⛰️ Le type de terrain — pente, obstacles, zones séparées impactent le choix
📡 La technologie de navigation — avec fil périphérique (économique) vs GPS/RTK (sans fil, plus cher)
💶 Le budget — de 200€ (entrée de gamme Parkside) à 2200€+ (Husqvarna haut de gamme)
Tableau récapitulatif : Budget / Surface recommandée / Technologie conseillée / Exemple de modèle
(200€-400€ / 250-500m2 / Fil périphérique / Parkside PAMRS 500)
(400€-700€ / 500-1000m2 / Fil périphérique / Kress KR121E)
(700€-1200€ / 1000-2000m2 / GPS ou fil / Husqvarna 310 ou Gardena Free)
(1200€+ / 2000m2+ / GPS/RTK / Husqvarna 320 Nera ou Mammotion Luba 2)

5. COMPARATIF PAR MARQUE (section, 150 mots intro + 8 cards) :
H2 : "Comparer les Marques de Robots Tondeuses"
Intro : "Chaque marque a ses points forts. Husqvarna domine le haut de gamme, Kress offre le meilleur rapport qualité/prix, Parkside permet d'accéder à la robotisation à petit prix..."
8 cards cliquables (lien vers page marque) :
- Husqvarna → /robot-tondeuse-husqvarna | "Leader mondial" | "499€ - 2199€" | "4 modèles"
- Kress → /robot-tondeuse-kress | "Meilleur rapport Q/P" | "399€ - 999€" | "4 modèles"  
- Stihl → /robot-tondeuse-stihl | "Qualité allemande" | "599€ - 999€" | "3 modèles"
- Worx → /robot-tondeuse-worx | "Innovation IA" | "349€ - 999€" | "3 modèles"
- Parkside → /robot-tondeuse-parkside | "Prix imbattables" | "199€ - 299€" | "2 modèles"
- Gardena → /robot-tondeuse-gardena | "Design suédois" | "299€ - 799€" | "3 modèles"
- Mammotion → /robot-tondeuse-mammotion | "GPS de précision" | "799€ - 1999€" | "2 modèles"
- Segway → /robot-tondeuse-segway | "Technologie GPS" | "799€ - 1299€" | "2 modèles"

6. COMPARATIF PAR SURFACE (section, 150 mots) :
H2 : "Choisir par Surface de Jardin"
4 cards cliquables :
- Petit jardin (jusqu'à 500m2) → /robot-tondeuse-500m2 | "Modèles compacts et abordables"
- Jardin moyen (500-1000m2) → /robot-tondeuse-1000m2 | "Le segment le plus populaire"
- Grand jardin (1000-2000m2) → /robot-tondeuse-2000m2 | "Puissance et autonomie"
- Très grand (2000m2+) → /robot-tondeuse-3000m2 | "GPS ou RTK obligatoire"

7. TECHNOLOGIE (section, 150 mots) :
H2 : "Fil Périphérique ou Sans Fil ? Comprendre les Technologies"
2 cards côte à côte :
Card "Avec fil périphérique" : comment ça marche, avantages (fiable, économique, précis), inconvénients (installation, fil visible), pour qui
Card "Sans fil GPS/RTK" : comment ça marche, avantages (installation simple, multizone, précis), inconvénients (prix, signal GPS), pour qui
Bouton lien → /robot-tondeuse-sans-fil-peripherique "Voir notre guide complet"

8. AVIS CLIENTS (section, 80 mots) :
H2 : "Ce Que Disent Nos Lecteurs"
3 témoignages :
- Jean-Pierre M., Lyon ⭐⭐⭐⭐⭐ "Mon Husqvarna 310 tond seul depuis 2 ans, impeccable. La pelouse n'a jamais été aussi belle. Je regrette de ne pas l'avoir acheté plus tôt."
- Sophie L., Bordeaux ⭐⭐⭐⭐⭐ "Le Kress KR121E est une vraie révélation. Silencieux, efficace, et le prix est imbattable. Mes voisins m'ont tous demandé la référence !"
- Marc D., Lille ⭐⭐⭐⭐ "Le Mammotion Luba 2 pour mon grand terrain de 2500m2. L'installation sans fil en 30 minutes, c'est magique. GPS ultra précis."

9. FAQ (section) :
H2 : "Questions Fréquentes sur les Robots Tondeuses"
Utiliser composant FAQ avec ces 6 questions :
Q: "Quel est le meilleur robot tondeuse en 2026 ?" R: "Le meilleur robot tondeuse dépend de vos besoins. Pour un rapport qualité/prix exceptionnel, le Kress KR121E à 549€ est imbattable sur 1000m2. Pour le haut de gamme sans compromis, l'Husqvarna Automower 320 Nera avec technologie sans fil EPOS est la référence. Pour les grands terrains, le Mammotion Luba 2 AWD avec GPS de précision millimétrique est incomparable."
Q: "Combien coûte un robot tondeuse ?" R: "Les prix vont de 199€ pour le Parkside PAMRS 500 (entrée de gamme pour 500m2) jusqu'à plus de 2000€ pour des modèles haut de gamme comme le Mammotion Luba 2 AWD (3000m2, GPS+RTK). La majorité des jardiniers trouvent leur bonheur entre 400€ et 800€. Comptez également 100-300€ pour l'installation professionnelle du fil périphérique."
Q: "Qu'est-ce qu'un robot tondeuse sans fil périphérique ?" R: "Un robot tondeuse sans fil périphérique utilise le GPS, le RTK ou la Vision par IA pour délimiter et cartographier votre jardin sans avoir besoin d'enterrer un fil de délimitation. Plus simple à installer (souvent en moins d'une heure), il est idéal pour les jardins complexes avec plusieurs zones. La technologie RTK offre une précision centimétrique."
Q: "Peut-on utiliser un robot tondeuse sous la pluie ?" R: "Oui, la plupart des robots tondeuses modernes sont conçus pour fonctionner sous une légère pluie (indice IPX4 minimum). Certains modèles disposent même d'un capteur de pluie et rentrent automatiquement à leur base en cas d'averse. Évitez cependant les orages et les fortes pluies pour prolonger la durée de vie de votre appareil."
Q: "Quelle surface un robot tondeuse peut-il couvrir ?" R: "La surface couverte dépend du modèle. Les entrées de gamme couvrent 250-500m2 (Parkside, Gardena Sileno Minimo). Les modèles milieu de gamme gèrent 750m2 à 1500m2 (Kress, Stihl, Worx). Les modèles haut de gamme peuvent couvrir jusqu'à 3000m2 et plus (Husqvarna 430X, Mammotion Luba 2). Prenez toujours un modèle avec 20% de marge par rapport à votre surface réelle."
Q: "Combien consomme un robot tondeuse en électricité ?" R: "Un robot tondeuse consomme en moyenne 10 à 30 watts en fonctionnement, soit environ 3 à 10 kWh par mois. Au tarif actuel de l'électricité en France (environ 0,25€/kWh), cela représente moins de 3€ par mois. C'est environ 10 fois moins qu'une tondeuse thermique classique. Le coût électrique annuel d'un robot tondeuse est généralement inférieur à 30€."

10. CONCLUSION CTA (section, 100 mots) :
H2 : "Prêt à Choisir Votre Robot Tondeuse ?"
Texte : "Vous avez maintenant toutes les clés pour faire le bon choix. Notre comparatif complet de 24 modèles vous guidera vers le robot tondeuse idéal selon votre jardin, votre budget et vos attentes. Que vous optiez pour la fiabilité éprouvée d'Husqvarna, le rapport qualité/prix de Kress, la simplicité de Parkside ou l'innovation sans fil de Mammotion, vous trouverez forcément le modèle qui correspond à vos besoins."
2 boutons : "Voir le comparatif complet →" | "Robots sans fil périphérique →"

Schema.org: WebSite + FAQPage

## TACHE 2 — Nouvelles pages marques

Créer ces 4 pages (même structure que husqvarna, kress, stihl, worx déjà existantes) :

### app/robot-tondeuse-gardena/page.tsx
Title: "Robot Tondeuse Gardena Sileno 2026 : Comparatif et Avis Complet"
H1: "Robot Tondeuse Gardena : Toute la Gamme Sileno 2026"
3 modèles : Sileno Minimo 250 (299€), Sileno Life 750 (599€), Sileno Free 1000 (799€, GPS)
Intro marque 150 mots: marque suédoise fondée 1961, spécialiste arrosage et jardinage, gamme Sileno réputée pour sa fiabilité et son silence, application Gardena disponible
Tableau comparatif 3 modèles
Fiches détaillées (150 mots chacune)
Guide: quel Sileno choisir selon sa surface
FAQ 5 questions (robot tondeuse gardena avis, installation gardena, sans fil gardena...)
Liens internes vers /meilleur-robot-tondeuse et /robot-tondeuse-1000m2

### app/robot-tondeuse-mammotion/page.tsx
Title: "Robot Tondeuse Mammotion 2026 : Yuka et Luba 2, Notre Avis Complet"
H1: "Robot Tondeuse Mammotion : La Révolution GPS et RTK"
2 modèles : Yuka 1000 (799€, GPS), Luba 2 AWD 3000 (1999€, GPS+RTK)
Intro marque 150 mots: marque chinoise spécialisée robots extérieurs, technologie GPS de précision, sans fil périphérique, montée en puissance en Europe depuis 2023, excellent rapport innovation/prix
Tableau comparatif
Fiches détaillées
Guide: pour qui Mammotion est-il fait ?
FAQ 5 questions

### app/robot-tondeuse-segway/page.tsx  
Title: "Robot Tondeuse Segway Navimow 2026 : Avis et Comparatif Complet"
H1: "Robot Tondeuse Segway Navimow : Sans Fil GPS Abordable"
2 modèles : Navimow i105E (500m2, 799€), Navimow H1500E (1500m2, 1299€)
Intro marque 150 mots: Segway connu pour ses trottinettes, gamme Navimow pour robots tondeuses sans fil périphérique avec GPS, rapport qualité/prix compétitif face à Husqvarna et Gardena
FAQ 5 questions

### app/robot-tondeuse-ecovacs/page.tsx
Title: "Robot Tondeuse Ecovacs Goat 2026 : Avis et Test Complet"
H1: "Robot Tondeuse Ecovacs Goat G1 : Sans Fil par Vision AI"
1 modèle : Goat G1-2000 (2000m2, 1099€, Vision AI)
Intro marque 150 mots: Ecovacs leader aspirateurs robots, gamme Goat pour robots tondeuses, technologie Vision AI (caméras) unique sur le marché, sans fil périphérique, idéal jardins complexes
FAQ 5 questions

## TACHE 3 — Pages par surface manquantes

### app/robot-tondeuse-500m2/page.tsx
Title: "Meilleur Robot Tondeuse pour 500m2 en 2026 : Notre TOP 5"
H1: "Robot Tondeuse pour 500m2 : Les Meilleurs Modèles à Petit Prix"
Filtrer robots surface_m2 >= 500 et prix <= 700€ depuis data/robots-tondeuses.json
Guide: 500m2 c'est quoi en pratique, quels modèles, quel budget, faut-il le sans fil
Tableau comparatif + fiches top 4
FAQ 5 questions (meilleur robot 500m2, prix pour 500m2, parkside vs kress 500m2...)

### app/robot-tondeuse-2000m2/page.tsx
Title: "Meilleur Robot Tondeuse pour 2000m2 en 2026 : Comparatif et Avis"
H1: "Robot Tondeuse pour 2000m2 : Puissance et Autonomie"  
Filtrer surface_m2 >= 2000
Contenu: pour 2000m2 faut-il le sans fil ? technologies recommandées (GPS/RTK), budget à prévoir
Tableau + fiches
FAQ 5 questions

### app/robot-tondeuse-3000m2/page.tsx
Title: "Meilleur Robot Tondeuse pour 3000m2 et Plus : Notre Sélection 2026"
H1: "Robot Tondeuse Grande Surface 3000m2+ : Quelle Solution Choisir ?"
Filtrer surface_m2 >= 3000
Contenu: grandes surfaces nécessitent GPS/RTK, investissement plus important, retour sur investissement
Tableau + fiches  
FAQ 5 questions

## TACHE 4 — Page thématique manquante

### app/robot-tondeuse-gps/page.tsx
Title: "Robot Tondeuse GPS Sans Fil Périphérique 2026 : Les Meilleurs Modèles"
H1: "Robot Tondeuse GPS : Les Meilleurs Modèles Sans Fil Périphérique"
Explication GPS vs RTK vs Vision AI (chaque technologie 80 mots)
Top modèles GPS depuis le JSON (sans_fil = true)
Avantages GPS (installation facile, multizone) vs inconvénients (prix, dépendance signal)
FAQ 6 questions
Liens internes vers /robot-tondeuse-sans-fil-peripherique et pages marques concernées

## BUILD FINAL
npm run build jusqu'à 0 erreur.
Corriger TOUS les TypeScript errors.
git add -A && git commit -m "feat: site complet - homepage 1500 mots, 4 nouvelles marques, pages surface, GPS"
echo "SITE_ROBOT_COMPLET"
