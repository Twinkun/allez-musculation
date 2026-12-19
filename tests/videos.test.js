// Vidéos MuscleWiki (chaîne YouTube officielle) : données, adresse du lecteur, rendu, règles du dépôt public.
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const { load, ROOT } = require('./helpers');
const FILES = ['core.js', 'data/programme.js', 'data/fiches.js', 'data/videos.js'];
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const SANS_VIDEO = ['crunch-cable'];

test('chaque exercice du programme, de l\'échauffement et des fiches a une entrée (vidéo ou null)', () => {
  const { ALLEZ } = load({}, { files: FILES });
  const P = ALLEZ.PROGRAM, V = ALLEZ.VIDEOS;
  const keys = new Set();
  Object.values(P.SESSIONS).forEach(s => s.items.forEach(it => keys.add(it.ex)));
  P.WARMUP.etapes.forEach(e => { if (e.ex) keys.add(e.ex); });
  ALLEZ.FICHES.forEach(f => keys.add(f.key));
  keys.forEach(k => assert.ok(Object.prototype.hasOwnProperty.call(V, k), k + ' : entrée manquante'));
  Object.keys(V).forEach(k => assert.ok(keys.has(k), k + ' : clé inconnue'));
});

test('données : ids YouTube valides et uniques, « Ta version » courte (FAIS 1-3, ÉVITE ≤ 2, ≤ 90 caractères)', () => {
  const { ALLEZ } = load({}, { files: FILES });
  const ids = [];
  Object.entries(ALLEZ.VIDEOS).forEach(([k, v]) => {
    if (v === null) return;
    assert.match(v.id, /^[\w-]{11}$/, k);
    ids.push(v.id);
    assert.ok(v.fais.length >= 1 && v.fais.length <= 3, k + ' : FAIS');
    assert.ok((v.evite || []).length <= 2, k + ' : ÉVITE');
    v.fais.concat(v.evite || []).forEach(t => assert.ok(t.length <= 90, k + ' : phrase trop longue : ' + t));
    if (v.debut !== undefined) assert.ok(Number.isInteger(v.debut) && v.debut > 0, k + ' : début');
  });
  assert.equal(new Set(ids).size, ids.length, 'ids uniques');
  assert.ok(ids.length >= 28, 'au moins 28 vidéos');
});

test('sans vidéo fidèle : null (crunch câble = flexion lombaire chargée dans la vidéo)', () => {
  const { ALLEZ } = load({}, { files: FILES });
  SANS_VIDEO.forEach(k => { assert.equal(ALLEZ.VIDEOS[k], null, k); assert.equal(ALLEZ.video.has(k), false, k); });
  assert.equal(ALLEZ.video.has('face-pull'), true);
  assert.equal(ALLEZ.video.bloc('crunch-cable'), '');
});

test('adresse du lecteur : youtube-nocookie, lecture dans la page, début ou boucle', () => {
  const { ALLEZ } = load({}, { files: FILES });
  const a = ALLEZ.video.src('arnold-press'), f = ALLEZ.video.src('face-pull');
  assert.ok(a.startsWith('https://www.youtube-nocookie.com/embed/P75JfZFBYC8?'), a);
  assert.match(a, /start=28/); assert.doesNotMatch(a, /loop/);
  assert.match(f, /autoplay=1/); assert.match(f, /playsinline=1/); assert.match(f, /rel=0/);
  assert.match(f, /loop=1&playlist=pUPG1QE8q0U/);
  assert.match(ALLEZ.video.src('tirage-vertical'), /start=110/);
});

test('bloc : façade accessible, crédit MuscleWiki, écart, contenu privé à part', () => {
  const { ALLEZ } = load({}, { files: FILES });
  const b = ALLEZ.video.bloc('curl-ez');
  assert.match(b, /data-action="videoPlay" data-args="curl-ez"/);
  assert.match(b, /aria-label="Lire la vidéo : [^"]+"/);
  assert.match(b, /i\.ytimg\.com\/vi\/htvWPy1umbE\/hqdefault\.jpg/);
  assert.match(b, /MuscleWiki/);
  assert.match(b, /Dans la vidéo/);
  assert.match(b, /data-prive="video\.curl-ez"/);
  assert.doesNotMatch(b, /onclick/);
});

test('crédit : chaîne affichée (MuscleWiki par défaut, sinon la chaîne de la vidéo)', () => {
  const { ALLEZ } = load({}, { files: FILES });
  assert.match(ALLEZ.video.bloc('face-pull'), /Vidéo MuscleWiki · YouTube/);
  assert.match(ALLEZ.video.bloc('hollow-body'), /Vidéo Hinge Health · YouTube/);
  assert.match(ALLEZ.video.bloc('bird-dog'), /Vidéo NASM · YouTube/);
  assert.match(ALLEZ.video.bloc('oiseau-cable'), /Vidéo Renaissance Periodization · YouTube/);
  Object.entries(ALLEZ.VIDEOS).forEach(([k, v]) => { if (v && v.chaine !== undefined) assert.ok(v.chaine.length > 2, k); });
});

test('dépôt public : aucun mot médical ni de latéralité dans data/videos.js', () => {
  const t = read('data/videos.js');
  ['L5', 'S1', 'pectus', 'scoliose', 'discopathie', 'gaucher', 'côté droit', 'côté gauche', 'bras droit', 'bras gauche'].forEach(w =>
    assert.ok(!t.includes(w), 'mot interdit : ' + w));
});

test('service worker et pages : data/videos.js en cache et chargé ; plus de recherche YouTube', () => {
  assert.match(read('sw.js'), /'\.\/data\/videos\.js'/);
  ['exercices.html', 'index.html', 'logbook.html'].forEach(p => assert.match(read(p), /<script src="data\/videos\.js"><\/script>/, p));
  fs.readdirSync(ROOT).filter(f => f.endsWith('.html')).forEach(p => assert.ok(!read(p).includes('youtube.com/results?search_query'), p));
});
