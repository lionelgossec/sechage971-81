# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Lionel seul, charcutier amateur, chez lui dans le Tarn, avec un seul lieu de séchage. Il ouvre l'app surtout au moment d'agir sur une pièce : la créer, sortir de salaison, peser, terminer, photographier. Aucun autre utilisateur prévu.

## Product Purpose
Suivre chaque pièce de viande séchée de la salaison jusqu'à la fin du séchage : dates, poids, pesées, perte visée, recette utilisée, photo finale. Réussir, c'est : aucune donnée perdue, un historique complet de chaque pièce, et des bases fiables (recettes, protocoles retenus, résultats) pour réussir les prochaines viandes.

## Positioning
Un carnet de bord personnel de salaison/séchage, pas un guide ni une app grand public : il capitalise sur les propres essais de Lionel (pesées, pertes réelles, protocoles retenus) pour refaire ce qui a marché.

## Operating Context
- Cycle d'une pièce : salaison (sous vide ou sèche/enfouissement) → sortie de salaison, poids P0 → séchage avec pesées à intervalle → arrêt quand l'objectif de perte est atteint (ou à tout moment) → photo finale et résultat.
- Types de pièces : Magret, Coppa, Filet mignon, Bœuf, Autre.
- Le tableau de bord met en avant les actions du moment (À faire, En cours).
- Recettes réutilisables : ingrédients et quantités, méthode, notes/source, protocole/résultat retenu.

## Capabilities and Constraints
- PWA en un seul `index.html` (+ `sw.js`, `sync.js`, `visuals.js`, `fonts/`, `manifest.webmanifest`, `icon.svg`), sans framework ni build, déployée sur GitHub Pages à chaque push sur `main`.
- Hors ligne d'abord : données en localStorage, copiées dans IndexedDB ; export/import JSON.
- Synchronisation entre appareils via Supabase (compte email + mot de passe) ; seules les suppressions explicites créent des suppressions côté serveur.
- La perte de données est le risque n°1 : toute évolution doit préserver les données existantes et leur historique.
- Interface entièrement en français.

## Brand Commitments
- Nom : « Charcut' Tracker », numéro de version affiché dans le titre.
- Voix : tutoiement, phrases courtes, sans emoji (icônes au trait dans les onglets).
- Deux styles au choix, « Séchoir » (par défaut) et « Frise », réglés par appareil dans « Données, sauvegarde et style ».
- Avertissement sécurité permanent : l'app ne certifie pas qu'une viande est sûre ; renvoi aux recommandations officielles du Ministère de l'Agriculture.

## Evidence on Hand
Les données réelles sont celles de Lionel (pièces, pesées, recettes, photos), stockées sur ses appareils et dans Supabase ; aucune donnée d'exemple ne doit être inventée dans l'app.

## Product Principles
1. Ne jamais perdre une donnée : sauvegarde locale, synchro et export avant toute nouveauté.
2. L'historique est la valeur : chaque pesée, date et résultat reste consultable après la fin d'une pièce.
3. Apprendre pour la prochaine fois : recettes et protocoles retenus doivent être faciles à retrouver et réutiliser.
4. Montrer d'abord l'action du moment : ce qu'il faut faire aujourd'hui passe avant le reste.
5. Prudence sanitaire : l'app aide à suivre, elle ne valide jamais la sécurité d'une viande.
