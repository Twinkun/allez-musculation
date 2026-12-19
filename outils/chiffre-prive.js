// Chiffre le contenu privé pour le publier sans qu'il soit lisible.
//   node outils/chiffre-prive.js
// Lit  _prive/profil-prive-allez.json (jamais publié) et _prive/cle-prive.txt (créée au premier lancement).
// Écrit MUSCULATION/data/prive.enc.json : { format: 1, v, iv, data } en AES-GCM 256 bits.
// Seuls prive.blocs et prive.horaires sont chiffrés (ni profil, ni mesures, ni matchs).
// La clé est aussi écrite dans le fichier privé (prive.cle) : l'importer UNE fois sur le téléphone
// suffit, ensuite l'appli déchiffre seule chaque nouvelle version (core.js, syncPrive).
// Contenu inchangé = fichier chiffré inchangé (pas de faux commit à chaque publication).
const fs = require('fs'), path = require('path'), { webcrypto: c, randomBytes } = require('crypto');

const RACINE = path.join(__dirname, '..');
const PRIVE = path.join(RACINE, '_prive', 'profil-prive-allez.json');
const CLE = path.join(RACINE, '_prive', 'cle-prive.txt');
const SORTIE = path.join(RACINE, 'MUSCULATION', 'data', 'prive.enc.json');

const b64url = s => Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
const nouvelleCle = () => randomBytes(32).toString('base64url');
const cleAES = (cle, usage) => c.subtle.importKey('raw', b64url(cle), { name: 'AES-GCM' }, false, [usage]);

async function chiffrer(cle, contenu, v) {
  const iv = randomBytes(12);
  const data = await c.subtle.encrypt({ name: 'AES-GCM', iv }, await cleAES(cle, 'encrypt'), Buffer.from(JSON.stringify(contenu), 'utf8'));
  return { format: 1, v, iv: iv.toString('base64'), data: Buffer.from(data).toString('base64') };
}
async function dechiffrer(cle, e) {
  const clair = await c.subtle.decrypt({ name: 'AES-GCM', iv: Buffer.from(e.iv, 'base64') }, await cleAES(cle, 'decrypt'), Buffer.from(e.data, 'base64'));
  return JSON.parse(Buffer.from(clair).toString('utf8'));
}

async function main() {
  if (!fs.existsSync(PRIVE)) { console.log('[INFO] Pas de fichier privé sur ce PC : prive.enc.json inchangé'); return; }
  if (!fs.existsSync(CLE)) { fs.writeFileSync(CLE, nouvelleCle() + '\n'); console.log('[OK] Nouvelle clé créée : _prive/cle-prive.txt'); }
  const cle = fs.readFileSync(CLE, 'utf8').trim();
  if (!/^[A-Za-z0-9_-]{43}$/.test(cle)) throw new Error('_prive/cle-prive.txt invalide');

  const texte = fs.readFileSync(PRIVE, 'utf8'), d = JSON.parse(texte);
  const contenu = { blocs: d.prive.blocs || {}, horaires: d.prive.horaires || {} };
  if (d.prive.cle !== cle) {
    d.prive.cle = cle;
    const nl = texte.includes('\r\n') ? '\r\n' : '\n';
    fs.writeFileSync(PRIVE, JSON.stringify(d, null, 1).replace(/\n/g, nl) + nl);
    console.log('[OK] Clé ajoutée au fichier privé : à importer UNE dernière fois sur le téléphone');
  }
  if (fs.existsSync(SORTIE)) {
    try {
      const avant = JSON.parse(fs.readFileSync(SORTIE, 'utf8'));
      if (JSON.stringify(await dechiffrer(cle, avant)) === JSON.stringify(contenu)) { console.log('[OK] Contenu privé inchangé'); return; }
    } catch (e) { /* autre clé ou fichier abîmé : on rechiffre */ }
  }
  const e = await chiffrer(cle, contenu, new Date().toISOString());
  fs.writeFileSync(SORTIE, JSON.stringify(e) + '\n');
  console.log('[OK] Contenu privé chiffré : MUSCULATION/data/prive.enc.json (' + Object.keys(contenu.blocs).length + ' blocs)');
}

module.exports = { chiffrer, dechiffrer, nouvelleCle };
if (require.main === module) main().catch(e => { console.error('[STOP] ' + e.message); process.exit(1); });
