/* Node-Tests parallel ausführen: alle tests/*.cjs außer Browser-, Cloud- und Hilfsdateien. Neue Testdateien laufen dadurch von selbst mit.
   npm test                         alle
   npm test -- kosten tagesplan     nur Dateien, deren Name einen der Texte enthält
   npm test -- --uhr 2027-07-01     mit verschobener Uhr (mehrfach möglich), findet Testdaten, die irgendwann ablaufen */
import { spawn } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const KEIN_NODE_TEST = /(^|-)browser\.cjs$|^(app-code|uhr|e2e-cloud|ui-audit)\.cjs$/;
const ZEITLIMIT_MS = 180000;
const uhren = [], filter = [];
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--uhr') { const d = args[++i]; if (!/^\d{4}-\d{2}-\d{2}$/.test(d || '')) { console.error('--uhr braucht ein Datum JJJJ-MM-TT'); process.exit(2); } uhren.push(d); }
  else filter.push(args[i]);
}
const dateien = readdirSync(path.join(ROOT, 'tests')).filter(f => f.endsWith('.cjs') && !KEIN_NODE_TEST.test(f))
  .filter(f => !filter.length || filter.some(x => f.includes(x))).sort();
if (!dateien.length) { console.error('Keine passende Testdatei gefunden.'); process.exit(2); }

/* Je Uhr eine eigene Runde: dieselbe Datei läuft nie zweimal gleichzeitig (startseite.cjs baut nach public/) */
const runden = (uhren.length ? uhren : [null]).map(uhr => dateien.map(datei => ({ datei, uhr })));
function starte({ datei, uhr }) {
  return new Promise(fertig => {
    const start = Date.now(), env = { ...process.env }; delete env.RP_TESTUHR; if (uhr) env.RP_TESTUHR = uhr + 'T12:00:00Z';
    const p = spawn(process.execPath, [...(uhr ? ['-r', './tests/uhr.cjs'] : []), path.join('tests', datei)], { cwd: ROOT, env });
    let text = '', zuLang = false;
    const wecker = setTimeout(() => { zuLang = true; p.kill('SIGKILL'); }, ZEITLIMIT_MS);
    p.stdout.on('data', d => { text += d; }); p.stderr.on('data', d => { text += d; });
    p.on('error', e => { clearTimeout(wecker); fertig({ datei, uhr, ok: false, text: String(e), ms: 0 }); });
    p.on('close', code => { clearTimeout(wecker); fertig({ datei, uhr, ok: code === 0 && !zuLang, text: text.trim() + (zuLang ? '\nAbgebrochen: länger als ' + ZEITLIMIT_MS / 1000 + ' s' : ''), ms: Date.now() - start }); });
  });
}
const start = Date.now(), rot = [], gesamt = runden.flat().length;
async function arbeiter(laeufe) {
  while (laeufe.length) {
    const r = await starte(laeufe.shift()), name = r.datei + (r.uhr ? ' @ ' + r.uhr : '');
    if (r.ok) { if (!r.uhr) console.log('✓ ' + name + (r.text ? ' · ' + r.text.replace(/\n+/g, '\n    ') : '')); }
    else { rot.push(name); console.log('✗ ' + name + '\n' + r.text + '\n'); }
  }
}
for (const runde of runden) await Promise.all(Array.from({ length: Math.max(1, Math.min(4, availableParallelism())) }, () => arbeiter(runde)));
console.log('\n' + (gesamt - rot.length) + ' von ' + gesamt + ' Testläufen grün (' + dateien.length + ' Dateien' + (uhren.length ? ', Uhr: ' + uhren.join(', ') : '') + ') in ' + Math.round((Date.now() - start) / 1000) + ' s' + (rot.length ? '\nFehlgeschlagen: ' + rot.join(', ') : ''));
process.exit(rot.length ? 1 : 0);
