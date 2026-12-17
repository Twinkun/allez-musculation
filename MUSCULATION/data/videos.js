/* ═══════════════════════════════════════════════════════════════════
   ALLEZ — data/videos.js · SOURCE UNIQUE des vidéos de démonstration
   Vidéos de la chaîne YouTube officielle de MuscleWiki (@musclewiki) et,
   quand MuscleWiki n'a pas l'exercice, de chaînes de kinés et de coachs
   reconnus (champ chaine). Lues dans l'appli par le lecteur intégré de
   YouTube (youtube-nocookie) : aucun fichier vidéo dans ce dépôt.
   Intégration autorisée vérifiée pour chaque id (oEmbed 200).
   ALLEZ.VIDEOS[key] : key = identifiant de l'exercice (data/programme.js)
     id     : identifiant YouTube · chaine : auteur si ce n'est pas MuscleWiki
     debut  : seconde de départ (vidéos commentées) ; sinon lecture en boucle
     ecart  : ce qui diffère entre la vidéo et l'exercice du programme
     fais   : 1 à 3 consignes courtes · evite : 0 à 2 erreurs à éviter
     null   : pas de vidéo fidèle (raison en commentaire) → animation de la fiche
   Notes personnelles : bloc privé « video.<key> » (fichier privé importé).
   Chargé après core.js et data/programme.js.
   ═══════════════════════════════════════════════════════════════════ */
(function (w) {
  'use strict';
  var A = w.ALLEZ = w.ALLEZ || {};

  var VIDEOS = {
    // ── PUSH ──
    'dev-incline': { id: '1ChxmaTBQM0',
      fais: ['Banc à 30° environ, pas plus', 'Omoplates serrées dans le banc toute la série', 'Descends en 3 s, coudes à 45-60° du buste'],
      evite: ['Rebondir en bas : marque 1 s de pause', 'Décoller le dos du banc'] },
    'elev-lat': { id: 'WAoUNUkni9Y',
      fais: ['Monte jusqu\'à l\'horizontale, pas plus haut', 'Pouce neutre, bras un peu devant le corps', 'Redescends en 3 s'],
      evite: ['L\'élan du buste : prends plus léger', 'Hausser les épaules'] },
    'dev-militaire': { id: 'U8gFooqv0WU',
      ecart: 'Toi : dossier réglé à 75-85°, dos collé du début à la fin',
      fais: ['Coudes à hauteur d\'épaules en bas', 'Bras presque tendus en haut, sans verrouiller', 'Abdos serrés, côtes basses'],
      evite: ['Cambrer pour finir la répétition', 'Descendre les haltères sous les oreilles'] },
    'ecarte-cable': { id: 'bOrlph-nOus',
      ecart: 'Dans la vidéo : poulies à hauteur d\'épaules · toi : poulies hautes, mains qui finissent en bas',
      fais: ['Un pied devant l\'autre, buste gainé', 'Coudes un peu fléchis (15-20°), fixes', 'Grand arc vers le bas-avant, mains qui se croisent'],
      evite: ['Plier les coudes comme un rowing', 'Lâcher au retour : remonte en 3 s'] },
    'ext-triceps': { id: 'dNpE4KXm6s8',
      ecart: 'Toi : avec la corde, écarte les deux brins en bas',
      fais: ['Coudes collés aux flancs, immobiles', 'Tends complètement les bras en bas', 'Remonte jusqu\'à 90°, en contrôle'],
      evite: ['Pencher le buste pour aider', 'Coudes qui avancent ou s\'écartent'] },
    'face-pull': { id: 'pUPG1QE8q0U',
      fais: ['Poulie haute, tire la corde vers le visage', 'Coudes hauts, à hauteur des yeux', 'Pouces vers l\'arrière en fin, tiens 2 s'],
      evite: ['Tirer vers le bas comme un rowing', 'Trop lourd : les trapèzes font tout'] },
    'planche': { id: 'LUFoCNU0dRY',
      fais: ['Corps droit des épaules aux talons', 'Abdos et fessiers serrés', 'Respire normalement'],
      evite: ['Fesses trop hautes ou bassin qui tombe', 'Tenir en mauvaise forme : arrête la série'] },

    // ── PULL ──
    'tirage-vertical': { id: 'hWaFwpJieMs', debut: 110,
      ecart: 'Vidéo commentée en anglais · toi : barre large, mains un peu plus larges que les épaules',
      fais: ['Baisse les épaules avant de plier les coudes', 'Barre vers le haut de la poitrine', 'Remonte en 3 s, bras presque tendus'],
      evite: ['Tirer derrière la nuque', 'Se balancer avec le buste'] },
    'rowing-unilateral': { id: 'QvJZNnUcbsQ',
      fais: ['Main et genou sur le banc, dos plat', 'Tire le coude vers la hanche', 'Descends en 3 s, bras tendu en bas'],
      evite: ['Tirer vers l\'épaule', 'Arrondir le dos'] },
    'oiseau-incline': { id: 'uGPou0XLCQ0',
      fais: ['Poitrine collée au banc incliné', 'Bras écartés jusqu\'à l\'horizontale', 'Très léger, descente en 2 s'],
      evite: ['Décoller la poitrine du banc', 'Monter plus haut que l\'horizontale'] },
    'rowing-cable': { id: 'o0TPbHre0JM',
      ecart: 'Dans la vidéo : prise serrée · toi : barre large, coudes écartés',
      fais: ['Buste vertical et immobile', 'Serre les omoplates d\'abord, puis tire', 'Coudes à hauteur du bas de la poitrine'],
      evite: ['Le bas du dos qui s\'enroule vers l\'avant', 'Balancer le buste'] },
    'curl-alternes': { id: '2TZqOG9zbMQ',
      ecart: 'Dans la vidéo : les deux bras ensemble · toi : un bras après l\'autre',
      fais: ['Coudes collés au corps', 'Tourne la paume vers le haut en montant', 'Descends en 3 s'],
      evite: ['Balancer le buste', 'Coudes qui avancent : c\'est trop lourd'] },

    // ── V-SHAPE ──
    'elev-lat-cable': { id: 'lriPaZuOsfs',
      fais: ['Poulie basse, un bras à la fois', 'Monte jusqu\'à l\'horizontale', 'Coude légèrement plié, fixe'],
      evite: ['Le balancier du buste', 'Monter au-dessus de l\'horizontale'] },
    'arnold-press': { id: 'P75JfZFBYC8', debut: 28,
      ecart: 'Vidéo commentée en anglais · toi : assis, dossier à 75-85°',
      fais: ['Départ devant le visage, paumes vers toi', 'Tourne en montant : paumes en avant en haut', 'Dos collé au dossier, côtes basses'],
      evite: ['Rotation rapide ou à moitié', 'Cambrer le dos'] },
    'tractions': { id: 'K1WVCykpJbE',
      fais: ['Pars bras complètement tendus', 'Abaisse les épaules, puis tire la poitrine vers la barre', 'Descends en 3 s'],
      evite: ['Se balancer', 'Les demi-répétitions'] },
    'curl-ez': { id: 'htvWPy1umbE',
      ecart: 'Dans la vidéo : barre droite · toi : barre EZ, mains sur les parties inclinées',
      fais: ['Fessiers serrés, buste fixe', 'Du bras tendu jusqu\'au menton', 'Descente en 3 s'],
      evite: ['Te pencher en arrière : c\'est trop lourd', 'Coudes qui avancent'] },
    'curl-concentre': { id: 'xokss8Elgx4',
      ecart: 'Dans la vidéo : kettlebell · toi : haltère, même geste',
      fais: ['Coude calé contre l\'intérieur de la cuisse', 'Monte jusqu\'à l\'épaule, serre 2 s', 'Dos plat, charge légère'],
      evite: ['Le coude qui bouge'] },
    'ext-overhead': { id: 'lgLsQSuEw0c',
      ecart: 'Dans la vidéo : haltère, assis · toi : câble et corde, en fente, dos à la poulie',
      fais: ['Coudes hauts, près de la tête', 'Descends loin derrière la tête, puis tends complètement', 'Fessiers serrés, côtes basses'],
      evite: ['Coudes qui s\'écartent', 'Cambrer le dos'] },
    'planche-laterale': { id: 'WJ-hdGm0gtQ',
      fais: ['Coude sous l\'épaule, repousse le sol', 'Tête, bassin et pieds alignés', 'Genoux au sol pour débuter'],
      evite: ['Bassin qui descend : arrête la série', 'Fesses en arrière'] },

    // ── ÉCHAUFFEMENT ET FICHES HORS PROGRAMME ──
    'band-pull-apart': { id: 'cFYqfAf3zcI',
      fais: ['Bras tendus devant, à hauteur d\'épaules', 'Écarte jusqu\'à la poitrine, omoplates serrées', 'Retour lent en 2 s'],
      evite: ['Plier les coudes', 'Hausser les épaules'] },
    'curl-marteau': { id: '1EE4DbscJJI',
      fais: ['Pouces vers le haut tout le long', 'Coudes fixes contre le corps', 'Descends en 3 s'],
      evite: ['Coudes qui avancent : baisse la charge'] },
    'pallof-press': { id: 'fDKZtozsPws',
      fais: ['Poulie à hauteur du nombril, de profil', 'Pousse les bras devant, tiens 2 s', 'Hanches et épaules face à l\'avant'],
      evite: ['Laisser le buste tourner vers la machine'] },

    // ── AUTRES CHAÎNES (exercice absent de la chaîne MuscleWiki) ──
    'dead-bug': { id: 'GbSC02oU3To', chaine: 'Hinge Health',
      fais: ['Bas du dos plaqué au sol tout le long', 'Bras et jambe opposés, en expirant', 'Lent : 2-3 s pour tendre, 2-3 s pour revenir'],
      evite: ['Bas du dos qui décolle : réduis l\'amplitude', 'Bras et jambe du même côté'] },
    'bird-dog': { id: 'xEDnlOxeJH4', chaine: 'Hinge Health',
      fais: ['Mains sous les épaules, genoux sous les hanches', 'Gaine le ventre avant de bouger', 'Bras et jambe opposés, tiens 1-2 s'],
      evite: ['Bassin qui tourne : imagine un verre posé dessus', 'Monter la jambe plus haut que le bassin'] },
    'respiration-9090': { id: 'QdkE6Tdgpvk', chaine: 'Zack Henderson',
      ecart: 'Dans la vidéo : bras tendus vers le plafond · toi : mains sur les côtes basses pour les sentir',
      fais: ['Pieds au mur, hanches et genoux à 90°', 'Inspire 4 s par le nez : ventre et côtés des côtes', 'Expire 6-8 s jusqu\'au bout : les côtes descendent'],
      evite: ['Respirer avec les épaules', 'Creuser le bas du dos'] },
    'vacuum': { id: 'vPQNERJUBlk', chaine: 'Rehab My Patient',
      fais: ['À quatre pattes pour débuter', 'Vide tout l\'air, puis rentre le nombril vers la colonne', 'Tiens 10-20 s en respirant à peine par le nez'],
      evite: ['Contracter les abdos comme un crunch', 'Arrondir le dos'] },
    'hollow-body': { id: 'jLxtFNO0r50', chaine: 'Hinge Health',
      fais: ['Bas du dos collé au sol, nombril rentré', 'Épaules et jambes décollées, en « banane » légère', 'Trop dur : plie les genoux ou monte les jambes'],
      evite: ['Le bas du dos qui se creuse', 'Bloquer la respiration'] },
    'oiseau-cable': { id: 'qz1OLup4W_M', chaine: 'Renaissance Periodization',
      ecart: 'Dans la vidéo : main libre en appui sur la machine, garde-la, elle soulage le dos',
      fais: ['Buste penché, dos plat', 'Bras presque tendu, arc vers le haut et le côté', 'Très léger, retour en 2 s'],
      evite: ['Monter avec les trapèzes', 'Arrondir le dos'] },

    // ── SANS VIDÉO (animation et texte de la fiche) ──
    'crunch-cable': null        // les démonstrations arrondissent le bas du dos sous charge : contraire au programme
  };

  var E = A.esc || function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  function get(key) { return Object.prototype.hasOwnProperty.call(VIDEOS, key) ? VIDEOS[key] : null; }
  function has(key) { return !!get(key); }
  function nom(key) {
    var P = A.PROGRAM, e = P && P.EXERCISES ? P.EXERCISES[key] : null;
    return e ? (P.displayName ? P.displayName(e) : e.name) : key;
  }
  function src(key) {
    var v = get(key); if (!v) return '';
    return 'https://www.youtube-nocookie.com/embed/' + v.id + '?autoplay=1&playsinline=1&rel=0' +
      (v.debut ? '&start=' + v.debut : '&loop=1&playlist=' + v.id);
  }
  // Façade (vignette + ▶) : rien n'est chargé depuis YouTube avant le tap, sauf la vignette
  function bloc(key) {
    var v = get(key); if (!v) return '';
    var n = E(nom(key));
    return '<div class="az-vid" data-vid="' + E(key) + '">' +
      '<div class="az-vid-media">' +
        '<button type="button" class="az-vid-play" data-action="videoPlay" data-args="' + E(key) + '" aria-label="Lire la vidéo : ' + n + '">' +
          '<img src="https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg" alt="" loading="lazy" decoding="async">' +
          '<span class="az-vid-btn" aria-hidden="true">▶</span>' +
        '</button>' +
      '</div>' +
      '<div class="az-vid-credit">Vidéo ' + E(v.chaine || 'MuscleWiki') + ' · YouTube' + (v.debut ? ' · démarre à la démonstration' : ' · en boucle') + '</div>' +
      (v.ecart ? '<div class="az-vid-ecart">⇄ ' + E(v.ecart) + '</div>' : '') +
      '<div class="az-vid-ta"><div class="az-vid-ta-t">Ta version</div><ul class="az-vid-l">' +
        v.fais.map(function (t) { return '<li class="ok"><span aria-hidden="true">✅</span> ' + E(t) + '</li>'; }).join('') +
        (v.evite || []).map(function (t) { return '<li class="ko"><span aria-hidden="true">❌</span> ' + E(t) + '</li>'; }).join('') +
      '</ul><div class="az-vid-perso" data-prive="video.' + E(key) + '" hidden></div></div>' +
    '</div>';
  }
  // Remplace la façade par le lecteur (dans la page, sans quitter l'appli)
  function play(el, key) {
    var box = el.closest ? el.closest('.az-vid') : null, v = get(key); if (!box || !v) return;
    if (w.navigator && w.navigator.onLine === false) { if (A.ui) A.ui.toast('Pas de réseau : la vidéo se lit avec une connexion.'); return; }
    var media = box.querySelector('.az-vid-media'), f = w.document.createElement('iframe');
    f.src = src(key); f.title = 'Démonstration : ' + nom(key) + ' (' + (v.chaine || 'MuscleWiki') + ')';
    f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
    f.setAttribute('allowfullscreen', ''); f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    media.textContent = ''; media.appendChild(f); f.focus();
  }
  // Fenêtre plein écran (page Séance) : bloc + Fermer ; le lecteur est détruit à la fermeture
  function ouvrir(key) {
    if (!has(key)) return;
    var d = w.document, back = d.activeElement;
    var ov = d.createElement('div'); ov.className = 'az-modal az-vid-sheet'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Vidéo : ' + nom(key));
    var box = d.createElement('div'); box.className = 'az-modal-box';
    var h = d.createElement('div'); h.className = 'az-modal-t'; h.textContent = nom(key); box.appendChild(h);
    var body = d.createElement('div'); body.innerHTML = bloc(key); box.appendChild(body);
    var bar = d.createElement('div'); bar.className = 'az-modal-b';
    var c = d.createElement('button'); c.type = 'button'; c.className = 'az-btn'; c.textContent = 'Fermer'; bar.appendChild(c); box.appendChild(bar);
    ov.appendChild(box); d.body.appendChild(ov);
    if (A.bind) A.bind(body);
    var prevOverflow = d.body.style.overflow; d.body.style.overflow = 'hidden';
    function close() { d.removeEventListener('keydown', onKey); ov.remove(); d.body.style.overflow = prevOverflow; if (back && back.focus) back.focus(); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    c.addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    d.addEventListener('keydown', onKey);
    var p = box.querySelector('.az-vid-play'); (p || c).focus();
  }

  A.VIDEOS = VIDEOS;
  A.video = { has: has, src: src, bloc: bloc, ouvrir: ouvrir, nom: nom };
  if (A.actions) A.actions({
    videoPlay: function (key) { play(this, key); },
    videoOuvrir: function (key) { ouvrir(key); }
  });
})(typeof window !== 'undefined' ? window : this);
