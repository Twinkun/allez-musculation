// Contenu privé automatique : le fichier privé est publié CHIFFRÉ (data/prive.enc.json),
// le téléphone qui a la clé (reçue une seule fois par l'import) le déchiffre tout seul à chaque mise à jour.
const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), path = require('path'), { webcrypto } = require('crypto');
const { load, get, plain, ROOT } = require('./helpers');
const outil = require('../outils/chiffre-prive');

const CLE = 'A'.repeat(42) + 'g';                     // 32 octets en base64url (clé de test)
const AUTRE = 'B'.repeat(42) + 'g';
const CONTENU = { blocs: { 'video.curl-ez': '<p>Note de test</p>' }, horaires: { lundi: '18:30' } };

function sandboxCrypto(seed, enc) {
  const r = load(seed, { files: ['core.js'] });
  Object.assign(r.sandbox, { crypto: webcrypto, atob, TextDecoder, fetch: async () => ({ ok: !!enc, json: async () => enc }) });
  return r;
}

test('outil : chiffrer puis déchiffrer redonne le contenu ; mauvaise clé = échec', async () => {
  const e = await outil.chiffrer(CLE, CONTENU, 'v1');
  assert.strictEqual(e.format, 1); assert.strictEqual(e.v, 'v1');
  assert.ok(!JSON.stringify(e).includes('Note de test'), 'le texte clair ne doit pas apparaître');
  assert.deepStrictEqual(await outil.dechiffrer(CLE, e), CONTENU);
  await assert.rejects(outil.dechiffrer(AUTRE, e));
  assert.match(outil.nouvelleCle(), /^[A-Za-z0-9_-]{43}$/);
});

test('téléphone : avec la clé, le contenu publié remplace l\'ancien (clé gardée, version notée)', async () => {
  const e = await outil.chiffrer(CLE, CONTENU, 'v2');
  const { ALLEZ, ls } = sandboxCrypto({ px_prive: { schemaVersion: 1, blocs: { vieux: 'x' }, horaires: {}, cle: CLE, v: 'v1' } }, e);
  assert.strictEqual(await ALLEZ.syncPrive(), true);
  const p = get(ls, 'px_prive');
  assert.deepStrictEqual(plain(p.blocs), CONTENU.blocs);
  assert.strictEqual(p.horaires.lundi, '18:30'); assert.strictEqual(p.cle, CLE); assert.strictEqual(p.v, 'v2');
});

test('téléphone : même version, pas de clé, mauvaise clé ou fichier absent = rien ne change', async () => {
  const e = await outil.chiffrer(CLE, CONTENU, 'v2');
  const avant = { schemaVersion: 1, blocs: { vieux: 'x' }, horaires: {} };
  for (const [seed, enc] of [[{ ...avant, cle: CLE, v: 'v2' }, e], [avant, e], [{ ...avant, cle: AUTRE }, e], [{ ...avant, cle: CLE }, null]]) {
    const { ALLEZ, ls } = sandboxCrypto({ px_prive: seed }, enc);
    assert.strictEqual(await ALLEZ.syncPrive(), false);
    assert.deepStrictEqual(plain(get(ls, 'px_prive').blocs), { vieux: 'x' });
  }
});

test('import : la clé valide est gardée, une clé invalide est ignorée, une sauvegarde sans clé ne l\'efface pas', () => {
  const { ALLEZ, ls } = load({ px_prive: { schemaVersion: 1, blocs: {}, horaires: {}, cle: CLE } }, { files: ['core.js'] });
  const ok = ALLEZ.backup.parse(JSON.stringify({ prive: { blocs: { a: 'b' }, cle: AUTRE } }));
  assert.strictEqual(ok.data.prive.cle, AUTRE);
  const ko = ALLEZ.backup.parse(JSON.stringify({ prive: { blocs: { a: 'b' }, cle: 'pas une clé' } }));
  assert.strictEqual(ko.data.prive.cle, undefined);
  ALLEZ.backup.apply(ko.data);
  assert.strictEqual(get(ls, 'px_prive').cle, CLE, 'la clé déjà sur le téléphone reste');
});

test('dépôt public : prive.enc.json chiffré, en cache, aucun texte privé lisible', () => {
  const f = path.join(ROOT, 'data', 'prive.enc.json');
  const e = JSON.parse(fs.readFileSync(f, 'utf8'));
  assert.deepStrictEqual(Object.keys(e).sort(), ['data', 'format', 'iv', 'v']);
  assert.match(e.data, /^[A-Za-z0-9+/=]+$/);
  ['scoliose', 'discopathie', 'gaucher', 'Pour toi', 'côtes', 'video.'].forEach(m => assert.ok(!fs.readFileSync(f, 'utf8').includes(m), m));
  assert.match(fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), /'\.\/data\/prive\.enc\.json'/);
});
