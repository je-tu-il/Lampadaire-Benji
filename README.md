# 🏮 Les Lanternes de Stan (Lampadaire Benji)

> **Projet artisanal et patrimonial nancéien** associant modélisation 3D d'art, impression FDM et site vitrine de présentation haut de gamme inspiré des candélabres dorés de la célèbre **Place Stanislas à Nancy**.

---

## 🎯 Présentation du Projet

"Les Lanternes de Stan" est un objet décoratif haut de gamme célébrant le patrimoine lorrain :
- **Fidélité Historique & Design** : Reproduction soignée des formes des réverbères en fer forgé de Jean Lamour et des lanternes royales de la Place Stanislas.
- **Conception 3D Fabricable** : Modélisation optimisée pour l'impression 3D filament (FDM) ou résine (SLA) avec intégration d'une source lumineuse LED blanc chaud.
- **Site Vitrine Interactif** : Landing page élégante aux teintes or et noir impérial, valorisant le savoir-faire local, les matériaux et la prise de commande.

---

## 🏗️ Structure du Dossier

```
Lampadaire Benji/
├── Lanterne v11 full.3mf              # Modèle 3D complet au format 3MF (prêt pour slicers)
├── index.html                         # Site vitrine commercial & présentation historique
├── style.css                          # Feuille de style luxueuse (or, verre dépoli, lueurs chaudes)
├── script.js                          # Interactions de la galerie, navigation et formulaire
├── assets/                            # Icônes et éléments graphiques
├── 2026-06-30_IMG_*.jpg               # Photos réelles des prototypes imprimés et dorés
├── TO DO LIST LANTERNE.md             # Notes d'évolution (Instagram, pochoirs, finitions)
└── README.md                          # Documentation technique
```

---

## 🛠️ Spécifications 3D & Impression

- **Fichier 3D** : `Lanterne v11 full.3mf` (conserve les volumes et l'orientation optimale).
- **Matériaux recommandés** :
  - Corps et armatures : PLA ou PETG noir mat / texturé, rehaussé à la feuille d'or ou peinture acrylique dorée.
  - Diffuseurs : PLA translucide / blanc givré pour adoucir la lumière.
- **Éclairage compatible** : Bougie LED sans flamme ou ampoule basse consommation E14 / ruban LED 5V USB.

---

## 🌐 Site Vitrine & Démonstration

Le site web ne nécessite aucun serveur lourd :
1. Ouvrir directement `index.html` dans n'importe quel navigateur moderne.
2. Contenu de la vitrine :
   - Récit historique de la Place Stanislas et de la ferronnerie d'art.
   - Présentation des étapes de fabrication (modélisation, impression, dorure artisanale).
   - Formulaire de précommande et contact local.

---

## 🔍 Validation & Tests Effectués

| Élément | Résultat | Notes |
|---|---|---|
| Fichier 3D `.3mf` | ✅ Validé | Modèle v11 complet et géométrie étanche (manifold) |
| Code JavaScript (`node --check`) | ✅ Validé | `script.js` sans erreur de syntaxe |
| Intégration Web | ✅ Validé | Polices Google Fonts (Cormorant Garamond, Inter) et animations CSS fluides |

---

## 🤖 Guide de Reprise pour une IA

Si vous devez faire évoluer ce projet :
1. **Intégration d'un Visualiseur 3D Interactif (Three.js / `<model-viewer>`)** :
   - Exporter `Lanterne v11 full.3mf` au format `.glb` / `.gltf`.
   - Intégrer la balise Google `<model-viewer>` dans `index.html` pour permettre au visiteur de faire pivoter la lanterne à 360° et d'activer/désactiver la lumière en temps réel.
2. **Tunnel de Commande en Ligne (Stripe / Shopify)** :
   - Connecter le bouton "Commander" à un lien Stripe Payment Checkout pour automatiser les règlements de précommandes.
3. **Paramétrage des Tranches (Slicer Profiles)** :
   - Fournir des profils de tranchage préconfigurés pour Bambu Studio (`.3mf` multi-couleurs) et PrusaSlicer (hauteurs de couches variables pour lisser les arrondis supérieurs).
