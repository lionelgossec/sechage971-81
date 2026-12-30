---
name: Charcut' Tracker
description: Deux styles pour un carnet de salaison et de séchage, pensés pour le téléphone.
---

# Design System: Charcut' Tracker (V7.0)

Lionel a choisi ces deux directions le 30/12/2026. `.impeccable/design.json` décrit encore l'ancien look (V6.12).

Le style est porté par `html[data-style]` (`sechoir` par défaut, ou `frise`) et enregistré sur l'appareil dans `charcutStyle`. Toutes les couleurs, polices et formes passent par les variables CSS en tête de `index.html`. Les dessins sont dans `visuals.js`.

## Séchoir
- **Idée :** les pièces pendent à la barre du séchoir. Leur couleur fonce et leur taille diminue avec la perte ; le contour pointillé de la fiche montre la taille à la sortie du sel.
- **Couleurs :** fond brun-noir #191210, cartes #261b18, encre claire #f3e9e2, orange #f0a35e pour les actions et le retard.
- **Police :** Archivo. **Formes :** boutons pilule, cartes à 18px.
- **Tableau :** barre (défile à partir de quatre pièces), « À faire », puis « Au sel ».

## Frise
- **Idée :** chaque pièce est une bande de temps. Hachures = au sel, bordeaux plein = au séchage, rose = jusqu'à la fin estimée, trait noir = aujourd'hui.
- **Couleurs :** blanc, noir #1a1416, bordeaux #7c1229, rose #f4cfd2.
- **Polices :** Barlow, Barlow Condensed pour les titres et les chiffres. **Formes :** angles droits.
- **Fiche :** pesées en barres proportionnelles au poids (échelle à partir de zéro), trait à l'objectif.

## Règles communes
- Pas d'emoji. Icônes au trait dans les onglets.
- Le poids et la perte sont les plus gros chiffres de l'écran.
- La fin estimée demande au moins deux pesées après la sortie du sel. C'est un repère, jamais une validation sanitaire.
- Cibles tactiles de 44px minimum, focus visible, `prefers-reduced-motion` respecté.
- Polices servies par l'appli (`fonts/`, licence OFL) et mises en cache pour le hors ligne.
- Jamais `alert()` ni `confirm()` ; « Annuler » pendant 10 s après toute suppression.
- Une action principale par écran.
