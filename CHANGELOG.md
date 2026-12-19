# Journal des changements — ALLEZ

## Vidéos plus courtes (19/12/2026)

- Dead bug : clip de 15 s (Experience Life) au lieu de 1:13 ; bird dog : clip de 26 s (NASM) au lieu de 1:24. Studio, vue de profil, sans discours.
- Gardés après comparaison : tirage vertical et Arnold press MuscleWiki (clips courts trouvés moins clairs), hollow body, 90/90 et oiseau câble (clips courts moins fidèles à la version du programme).

## Séance « sans réfléchir » et finitions (19/12/2026)

- Séance : la barre du bas propose « ▶ COMMENCER » (mode focus) tant qu'aucune série n'est cochée, puis « SAUVEGARDER ».
- Première fois sur un exercice : charge de départ préremplie (bas de la fourchette indiquée) et, au bloc 1, répétitions au haut de la fourchette, comme le dit la consigne du bloc.
- Mode focus : RIR visé affiché (« vise 3 ») et bouton cible entouré ; pendant le repos, « ENSUITE · série 2 : 12 reps × 40 kg » ou le prochain exercice.
- Tableau de bord : libellés de la séance rapide dans des zones de tap de 44 px ; menu latéral fermé inactif sur mobile (n'était pas visible mais restait atteignable au clavier).
- Vérifié : 94 tests Node ; séance du jeudi complète au navigateur (37 taps pour 20 séries, sauvegarde, 0 erreur) ; etats.js 181 contrôles 0 constat ; rogne.js 0 élément rogné ; phase6 OK.

## Contenu privé automatique (19/12/2026)

- Plus de réimport du fichier privé à chaque mise à jour : il est publié chiffré (`data/prive.enc.json`, AES-GCM 256) et l'appli le déchiffre seule, avec la clé reçue lors d'un dernier import.
- `outils/chiffre-prive.js`, lancé par `publier-v2.cmd` ; `ALLEZ.syncPrive()` dans `core.js` ; un import sans clé garde la clé déjà présente.
- Vérifié : 94 tests Node ; navigateur : 87 blocs récupérés et identiques au fichier privé, pas de nouveau déchiffrement si la version n'a pas changé, 0 erreur.

## Vidéos : exercices restants (17/12/2026, branche `videos-complement`)

- 6 vidéos de plus, absentes de la chaîne MuscleWiki : dead bug, bird dog et hollow body (Hinge Health, kinés), vacuum à quatre pattes (Rehab My Patient), respiration 90/90 pieds au mur (Zack Henderson), oiseau câble penché (Renaissance Periodization, main libre en appui sur la machine). Le crédit affiche la chaîne de chaque vidéo.
- Toujours sans vidéo : crunch câble (les démonstrations arrondissent le bas du dos sous charge).
- Séance : boutons ▶ dans le bandeau d'échauffement (respiration 90/90, band pull-apart, face pull).
- Vérifié : 89 tests Node ; navigateur : 8 boutons le jeudi, 3 à l'échauffement, 28 fiches avec vidéo, 0 erreur.

## Vidéos de démonstration MuscleWiki (17/12/2026, branche `videos-musclewiki`)

Objectif : voir chaque exercice exécuté parfaitement, sans quitter l'appli, et savoir d'un coup d'œil quoi faire et quoi éviter.

- `data/videos.js` (nouveau, source unique) : 22 vidéos de la chaîne YouTube officielle de MuscleWiki, choisies exercice par exercice (intégration autorisée vérifiée, mouvement contrôlé sur des images de la vidéo). Lecture dans la page par le lecteur intégré `youtube-nocookie`, chargé seulement au tap ; vidéos courtes en boucle, vidéos commentées démarrées à la démonstration (tirage vertical 1:50, Arnold 0:28). Hors ligne : message, la fiche reste utilisable.
- « Ta version » sous chaque vidéo : 3 ✅ à faire et 2 ❌ à éviter au plus, tirés des fiches, plus l'écart avec la vidéo quand il existe (barre EZ / barre droite, prise large, poulies hautes, kettlebell, haltère au lieu du câble…).
- Sans vidéo, volontairement : crunch câble (la vidéo arrondit le bas du dos sous charge, contraire au programme), oiseau câble penché ; absents de la chaîne : dead bug, bird dog, hollow body, vacuum, respiration 90/90 (animation conservée).
- Où : en tête de chaque fiche (Exercices, remplace la recherche YouTube), en tête de la fenêtre d'exercice de l'accueil, et dans la Séance : bouton « ▶ Voir le mouvement » sur chaque exercice et en mode focus (fenêtre au-dessus du mode focus, Échap ou Fermer arrête la vidéo).
- Fichier privé : 13 notes courtes « Pour toi » (côté à commencer, dos, côtes basses) → à réimporter.
- Vérifié : 88 tests Node ; `phase6.js` 21/21 ; `etats.js`, `rogne.js`, `colonnes.js` : mêmes constats qu'avant, aucun nouveau ; axe-core et cibles tactiles sur la fiche, la fenêtre de l'accueil, la Séance et la fenêtre vidéo : 0.

## Relecture cohérence et wording (22/11/2026, branche `relecture-coherence`)

Lecture intégrale du texte (pages rendues avec le profil privé, chaînes JavaScript, `data/*.js`, fichier privé), confrontée au modèle (`ALLEZ.PROGRAM`, `GOALS`, `NUTRITION`, `SUPPLEMENTS`), puis correcteur orthographique (Hunspell fr) et contrôles typographiques.

### Programme (`data/programme.js`)
- Tractions : « 5-8, arrêt à 1-2 reps de l'échec » codé dans les répétitions contredisait le RIR du bloc (3 au bloc 1, 4+ en deload) → « 5-8 », le RIR vient du bloc ; repère « élastique, ou tirage vertical 40-45 kg » (au lieu de « élastique ou 40-45 kg »).
- Ping-pong : « repos du haut du corps » → « pas de musculation » (le bras de frappe et l'épaule travaillent).
- Élévations latérales : charges en « kg/main » comme les autres exercices aux haltères ; extension overhead : bloc 3 à 16 × 12 (la séance prescrit 3 × 12, pas 10) ; curl concentré : « Biceps (isolation) » au lieu de « pic » (la forme du pic est génétique).

### Contradictions entre pages
- Taille : plus de « taille fine grâce au core » ni de « taille naturellement fine » face à un tour de taille à réduire → hanches étroites et ossature fine ; la baisse vient du gras et des côtes basses.
- Caféine : « 3 à 6 mg/kg, un café suffit » (Hygiène de vie) contre « ≤ 200 mg » (Nutrition) → environ 3 mg/kg (≈ 200 mg), repère EFSA 2015 ajouté aux sources.
- Ping-pong pendant le club : « 30 à 60 g de glucides par heure » alors que le plan donne 2 bananes → reformulé.
- Posture : « jamais plat lourd » contre « aucun interdit, juste un ordre de priorité » → « le plat lourd n'est pas prioritaire » ; vacuum : 10-20 s au début (comme la fiche et la routine).
- Remise de service : plus de « remets court » qui contredisait « joue long, c'est ta force ».
- Progression : le nombre de séries change aussi d'un bloc à l'autre ; badge de taille aligné sur l'objectif de l'année (−1,5 cm) ; M4 : la taille baisse « encore un peu ».
- Sac de sport : le shaker de whey (comme dans Nutrition) au lieu de la créatine ; cuisine du dimanche : 3 jours au frigo, le reste au congélateur.
- Check-list Hygiène de vie : compléments d'avant séance ajoutés (créatine, collagène).

### Exactitude
- Fiches : élévations latérales (erreur « paumes en supination » corrigée par une consigne sur la rotation interne ; pause en haut, pas en bas, comme le tempo) ; rowing câble prise large (mains plus larges que les épaules, coudes écartés à hauteur du bas de la poitrine) ; rowing haltère (« vers l'épaule » sollicite le haut du dos, pas les biceps) ; formulations exagérées retirées (« ça ne sert à rien », « corriger la cyphose »).
- Recette 11 : « trois sources de protéines… dont les haricots verts » → deux (thon, œufs).
- Nutrition : « Skyr nature » (le fromage blanc 0 % n'a pas 11 g de protéines) ; lipides « au moins 20 % des calories ».

### Français et typographie
- Accords (« le tour de taille… il baisse », « le grand dorsal donne »), « décongélation », « Œuf », « inversé », « pour ne pas », « topspinner », « joueur à picots », « service imparable ».
- Anglicismes : stretch, lats, delts, core, Check Posture, lat pulldown, Timeline, Journaling, Notifs, snooze, stack, Prep, Pull-ups, Infraspinatus/teres, SCM, rectus.
- Casse et cohérence : « Tes 6 compléments, par ordre d'importance », « À éviter », « Courbes de force », « tableau de bord », « jours de repos », pieds de page, « 160 g », libellés du profil ; noms d'ingrédients (« Tahini », « Wakamé », « Féta ») via `_prive/gen/gen_recettes_js.js`.

### Fichier privé
- 33 corrections (fiches, posture, analyse, règles du dos) : à réimporter (Profil → Importer mon fichier privé).

### Revérification (même jour)
- 63 constats contrôlés un par un par script : chaque texte fautif existait dans la version en ligne (`f8fad7e`) et la correction est présente ; l'autre moitié de chaque contradiction aussi.
- Valeurs vérifiées : Ciqual 2025 (fromage blanc 0 % : 7,2 g de protéines ; haricots verts cuits : 2 g ; banane : 19,7 g de glucides), page caféine de l'EFSA (dose unique ≤ 200 mg ≈ 3 mg/kg, 400 mg/jour), historique git (« 40-45 kg » = alternative au tirage vertical depuis la v63).
- Trouvé en plus : manifeste de l'appli (« Recomposition » → « Prise de masse lente », raccourci « Dashboard » → « Tableau de bord », « Logbook »), « dashboard » sur Projection (sans date de départ), casse des titres d'onglets, « lats/delts » restants dans l'analyse.

### Vérifié
- 81 tests Node ; `phase6.js` 21/21 (132 liens internes) ; `etats.js`, `rogne.js`, `colonnes.js` : mêmes constats qu'avant (cible de 14 px dans la modale Séance rapide, 17 éléments rognés sur le tableau de bord), aucun nouveau.

## Relecture du texte (21/11/2026, branche `wording-final`)

Relecture de tout le texte affiché (16 pages avec le profil réel, 50 recettes dépliées, 29 fiches), puis double vérification dans les sources.

### Erreurs corrigées
- Fautes : « ciselés », « dorent » (recettes 8 et 17), « les détails techniques » (recette 20), « s'ils avancent » (2 fiches de curl), « Séances au total » (Séance), « pt » au singulier dans le tracker (code + fichier privé).
- Recettes : riz tiède (et non froid) pour le chirashi ; galette à 2 œufs comme dans les ingrédients ; repos du poulet de 3 à 5 min (recette 6) ; durées du pad thaï et du tikka avec le trempage et la marinade.
- Historique des mesures : virgule décimale et espace avant « : ».
- Bloc 1 : « RIR 3 partout (face pull : 2-3) » ; bloc 3 : même charge et plus de répétitions aux haltères quand le palier est trop grand ; programme imprimable : double progression valable dans tous les blocs.
- Tour de taille : plus de « taille stable » qui contredit l'objectif de −1,5 cm (Nutrition, Projection, fichier privé).
- Respiration 90/90 ajoutée à la routine du soir (Posture), comme indiqué dans son dosage.
- Analyse : « tour de taille 85 cm », « fichier privé » ; fichier privé : « antagonistes des pectoraux ».
- Hygiène de vie : noradrénaline +530 % (Šrámek 2000), moment de la caféine affiché.

### Harmonisation
- Eau de la créatine : « 0,5 à 1 kg » partout ; deltoïde « latéral » partout ; poussette revers « bas, de préférence long » (ping-pong).
- Typographie : espace avant %, unités et « n° » ; « s » au lieu de « sec » ; guillemets « » ; « non négociable », « quelques pour cent », « jours de repos » ; titres de sections à la française (majuscule au premier mot seulement) ; anglicismes des fiches (« série », « prise neutre », « court-circuite »).
- `data/recettes.js` régénéré : passe typographique ajoutée à `_prive/gen/gen_recettes_js.js` (titre « Cottage Cheese · Fruits Rouges · Granola », « 1 dose » de whey).

### Vérifié
- 81 tests Node ; `phase6.js` 21/21 ; `etats.js` et `rogne.js` : mêmes constats qu'avant la relecture (cible de 14 px dans la modale Séance rapide, 17 éléments rognés sur le tableau de bord), aucun nouveau.

## Rendu final : relecture complète, cohérence et mobile (branche `rendu-final`)

Relecture de tout le projet : données, texte affiché des 16 pages avec le profil réel, plan du jour, 50 recettes, notes privées. Contrôles étendus à tous les états (jour de séance, mode focus, historique, fiches et fenêtres ouvertes, contenu privé affiché).

### Données
- `data/programme.js` : 6 tempos alignés sur la pause décrite dans la fiche (rowing haltère, tractions, band pull-apart, Pallof, oiseau câble, crunch câble) ; repères de charge aux haltères conformes aux paliers du matériel (plus de 11 ni de 13 kg) ; tractions à l'élastique sur le cycle 1 (au poids du corps vers le 5e-6e mois, comme la projection) ; repères au poids du corps sans nombre de séries (il dépend du bloc).
- `core.js` : fourchettes à 5 ans cohérentes entre elles (le poids découle de la masse maigre et de la masse grasse).
- `data/fiches.js` : durées contradictoires dans une même fiche (oiseau, élévations câble, extension overhead, vacuum), « 3 séries/bras » du curl concentré, position de descente du développé militaire, animation dédiée à la respiration 90/90, libellés d'animation en français, typographie (« 3 s », espace avant les deux-points).
- `data/repas.js` : notes sans chiffre ni heure en dur, café 45 à 60 min avant (comme Hygiène de vie), verre d'eau du réveil à 300 ml (comme le tableau d'hydratation).
- `data/recettes.js` : 4 notes reformulées, quinoa cuit ~170 g.

### Pages
- Recettes : 9 pieds de fiche affichaient un nombre de protéines écrit en dur et faux → lus dans les données ; étiquettes en français (le tirage « Surprends-moi » s'appuie dessus) ; allégation sur le miso et chiffre inventé retirés.
- Nutrition : « Quatre journées types », formule « ≈ », aliments prioritaires lus dans les tables (avocat 20,6 g), note « Lire le total » (pourquoi protéines et glucides du plan diffèrent de la cible), bilan du 1er mois (eau de la créatine), prix à virgule, titres identiques aux fiches.
- Tableau de bord : hydratation alignée sur la page Nutrition (2 à 2,5 L, 2,5 à 3 L les jours d'effort), ping-pong « mardi et vendredi », jours de ping-pong visibles dans la semaine en cours, libellés français.
- Accueil : plan du jour relu (coucher avancé la veille d'une séance du matin, mêmes repères que les autres pages), phrase finale calée sur la date de départ, calories des jours de ping-pong.
- Progression, projection : « biceps contracté » partout, année 2 = prise de masse lente poursuivie, titres français.
- Posture : contradictions levées (position de sommeil, chin tuck, durées des étirements, fréquences des exercices, règle du côté faible : même nombre de répétitions), exercices hors programme marqués « bonus, jours de repos ».
- Ping-pong et raquettes : chiffres de saison recalculés (29 points perdus contre les 600, soit les quatre cinquièmes), objectif 750 points, 2 soirées de club et 3 thèmes, « 11 critères sur 14 ».
- Programme imprimable : pieds « Section n/8 » (une section peut dépasser une feuille A4), blocs non coupés à l'impression.

### Mobile et accessibilité
- Contenu rogné à droite (masqué par `overflow-x:hidden`, donc invisible pour le contrôle de débordement) : en-tête de Nutrition, bloc « série » de Progression, cartes du tableau de bord, phrase « Solution » de Nutrition, pastille de l'analyse. Colonnes `minmax(0, 1fr)`, rangées de 7 cases adaptées à la largeur.
- Contraste AA et cibles ≥ 44 px dans les états jamais contrôlés : carnet un jour de séance, historique, courbes, plan du jour, fiches ouvertes, contenu privé (analyse, posture, programme). 121 constats → 0.
- Fenêtres « séance rapide » et « mode focus » déclarées comme boîtes de dialogue, champs reliés à leur étiquette.

### Vérification
- 81 tests Node, dont `tests/rendu-final.test.js` (tempo et fiche, paliers d'haltères, fourchettes à 5 ans, recettes liées aux données, franglais, phrases en conteneur flex).
- `_prive/tests/` : `etats.js` (axe-core, cibles, erreurs console dans 5 états × interactions), `rogne.js` (contenu rogné à 360, 390 et 412 px), `colonnes.js` (phrases coupées en colonnes). À relancer avant chaque publication, en plus de `phase6.js`.

## Ping-pong D3 / 650 pts, recettes, barre du haut (branche `prise-lente`)

- `pingpong.html` : D3, 650 points, saison 2026-27 (14 V – 11 D) présentée par tranche de classement adverse, sans nom d'adversaire ; 6 conseils pour passer de 650 à 800 ; repères 550-600 → 600-700. `fiche-raquette-pingpong.html` : niveau à jour, nom du club retiré. Les 25 matchs (avec noms) vivent dans le fichier privé et arrivent dans le tracker à l'import.
- `recettes.html` : « Surprends-moi » atteint la bonne recette (fiches en `content-visibility:auto` rendues avant le saut, `goToRecipe`, aussi pour les pastilles et `#rNN`), bulle au-dessus de la barre d'onglets, « Ta collation », type de journée lu dans `ALLEZ.NUTRITION.dayKind` (charge `data/programme.js`).
- Mobile, profil renseigné : le haut du bandeau d'en-tête de pingpong, posture et lifestyle passait sous la barre fixe (48 px < 64 px) → 88 px, 48 px quand un bandeau est affiché.

## Prise de masse lente : objectif ~73 kg à 1 an (branche `prise-lente`)

- `core.js` MODEL : poids +3 kg sur 12 mois (~+0,25 kg/mois), masse maigre +3,5 à +4,5 kg, taille −1,5 cm. La masse grasse projetée n'est plus une série à part : elle est déduite (1 − maigre / poids), donc toujours cohérente. Horizon 2 ans : +5 à +7 kg.
- `data/nutrition.js` : muscu = dépense + 10 %, ping-pong = dépense, repos = dépense − 3 % → moyenne ≈ dépense + 80 kcal/j.
- `data/repas.js` : portions recalées à ±1 % des nouvelles cibles (miel et patate douce Lun-Jeu, patate douce samedi, riz du dîner ping-pong, riz et huile au repos).
- Textes : « recomposition » → « prise de masse lente » sur toutes les pages ; règles d'ajustement mensuel réécrites (cible +0,2 à +0,4 kg/mois, taille stable).

## Mesures réelles, tempos et ping-pong 2×/semaine (branche `mesures-reelles`)

### Nutrition : 3 types de journées
- `data/nutrition.js` : dépense calculée jour par jour = métabolisme de base × 1,4 (journée de bureau, FAO/WHO/UNU 2004) + coût net de l'activité (Compendium 2011 : musculation 3,5 MET × 1,25 h, code 02054 ; tennis de table 4 MET × 2,5 h, code 15660). Cibles : muscu = dépense + 4 %, ping-pong = dépense − 4 %, repos = dépense − 10 %. `delta` = écart à la dépense du jour. Nouveaux : `pingpong`, `dayKind(jour)`, `forDay(jour)`.
- Ping-pong le mardi et le vendredi (`OTHER_DAYS`), 2 h 30 au club.
- `data/repas.js` : 4ᵉ journée « Ping-pong », calée sur le début du club (horaire privé D) ; plans Lun-Jeu et Repos recalés à ≤ 2 % de leur cible (miel, patate douce, huile du dîner). Ce fichier est maintenu à la main : `_prive/gen/gen_repas.py` est périmé.
- Pages : nutrition (cartes, formule, onglet du plan), programme imprimable (8 pages, journée ping-pong), tableau de bord (cible du jour), accueil (mardi et vendredi), progression, profil (horaire du club).

### Mesures réelles et tempos
- Contenu privé : les chiffres liés au profil (poids, masse grasse, masse maigre, objectifs à 1, 2 et 5 ans, kcal, protéines, séries par semaine) sont calculés. `core.js` accepte `data-az` dans le contenu privé (chemins sur liste blanche, écriture en `textContent`).
- Tempos notés dans un seul format : phase freinée · pause en étirement · phase d'effort · pause en contraction. 12 tempos alignés sur la pause décrite dans la fiche. Fiches Arnold (retour en 3 s) et oiseau (descente en 2 s) corrigées.

## v2 — phase 6 « Vérification » et publication (fusion dans `main`)

### Corrigé pendant la vérification
- `posture.html` : 4 dosages écrits en dur (rowing, incliné, dead bug, planche latérale) → lus dans `data/programme.js` ; Pallof press : dosage par défaut des données.
- `progression.html` : « +217 / −333 / ≈ −100 kcal » de l'ancien profil → calculés depuis le profil.
- Lien « Voir l'historique » du jour de repos (logbook) : ancre inexistante corrigée.
- Typographie : macros du plan repas « P : 11 g », 23 guillemets droits → « … » (posture, recettes, nutrition).
- `.gitignore` : dossiers photos désignés par un motif générique ; script de publication `publier-v2.cmd` ignoré.
- Service worker `allez-v70`.

### Vérifié (preuves dans le récapitulatif de fin de phase)
- 72 tests Node, dont `tests/verification.test.js` : grep anti-duplication (programme, cibles, recettes, compléments, plan repas définis seulement dans `data/`) et grep de confidentialité sur tout ce qui est publié.
- `_prive/tests/phase6.js` 21/21 : 64 rendus sans erreur console ni débordement, 131 liens internes et ancres sans erreur, 16/16 pages hors ligne avec polices, scénario complet (date de départ → PUSH → onglet fermé → reprise → validation → tableau de bord, série, records → export → vidage → import identique), migration des 3 anciens formats.
- Phases 3, 4, 5 rejouées (33/33, 33/33, 30/30), axe-core 0 violation, cibles tactiles conformes.
- Lighthouse mobile complet, 16 pages, avant/après (voir le tableau du §14 d'AUDIT.md) : après = Performance 96 à 100, Accessibilité 100, Bonnes pratiques 96 à 100.

### Publication
- `publier-v2.cmd` (racine du clone) remplace `publier.cmd` : publie depuis le clone, `data/` et `assets/` compris, jamais depuis OneDrive. Procédure dans `CLAUDE.md`.

## v2 — phase 5 « Interface, accessibilité, performance, service worker » (branche `refonte-v2`, non publiée)

### Navigation unique, en français
- `ALLEZ.NAV` (core.js) : **Accueil · Séance · Nutrition · Progrès · Plus**. Barre du haut sur ordinateur, barre d'onglets en bas sur mobile, panneau « Plus » (10 pages, regroupées) : fenêtre modale, focus géré, Échap, tabulation contenue.
- Les 16 menus écrits en dur (barres, hamburgers, barre latérale du tableau de bord, barre du programme) sont remplacés par un conteneur vide rempli par core.js. Sous-pages raquette rattachées à Ping-pong.
- Libellés français : « Tableau de bord », « Carnet de séance », « Hygiène de vie », « onglet Séance » au lieu de logbook/dashboard/lifestyle.

### Accessibilité
- Chaque page : lien « Aller au contenu », un seul `<main id="contenu">`, un `h1`, titres sans saut de niveau (pingpong, nutrition, progression, programme), modales nommées (accueil), zones défilantes atteignables au clavier.
- **Contraste WCAG AA** : axe-core passe de 1 137 nœuds en échec à **0** sur les 16 pages. Texte or sur fond clair → or foncé `#8a5800`, texte sur fond or → nuit `#0b1020`, gris éclaircis foncés, badges « verrouillés » sans transparence, étiquettes de catégorie (Push, Core) assombries.
- **Cibles tactiles ≥ 44 px** : 418 → 5 (les 5 restantes sont des citations dans une phrase, exemptées par WCAG 2.5.8). Boutons du mode focus portés à 44 px.
- `prefers-reduced-motion` : règle globale dans `base.css` (pages sans règle comprises), compteurs animés affichés directement.
- `onclick` / `onchange` en ligne (58) et propriétés `.onclick =` (6) → délégation `data-action` + `ALLEZ.actions`. Éléments `role="button"` activables au clavier.
- `alert()` supprimés (notifications), `confirm()` non destructifs → fenêtre maison ; `confirm()` natif gardé pour les 4 actions destructrices (supprimer une séance, effacer les séances rapides, remplacer des séries cochées, changer de séance).
- Données saisies (notes de séance, adversaires de ping-pong) affichées avec `textContent`.

### Performance
- **Polices hébergées** (Inter 400-800, Bebas Neue, licence OFL, `assets/fonts/`) : plus de Google Fonts, rendu identique hors ligne. La version variable d'Inter a été écartée : son rendu coûtait plusieurs secondes sur processeur lent.
- Bandeaux (profil, sauvegarde) placés avant le premier affichage : plus de décalage de mise en page (CLS accueil 0,239 → 0, recettes 0,209 → 0).
- Exercices : le corps des 29 fiches (6 onglets, schémas) est construit à la première ouverture (6 200 → 1 330 nœuds au chargement). Recettes : fiches remplies à l'approche de l'écran, filtre « Protéines+ » lu dans les données. `content-visibility` sur les blocs longs (recettes, ping-pong).

### Service worker
- **Stale-while-revalidate** pour tous les fichiers locaux (pages, scripts, styles, données) : réponse immédiate du cache, mise à jour en arrière-plan.
- **Bandeau « Nouvelle version disponible »** : la nouvelle version attend l'accord (« Mettre à jour » → `SKIP_WAITING` → rechargement). Enregistrement centralisé dans core.js, après `load`. Correction en cours de phase : la première installation ne recharge plus la page.
- Cache `allez-v69`, polices en précache.

### Minuteur (iPhone)
- Un minuteur web ne peut pas sonner écran verrouillé sans serveur de notifications. L'écran reste allumé pendant le repos (Wake Lock, aussi hors mode focus), et si l'appli revient au premier plan après la fin du repos, un message l'indique en plus du son.

### Inchangé, vérifié
- `programme.html` imprimable en A4 : barre, onglets et boutons masqués, 13 pages comme avant.

### Vérifié
- 68 tests Node (58 + 10 de `tests/ux.test.js`).
- Scénarios navigateur : phase 5 30/30 (navigation, clavier, hors ligne et polices, bandeau de mise à jour, stale-while-revalidate, installable, mouvements réduits, impression A4), phase 4 33/33, phase 3 33/33.
- axe-core (WCAG 2.1 A/AA + bonnes pratiques) : 0 violation sur les 16 pages. 32 rendus (mobile + bureau) : 0 erreur console, 0 débordement.

### Lighthouse mobile — mesure incomplète
Conditions : serveur local gzip (comme GitHub Pages), émulation mobile. Cette machine (Intel i5-10210U, indice Lighthouse ≈ 300) est elle-même dans la catégorie « mobile milieu de gamme » : la documentation Lighthouse prescrit alors un ralentissement CPU ×1 (le ×4 par défaut vise un ordinateur haut de gamme et y gonfle le TBT de plusieurs secondes, y compris sur l'ancienne version).
La série finale (avant/après, ×1 et ×4) a été **interrompue par manque de mémoire** de la machine après 9 pages « avant ». Chiffres disponibles (Performance · Accessibilité · Bonnes pratiques) :

| Page | Avant ×1 | Après ×1 |
|---|---|---|
| analyse | 72 · 95 · 100 | 98 · 100 · 100 ¹ |
| comparatif-raquettes | 94 · 100 · 100 | — |
| dashboard | 91 · 95 · 100 | 93 · 100 · 100 ¹ |
| exercices | 82 · 91 · 96 | 95 · 100 · 96 |
| fiche-raquette | 93 · 100 · 100 | — |
| index | 78 · 91 · 100 | 96 · 100 · 100 |
| lifestyle | 87 · 95 · 100 | 99 · 100 · 100 ¹ |
| logbook | 80 · 95 · 100 | — |
| nutrition | 91 · 95 · 100 | 94 · 100 · 100 ¹ |
| pingpong | — | 98 · 100 · 100 |
| recettes | — | 90 · 100 · 100 |
| posture, profil, programme, progression, projection | — | — |

¹ mesuré avant les deux derniers réglages (bandeaux avant le 1er affichage, piège de focus), qui ne peuvent que réduire le CLS.
Référence complète de la phase 1 (×4, sans gzip, 16 pages) : `_prive/tests/out/lh-avant/`. SEO à 50 partout : voulu (`noindex`).
**À refaire** : la série complète `LH_CPU=1 node lh.js …` sur les 16 pages avant/après, machine peu chargée.

## v2 — phase 4 « Logbook » (branche `refonte-v2`, non publiée)

Objectif : un logbook utilisable à une main en 30 secondes entre deux séries. Déjà en place avant la phase et non refait : séance du jour détectée, rattrapage, brouillon enregistré à chaque saisie, brouillon d'un autre jour récupérable, deload en semaine 13 (moitié des séries, charges × 0,6), record au 1RM d'Epley, colonne RIR, minuteur basé sur l'heure de fin.

### Charge suggérée (`data/programme.js` : `suggest`)
- « Dernière fois : 3×12 @ 14 kg, RIR 2 » (séries identiques regroupées, fourchette de RIR si elle varie).
- Règles, dans cet ordre : deload → charge × 0,6 ; **deux séances de suite sous le bas de la fourchette à la même charge → −10 %** ; toutes les séries au haut de la fourchette → + 1 palier, répétitions au bas de la fourchette ; sinon même charge. Les séries sont préremplies avec la charge suggérée.
- Palier selon le matériel (repère courant, à ajuster selon la salle) : haltères 1 kg jusqu'à 10 kg puis 2 kg, câble, machine et barre 2,5 kg.
- Les séances de deload ne servent plus de base : la reprise après la semaine 13 repart des charges d'avant (le deload n'est plus appliqué deux fois).

### Records
- 1RM estimé d'Epley et de Brzycki (Brzycki 1993, DOI 10.1080/07303084.1993.10606684), meilleur volume d'une séance (reps × kg), affichés sur chaque exercice et dans les courbes.
- Badge « Record » : 1RM ou volume battu, sur les séries **cochées** seulement (une ligne préremplie avec la charge suggérée ne déclenche plus de faux record).

### Substitution en un tap
- Bouton « ⇄ Remplacer » : les remplaçants du programme (`subs`), jamais un exercice déconseillé pour le bas du dos. Séries, repos et fourchette du créneau gardés ; fourchette du remplaçant si l'unité change (planche → dead bug).
- Conservée dans le brouillon, dans la séance sauvegardée (champ `remplace`, gardé par le journal et la sauvegarde) et dans l'historique (« ⇄ à la place de… ») ; courbe propre pour l'exercice de remplacement.

### Saisie et brouillon
- Mode focus : boutons − / + (répétitions, charge au palier) et puces RIR 0 à 4+ de 48 px. Valeurs préremplies : RIR puis « Série terminée » = 2 taps.
- Brouillon : identifiants d'exercices et substitutions enregistrés, relu par identifiant ; enregistré aussi à `pagehide` ; alerte visible si le stockage refuse l'écriture. Quitter l'appli après « Sauvegarder » ne recrée plus de brouillon (la séance réapparaissait le lendemain comme « non sauvegardée »).
- Minuteur : le contexte audio est créé au tap qui coche la série, puis réutilisé à la fin du repos (le son était créé hors geste et pouvait être bloqué). Vibration : Android seulement.
- Service worker `allez-v68`.

### Vérifié
- 58 tests Node (50 + 8 nouveaux ; un test de la phase 3 adapté : la logique de charge passe par `suggest`).
- Scénario navigateur phase 4 : 33/33 (suggestion, −10 %, records, substitution, rechargement en pleine séance, 2 taps, deload semaine 13, jour de repos, bureau). Phase 3 rejouée : 33/33 (scénario du record adapté : série cochée).
- 64 rendus (16 pages × mobile et bureau × sans profil et avec le profil privé) : 0 erreur console. Hors ligne : 19 pages servies par le cache `allez-v68` (seules les polices Google échouent, phase 5).

### Reste à faire (phase 5)
- Minuteur écran verrouillé sur iPhone (notification), polices hébergées, accessibilité, navigation, bandeau de mise à jour, procédure de publication.

## v2 — phase 3 « Corrections » (branche `refonte-v2`, non publiée)

Objectif : corriger les erreurs encore ouvertes de l'audit, sans publier.

### Compléments (décision du 12-11-2026)
- UnoCardio 1000 + D3 : **1 capsule par jour** (dose de l'étiquette) au lieu de 2. D3 Nutri&Co et ZMA retirés.
- Bilan de sécurité **au vert** : vitamine D 37 à 46 µg/j, zinc 21 à 22 mg/j, B6 ≤ 8,9 mg/j, magnésium 80 mg/j (limites EFSA 100 µg, 25 mg, 12 mg, 250 mg). L'ancien stack (vitamine D et zinc dépassés) reste rappelé.
- Ashwagandha : 300 mg au petit-déjeuner + 300 mg au dîner, avec un repas (schéma de Chandrasekhar 2012 et Wankhede 2015). Les compléments du soir se prennent avec le dîner : fin du créneau « 2 h après le dîner, sans laitage » (contrainte du ZMA).
- Pages mises à jour : nutrition (fiches, bilan, erreurs), plan repas (`data/repas.js`), accueil (plans du jour), lifestyle (checklist).

### Recettes
- `data/recettes.js` : **une seule liste d'ingrédients par recette** (lignes de la fiche + grammes comptés), valeurs pour 100 g tirées de Ciqual 2025, puis USDA FoodData Central, puis approximation signalée (ordre du §9.2 de l'audit). Calories et macros calculées, lipides affichés, poids « compté » sous chaque ingrédient.
- Avertissement « calories sous-estimées » retiré de `recettes.html` et du Top 50.
- Top 50 de `nutrition.html` lu dans les mêmes données ; les n° 01 à 03 étaient en double (ancienne copie supprimée).
- Notes du chef réécrites : retirés « anti-inflammatoires », probiotiques, antioxydants, IG des pâtes complètes, « créatine 0,7 g/100 g », leucine/mTOR, PDCAAS absolu, chiffres de macros en dur.
- Liste de courses : additionne les grammes par aliment (les quantités en unités différentes n'étaient plus ignorées), riz cuit converti en riz cru, lignes non pesées dans « à vérifier au placard », plus d'`alert()`.

### Lifestyle
- Chaque affirmation renvoie à une source (19 références avec DOI en bas de page) ou a été retirée : voix (« 20-30 % plus grave »), dopamine détox, pincée de sel, « c'est littéral », érections « objectives », houblon, notes « Impact ★★★★★ ».
- Caféine 3-6 mg/kg (Grgic 2020, Guest 2021) et sommeil (Drake 2013), alcool (Välimäki 1984, Parr 2014), froid (Šrámek 2000, Roberts 2015), graisses (Whittaker 2021, Anses 2011), eau (EFSA 2010).

### Logbook (audit §3)
- n° 1 : un brouillon d'un autre jour est mis de côté (`px_logbook_draft_prev`, inclus dans la sauvegarde) et proposé : « sauvegarder à sa date » ou « jeter ».
- n° 5 : record au 1RM estimé (Epley), plus seulement à la charge maximale.
- n° 6 : en deload, charges de la dernière séance × 0,6.
- n° 8 : charge de la série 1 recopiée sur les séries suivantes, charge de départ indiquée, colonne RIR saisie et sauvegardée, palier suggéré quand toutes les séries atteignent le haut de la fourchette.
- n° 17 : la courbe d'un exercice sans charge explique où lire la progression. n° 18 : page rechargée au retour si le jour a changé (logbook, accueil).

### Autres erreurs de l'audit
- Fiches d'exercices (§9.5) : 46 corrections (30° « environ », prise neutre au face pull, buste vertical au rowing câble, une seule charge de départ, chef long « le plus volumineux », dead bug et vacuum sans superlatif ni délai, crunch câble et oiseau penché signalés hors programme, côté de départ générique…).
- Tractions : « max » remplacé par 5-8 répétitions, arrêt à 1-2 de l'échec.
- Posture : position de sommeil, bras croisés, délais de 3 et 4-6 semaines, « seul exercice qui corrige » retirés.
- Accueil : « seul muscle qui élargit » corrigé (deltoïde médial et grand dorsal), « non négociable », ZMA.
- Hydratation : 2 à 2,5 L à boire (EFSA 2010) au lieu de 3-3,5 L ; « la créatine augmente les besoins en eau » retiré.
- `analyse.html` : menu qui débordait de 21 px en 1440 px.
- Service worker `allez-v67` (28 fichiers, dont `data/recettes.js`).

### Vérifié
- 50 tests Node (34 de départ, dont 2 réécrits pour le nouveau stack, + 16 nouveaux).
- 64 chargements navigateur (16 pages × mobile et bureau × sans profil et avec le profil privé) : 0 erreur console, 0 débordement.
- Scénario navigateur phase 3 : 33 vérifications sur 33 (brouillon, record, deload, RIR, recettes, courses, compléments). Hors ligne : recettes servies depuis le cache.

### Reste à faire (phase 5)
- Accessibilité (contraste de l'or, cibles tactiles, `<main>`, titres), polices hébergées, nouvelle navigation, bandeau de mise à jour du service worker, minuteur sur iPhone.
- Procédure de publication (voir `CLAUDE.md`).

## v2 — phase 2 « Fondations » (branche `refonte-v2`, non publiée)

Objectif : une seule source de données, un seul stockage des séances, aucune donnée personnelle dans le code publié.

### Données
- `core.js` : profil (`px_profile`), objectifs et projection calculés depuis le profil, journal unique des séances (`px_journal`) avec migration des trois anciennes clés sans perte ni doublon, sauvegarde et import validés, liaison des pages (`data-az`, `data-prive`).
- `data/programme.js` : programme (blocs, exercices à identifiant stable, séances, volume et durées calculés). Bloc 1 à environ 70 % des séries. Hollow body remplacé par la planche latérale.
- `data/fiches.js` : 29 fiches d'exercices, au tutoiement.
- `data/nutrition.js` : cibles calculées (Mifflin-St Jeor, protéines, lipides).
- `data/supplements.js` : produits, niveau de preuve A/B/C avec DOI, limites EFSA toutes sources, cumul et alertes.
- `data/repas.js` : plan repas de trois journées types, totaux calculés avec la table Ciqual 2025 (Anses).

### Pages
- Toutes les pages lisent `window.ALLEZ` : plus de copie du programme, des cibles ni des compléments dans le HTML.
- `profil.html` (nouvelle) : mesures de départ, date de départ, horaires, import du fichier privé, sauvegarde, stockage persistant.
- `nutrition.html` : bilan de sécurité des compléments (vitamine D et zinc au-dessus des limites avec le stack actuel, correction la plus simple proposée), valeurs des aliments recalées sur Ciqual.
- `posture.html` : guide posture générique ; `analyse.html` : diagnostic absent du code publié, affiché après import du fichier privé.
- `lifestyle.html` : promesses chiffrées sans source retirées (« +40 % de testostérone », « reset en 90 jours »).
- `pingpong.html` : pourcentages sans source retirés, date des matchs en heure locale ; le ping-pong ne compte plus comme séance de musculation.
- `noindex` sur toutes les pages. Service worker `allez-v66` : précache complet, adresse avec paramètre servie hors ligne.
- Retirés : `recettes2.html`, `generate-icons.html`.

### Confidentialité
- Aucune information médicale, mensuration, horaire ni nom de salle dans `MUSCULATION/`.
- Le contenu personnel vit dans un fichier privé hors dépôt, importé une fois par appareil (localStorage).

### Reste à faire (phases suivantes) — recettes, lifestyle et logbook faits en phase 3
- Accessibilité (contraste de l'or en texte, cibles tactiles, `<main>`), polices hébergées, nouvelle navigation.
- Procédure de publication à refaire avant toute mise en ligne (voir `CLAUDE.md`).

## v65 et avant
Voir l'historique git de `main`.
