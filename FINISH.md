# FINISH — Terminer le site robot-tondeuse à 100%

Le site a un design refait (vert #1a3c1a) sur la homepage, Header et Footer.
Mais TOUTES les pages internes ont encore le vieux hero gris. Il faut tout uniformiser.

## Règle globale : remplacer tous les hero gris par le vert

Dans CHAQUE page qui a `from-gray-800`, `bg-gradient-to-br from-gray`, `bg-gray-800` dans le hero :
- Remplacer par `style={{background:"linear-gradient(135deg,#1a3c1a 0%,#2d6a2d 100%)"}}`
- Texte : `text-white` reste pareil
- Sous-titre : `text-green-200` au lieu de `text-gray-300`

## Pages à modifier (hero gris → vert)

### 1. app/robot-tondeuse-husqvarna/page.tsx
Hero : `bg-gradient-to-br from-gray-800 to-gray-900` → `style={{background:"linear-gradient(135deg,#1a3c1a,#2d6a2d)"}}`
Ajouter une image Husqvarna dans le hero à droite :
```tsx
<img src="/images/produits/husqvarna-320-nera.jpg" alt="Husqvarna Automower" className="hidden md:block w-48 h-48 object-contain opacity-90" />
```

### 2. app/robot-tondeuse-kress/page.tsx
Même traitement. Image : `/images/produits/kress-kr121e.jpg`

### 3. app/robot-tondeuse-stihl/page.tsx
Même traitement. Image : `/images/produits/stihl-imow-5.jpg`

### 4. app/robot-tondeuse-worx/page.tsx
Même traitement. Image : `/images/produits/worx-vision.jpg`

### 5. app/robot-tondeuse-parkside/page.tsx
Même traitement. Image : `/images/produits/parkside-1000.jpg`

### 6. app/robot-tondeuse-gardena/page.tsx
Même traitement. Image : `/images/produits/gardena-minimo.jpg`

### 7. app/robot-tondeuse-mammotion/page.tsx
Même traitement. Image : `/images/produits/mammotion-luba2.jpg`

### 8. app/robot-tondeuse-segway/page.tsx
Même traitement. Image : `/images/produits/segway-h1500e.jpg`

### 9. app/robot-tondeuse-ecovacs/page.tsx
Même traitement. Image : `/images/produits/ecovacs-goat.jpg`

### 10. app/meilleur-robot-tondeuse/page.tsx
Hero gris → vert. Garder le contenu, juste changer la couleur.

### 11. app/robot-tondeuse-500m2/page.tsx
Hero gris → vert.

### 12. app/robot-tondeuse-1000m2/page.tsx
Vérifier si hero gris et corriger.

### 13. app/robot-tondeuse-2000m2/page.tsx
Vérifier si hero gris et corriger.

### 14. app/robot-tondeuse-3000m2/page.tsx
Vérifier si hero gris et corriger.

### 15. app/robot-tondeuse-sans-fil-peripherique/page.tsx
Hero gris → vert.

### 16. app/robot-tondeuse-gps/page.tsx
Hero gris → vert.

### 17. app/faq/page.tsx
Hero gris → vert.

### 18. app/blog/page.tsx
Hero gris → vert.

### 19. app/abri-robot-tondeuse/page.tsx
Hero gris → vert.

## Pattern de remplacement Python

Pour chaque fichier, remplacer :
```python
# Pattern 1
"bg-gradient-to-br from-gray-800 to-gray-900"
→ remplacer className par style

# Pattern 2  
"className=\"... from-gray-800 ..."
→ extraire la section hero et modifier
```

Approche recommandée : ouvrir chaque fichier, lire le hero section, le réécrire proprement.

## Pour les pages qui n'ont PAS de hero du tout

app/blog/page.tsx : ajouter un hero vert avant le contenu :
```tsx
<section className="text-white py-12 px-4" style={{background:"linear-gradient(135deg,#1a3c1a,#2d6a2d)"}}>
  <div className="max-w-4xl mx-auto">
    <h1 className="text-3xl font-extrabold mb-3">Blog Robot Tondeuse</h1>
    <p className="text-green-200">Guides, conseils et tutoriels pour bien choisir et entretenir votre robot tondeuse.</p>
  </div>
</section>
```

## Vérification finale

Après toutes les modifications :
1. `npm run build` — doit passer sans erreur (58 pages)
2. Vérifier visuellement : homepage, /robot-tondeuse-husqvarna, /meilleur-robot-tondeuse, /faq, /blog
3. `git add -A && git commit -m "feat: design vert uniforme sur toutes les pages - hero, marques, comparatifs, blog, FAQ"`
4. `openclaw system event --text "robot-tondeuse 100% terminé - design vert uniforme, build OK 58 pages" --mode now`

## À ne PAS toucher
- components/ (Header, Footer, CarteRobot déjà refaits)
- data/ (JSON OK)
- public/images/ (images OK)
- app/page.tsx (homepage déjà refaite)
- app/robot-tondeuse/[slug]/page.tsx (fiches produits OK)
- app/mentions-legales/page.tsx

