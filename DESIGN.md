---
name: Charcut' Tracker
description: Carnet de bord personnel de salaison et de séchage, pensé pour le téléphone.
colors:
  espresso: "#2f2924"
  walnut: "#6b4f3a"
  parchment: "#f4f1ec"
  surface: "#ffffff"
  surface-warm: "#faf8f5"
  metric-well: "#f8f5f1"
  sand: "#eee7e0"
  ink: "#27231f"
  ink-soft: "#332b25"
  muted: "#6f6760"
  hairline: "#e7dfd7"
  field-stroke: "#a89c90"
  cure-amber: "#9a7047"
  notice-cream: "#f8f3e8"
  notice-stroke: "#e8dcc4"
  drying-green: "#2f6f58"
  ok-green: "#26704a"
  danger-red: "#a13b30"
  today-bg: "#fff0c2"
  today-ink: "#713b00"
  today-stroke: "#e0b94a"
  late-bg: "#fce4e4"
  late-ink: "#861515"
  late-stroke: "#e39c9c"
  target-bg: "#e2f2e7"
  target-ink: "#205b37"
  target-stroke: "#9fd0ae"
  priority-orange: "#c66a22"
  overdue-red: "#b83b35"
  salting-bg: "#f4e9d3"
  salting-ink: "#80501a"
  drying-bg: "#e1eee7"
  drying-ink: "#245b43"
  toast-forest: "#18352b"
typography:
  display:
    fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "26px"
    fontWeight: 700
  headline:
    fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "28px"
    fontWeight: 800
  title:
    fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 800
  body:
    fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
  field-label:
    fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 650
  caption:
    fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "12px"
    fontWeight: 400
  status-label:
    fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "11px"
    fontWeight: 850
    letterSpacing: "0.04em"
rounded:
  notice: "6px"
  control: "9px"
  tile: "11px"
  panel: "12px"
  card: "16px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "10px"
  md: "14px"
  lg: "18px"
components:
  button-primary:
    backgroundColor: "{colors.walnut}"
    textColor: "{colors.surface}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.control}"
    padding: "10px"
  tab:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.tile}"
    height: "52px"
  tab-active:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.espresso}"
  tab-new:
    backgroundColor: "{colors.walnut}"
    textColor: "{colors.surface}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "16px"
  metric:
    backgroundColor: "{colors.metric-well}"
    rounded: "{rounded.panel}"
    padding: "12px"
  stage-pill-salting:
    backgroundColor: "{colors.salting-bg}"
    textColor: "{colors.salting-ink}"
    rounded: "{rounded.pill}"
    padding: "4px 8px"
  stage-pill-drying:
    backgroundColor: "{colors.drying-bg}"
    textColor: "{colors.drying-ink}"
    rounded: "{rounded.pill}"
    padding: "4px 8px"
  action-tile-late:
    backgroundColor: "{colors.late-bg}"
    textColor: "{colors.late-ink}"
    rounded: "{rounded.tile}"
    padding: "12px"
  action-tile-today:
    backgroundColor: "{colors.today-bg}"
    textColor: "{colors.today-ink}"
    rounded: "{rounded.tile}"
    padding: "12px"
  action-tile-target:
    backgroundColor: "{colors.target-bg}"
    textColor: "{colors.target-ink}"
    rounded: "{rounded.tile}"
    padding: "12px"
---

# Design System: Charcut' Tracker

## Overview

**Creative North Star: "Le carnet du saloir"**

L'app se lit comme un carnet de bord tenu à côté du saloir : un papier chaud (parchemin), des encres brun foncé, du noyer pour les gestes à faire. Rien n'est décoratif ; la couleur vive est réservée à l'urgence (pesée du jour, retard, objectif atteint). Tout est pensé pour une main sur le téléphone, debout devant les pièces.

La densité est moyenne : des cartes blanches empilées sur fond parchemin, des chiffres gros et gras (poids, pourcentage de perte), des libellés courts au-dessus des champs. Les emojis tiennent le rôle d'icônes dans les titres et les boutons ; il n'y a pas de bibliothèque d'icônes.

**Key Characteristics:**
- Fond parchemin chaud, cartes blanches, en-tête espresso.
- Un seul brun d'action (noyer) pour tous les boutons principaux.
- Codes d'urgence ambre / rouge / vert, toujours en trio fond pâle + bordure + encre foncée.
- Typo système, poids forts (700 à 850) pour les chiffres et titres.
- Emojis en tête de chaque titre et action.

## Colors

Une palette de terre et de cave : bruns chauds pour la structure, couleurs d'état pâles pour l'urgence.

### Primary
- **Noyer** (walnut) : fond de tous les boutons principaux et des onglets inactifs. C'est la couleur du « je fais quelque chose ».
- **Espresso** (espresso) : en-tête de l'app, onglet actif, couleur de thème du navigateur.

### Secondary
- **Ambre de salaison** (cure-amber) : teinte des encarts d'information, fond crème (notice-cream) cerclé de notice-stroke.
- **Vert de séchage** (drying-green) : barre de progression vers l'objectif de perte et courbe du graphique.

### Neutral
- **Parchemin** (parchment) : fond de page.
- **Blanc carte** (surface) : cartes et champs.
- **Puits à chiffres** (metric-well, surface-warm) : petites cases de mesures et tuiles calmes.
- **Sable** (sand) : boutons secondaires, badges, compteurs.
- **Encre** (ink, ink-soft) : texte ; **Grisé** (muted) : textes d'aide et métadonnées.
- **Filet** (hairline, field-stroke) : bordures de cartes, tableaux et champs.

### État (urgence et étape)
- **Aujourd'hui** : today-bg / today-stroke / today-ink.
- **En retard** : late-bg / late-stroke / late-ink ; cartes en retard cerclées overdue-red, prioritaires cerclées priority-orange.
- **Objectif atteint** : target-bg / target-stroke / target-ink.
- **Étape** : pastille salaison (salting-bg / salting-ink), séchage (drying-bg / drying-ink), terminée en gris.
- **Toast** : vert forêt (toast-forest) sur texte blanc.

### Named Rules
**La règle de l'urgence seule.** Les couleurs vives (ambre, rouge, vert pâle) ne servent qu'à dire « à faire aujourd'hui », « en retard » ou « objectif atteint ». Jamais pour décorer.

**La règle du trio.** Un état s'exprime toujours par fond pâle + bordure moyenne + encre foncée de la même teinte, jamais par du texte coloré sur blanc seul.

## Typography

**Police unique :** pile système (system-ui, -apple-system, Segoe UI, sans-serif).

**Character :** une typo d'outil, familière sur chaque téléphone ; la hiérarchie vient du poids et de la taille, pas d'une police de marque.

### Hierarchy
- **Display** (700, 26px, 22px sous 600px) : titre de l'app dans l'en-tête.
- **Headline** (800, 28px ; 24px dans les cases de mesures, 21px sur mobile) : chiffres clés, poids et pourcentages.
- **Title** (800, 17px) : nom d'une pièce sur sa carte ; titres de cartes en h2 navigateur.
- **Body** (400, 16px) : texte courant et champs.
- **Field label** (650, 13px) : libellés au-dessus des champs.
- **Caption** (400, 12px) : badges, pastilles, légendes de mesures.
- **Status label** (850, 11px, 0.04em, MAJUSCULES) : « EN RETARD », « AUJOURD'HUI » en tête des tuiles d'action.

### Named Rules
**La règle du chiffre gras.** Un poids ou un pourcentage s'affiche toujours plus gros et plus gras que son libellé, qui passe dessous en grisé.

## Layout

Une colonne centrée de 1100px max, marges de 18px (10px sous 600px). Les cartes s'empilent avec 14px d'écart. Le tableau de bord passe de 3 colonnes de pièces à 2 sous 900px, puis 1 sous 600px. Les cases de mesures restent en 2 colonnes même sur téléphone. Sous 600px, les groupes de boutons passent en colonne et les tableaux défilent horizontalement. Les onglets défilent horizontalement sans retour à la ligne. Rythme d'espacement : 8, 10, 14, 18px.

## Elevation & Depth

Profondeur légère et ambiante : les cartes flottent à peine au-dessus du parchemin, l'urgence se montre par une bordure, pas par une ombre plus forte.

### Shadow Vocabulary
- **Carte** (`0 2px 10px #0001`) : toutes les cartes blanches.
- **Carte de pièce** (`0 2px 8px #0000000a`) : cartes du tableau de bord.
- **Survol de tuile** (`0 3px 10px #0000001a` + `translateY(-1px)`) : tuiles d'action cliquables.
- **Toast** (`0 8px 30px rgba(0,0,0,.22)`) : seul élément vraiment surélevé.

## Shapes

Des coins doux partout, de plus en plus ronds avec la taille : 6px pour les encarts, 9px pour boutons et champs, 11 à 12px pour tuiles et cases, 16px pour les cartes (13px sur mobile), pilules entièrement arrondies pour étapes et badges. Les encarts d'info sont teintés et entièrement cerclés (1px) : pas de filet latéral.

## Components

### Buttons
- **Shape :** coins doux (9px), pleine largeur par défaut, 12px au-dessus, 44px de haut minimum.
- **Primary :** noyer, texte blanc, gras 700. Pas de bordure.
- **Secondary :** sable, encre douce. Pour annuler, export, import.
- **Ghost :** contour field-stroke, texte noyer. Pour une action importante mais pas principale (« Terminer la pièce… »).
- **Danger :** blanc cerclé late-stroke, encre « en retard ». Réservé à la zone sensible.
- **Une seule action principale (noyer) par écran.**
- **Libellés :** emoji + verbe (« 💾 Enregistrer une pesée »).

### Chips
- **Pastille d'étape :** pilule 12px, couleur de l'étape (salaison, séchage, terminée).
- **Badge :** pilule sable 12px (type de pièce, compteurs).
- **Repère de cible :** pilule blanche cerclée de filet ; l'objectif retenu est cerclé de rouge.

### Cards / Containers
- **Corner Style :** 16px.
- **Background :** blanc sur parchemin.
- **Shadow Strategy :** ombre « Carte ».
- **Border :** aucune, sauf cartes de pièce (filet 1px, ou 2px orange / rouge selon l'urgence).
- **Internal Padding :** 16px (13px sur mobile).

### Inputs / Fields
- **Style :** blanc, filet 1px field-stroke, 9px, padding 10px, libellé 13px gras au-dessus.
- **Focus :** contour espresso de 2px décalé de 2px sur tout élément focalisable.
- **Erreur :** bordure danger-red, message en encre « en retard » sous le champ, focus sur le champ. Les nombres acceptent la virgule (`inputmode="decimal"`).

### Navigation
- **Barre d'onglets en bas (pouce) :** 4 entrées fixes (Tableau, Pièces, Recettes, ➕ Nouvelle), 52px de haut, au-dessus de la zone sûre de l'iPhone. L'onglet actif est sable à encre espresso avec `aria-current="page"` ; « Nouvelle » est l'action noyer. À partir de 900px, la barre remonte sous l'en-tête.
- **En-tête :** titre, version lisible, et pastille d'état des données (synchro, attente, hors ligne, export à faire) qui ouvre l'écran « Données et sauvegarde ».
- **Fiche :** en-tête collant « ‹ Retour » + nom de la pièce + pastille d'étape.
- Sécurité et Données sont des liens en bas du tableau de bord.

### Tuile d'action (signature)
Tuile cliquable du tableau de bord : statut en majuscules 11px, nom de la pièce en gras, action à faire, date en petit, chevron « › » à droite. Couleur selon l'urgence (règle du trio). Elle ouvre la fiche de la pièce.

### Ligne de pièce
Bouton pleine largeur, blanc cerclé de filet : nom en gras, pastille d'étape et prochaine échéance relative (« pesée dans 3 j »), chiffre clé à droite (perte en %, poids, ou résultat), barre de progression vers l'objectif en séchage. Bordure de la couleur d'urgence si besoin. Sert au tableau de bord (« À venir ») et à la liste des pièces.

### Action du moment
Bloc cerclé de noyer (2px) qui porte la seule action principale de la fiche : sortie de salaison ou pesée.

### Carte de résultat
Pièce terminée : bloc vert (trio objectif) avec perte, durée de séchage et totale, note en étoiles, avis, puis « 🔁 Refaire cette pièce ».

### Historique des pesées
Lignes touchables (étape, date, poids, perte) qui ouvrent la correction. Étapes : 🧂 Mise en sel, 🌬️ P0, ⚖️ Pesée, ✅ Pesée finale.

### Dialogues et toasts
Dialogue natif `<dialog>` pour confirmer et saisir (jamais `alert()`/`confirm()`). Toast vert forêt au-dessus de la barre d'onglets, 4 s, ou 10 s avec « Annuler » pour toute suppression ou import.

### Cases de mesures
Grille 2 colonnes de puits clairs : grand chiffre gras, libellé grisé dessous (ou au-dessus en petit sur les cartes de pièce).

## Do's and Don'ts

### Do:
- **Do** utiliser le noyer pour toute action principale et le sable pour les actions secondaires.
- **Do** placer un emoji en tête des titres de section et des boutons d'action.
- **Do** exprimer chaque urgence avec la règle du trio (fond pâle, bordure, encre foncée).
- **Do** garder les boutons en pleine largeur et empilés sur téléphone.
- **Do** afficher les poids en grammes et les pertes en % en gros chiffres gras.

### Don't:
- **Don't** utiliser rouge, ambre ou vert pâle pour autre chose qu'un état de pièce.
- **Don't** ajouter une police web ou une bibliothèque d'icônes : pile système et emojis seulement.
- **Don't** renforcer l'ombre pour signaler l'urgence : c'est le rôle de la bordure.
- **Don't** utiliser `alert()` ou `confirm()`, ni de cible tactile de moins de 44px.
- **Don't** supprimer ou écraser des données sans « Annuler » pendant 10 s.
