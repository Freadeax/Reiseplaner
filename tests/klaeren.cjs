/* Offene Kostenangaben klären (docs/PAIEF_ROADMAP.md A4): Kennung hängt am Stand der Reise, Betrag wird Kostenposten,
   „keine Kosten“ ist eine eigene Aussage, fehlende Preise bleiben offen. Node-Test ohne Browser. */
process.env.TZ = 'Europe/Berlin';
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
assert(html.indexOf('<script src="app/format5.js"></script>') > 0, 'index.html lädt app/format5.js');
assert(fs.readFileSync(__dirname + '/../index.html', 'utf8').includes('app/format5.js'), 'index.html bindet app/format5.js ein (Service Worker liest die Liste daraus)');
const base = require('./app-code.cjs')(html).replace("go(location.hash||'reisen',true);", '').replace('if(Store.corruptRaw===null)Store.connect();', '');
assert(/const F5_WRITE=true;/.test(base), 'Schreiben freigeschaltet');
const J = x => JSON.parse(JSON.stringify(x));

function makeApp(o) {
  o = o || {};
  const store = new Map(), alerts = [], form = {};
  const code = o.noWrite ? base.replace('const F5_WRITE=true;', 'const F5_WRITE=false;') : base;
  const el = id => ({ get value() { return form[id] == null ? '' : form[id]; }, textContent: '', hidden: true, focus() {} });
  const ctx = {
    window: { addEventListener() {}, RPV3: require('../v3logic.js'), RPV3S: require('../v3split.js'), RPV3J: require('../v3journal.js'), RPV4: require('../v4logic.js'), RPV5: require('../v5logic.js'),
      RPBook: require('../bookgen.js'), RPCatalog: require('../catalog.js') },
    location: { hash: '', href: 'http://x/Reiseplaner/' }, history: { replaceState() {} }, scrollTo() {},
    navigator: { onLine: true }, sessionStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
    document: { addEventListener() {}, querySelector: k => k[0] === '#' && k.slice(1) in form ? el(k.slice(1)) : null, querySelectorAll() { return []; }, createElement() { return { setAttribute() {}, style: {} }; }, body: { appendChild() {} } },
    localStorage: { getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) },
    setTimeout: () => 0, clearTimeout() {}, setInterval() {}, console, URL, Blob, TextEncoder, TextDecoder, crypto: globalThis.crypto, alert: m => alerts.push(m)
  };
  ctx.window.document = ctx.document; ctx.window.crypto = globalThis.crypto;
  vm.createContext(ctx);
  vm.runInContext(code, ctx);
  ctx.alertMsg = m => alerts.push(m); ctx.render = () => {};
  const run = s => vm.runInContext(s, ctx);
  return { ctx, a: ctx.window.__app, run, form, alerts };
}
const fees = Object.fromEntries(['tax', 'cleaning', 'parking', 'wellness', 'mandatory'].map(k => [k, { state: 'included', amount: 0 }]));
const feats = Object.fromEntries(['sauna', 'kitchen', 'breakfast', 'cancel', 'quiet', 'accessible', 'parking'].map(k => [k, 'unknown']));
function bookedTrip(a, version) {
  const t = a.silvesterTemplate();
  const o = { id: 'ohaus', stayId: t.stayId, name: 'Haus am See', location: 'Füssen', provider: 'direkt', type: 'fewo', start: t.start, end: t.end, persons: t.persons,
    price: 680, basis: 'stay', url: 'https://example.org/haus', checkedAt: '2026-11-01', validUntil: '2026-12-01', availability: 'available', terms: '', paid: 204, deposit: 0, booked: true, features: feats, fees };
  t.offers = [o]; t.activeOfferId = 'ohaus'; t.check = Object.assign({}, t.check, { stay: true });
  if (version) t.schemaVersion = version;
  a.validateOffer(o); a.validateExtras(t);
  return t;
}

const offen = (a, id) => a.openCosts(a.Store.get(id));
{
  const { a, run } = makeApp(); a.Store.setScope('guest');
  const t = bookedTrip(a, 5); t.offers[0].validUntil = '2099-12-31'; t.budget = 9000; assert(a.Store.put(J(t)));
  const get = () => a.Store.get(t.id), alt = J(get());
  assert.deepEqual(J(offen(a, t.id)), ['Parken und gegebenenfalls Maut prüfen']);
  assert.equal(a.budgetUrteil(get()).state, 'unsicher');
  const klaeren = run('f5Klaeren'), zurueck = run('f5KlaerZurueck'), summe = a.cost(get()).total;
  /* Eingabefehler speichern nichts */
  for (const amount of ['', '0', '-5', 'abc', '12abc', '1.200,50', '1.200']) assert.throws(() => klaeren(get(), 'parken', { amount }), /Betrag/, amount);
  assert.throws(() => klaeren(get(), 'gibtsnicht', { none: true }), /nicht mehr offen/);
  assert.deepEqual(J(get()), alt);
  /* keine Kosten: Summe gleich, im Budget, sichtbar und umkehrbar */
  assert(klaeren(get(), 'parken', { none: true }).ok);
  assert.deepEqual(J(offen(a, t.id)), []); assert.equal(a.budgetUrteil(get()).state, 'im'); assert.equal(a.cost(get()).total, summe);
  assert(/Parken und Maut: keine zusätzlichen Kosten/.test(a.klaerListe(get())) && a.klaerListe(get()).includes('Wieder öffnen'));
  assert(zurueck(get(), 'parken').ok); assert.equal(offen(a, t.id).length, 1); assert(!('deadlineAck' in get()));
  /* Betrag: ein Posten, zählt in der Summe */
  assert(klaeren(get(), 'parken', { amount: '45,50' }).ok);
  assert.equal(get().extraCosts.filter(e => e.t === 'Parken und Maut').length, 1);
  assert(Math.abs(a.cost(get()).total - a.cost(alt).total - 45.5) < 45.5 * 0.11 + 0.01, 'Betrag zählt (ggf. mit Puffer)');
  assert.equal(offen(a, t.id).length, 0); a.validateExtras(get());
  /* Posten weg oder auf 0: wieder offen statt still 0 € */
  for (const wie of [x => { x.extraCosts = []; }, x => { x.extraCosts[0].c = 0; }]) { const x = J(get()); wie(x); assert(a.openCosts(x).length === 1); }
  /* Änderungen öffnen den Punkt wieder; Titel, Notiz, Budget nicht */
  const wieder = { persons: 3, end: '2027-01-04', stayId: 'anders', place: 'anders', origin: 'Berlin', activeOfferId: null };
  for (const k in wieder) { const x = J(get()); x[k] = wieder[k]; assert(a.openCosts(x).includes('Parken und gegebenenfalls Maut prüfen'), k); }
  for (const [k, v] of [['title', 'Neu'], ['notes', 'x'], ['budget', 1]]) { const x = J(get()); x[k] = v; assert.equal(a.openCosts(x).length, 0, k); }
  /* erneut klären aktualisiert denselben Posten und räumt alte Markierungen auf */
  { const x = J(get()); x.origin = 'Berlin'; assert(a.Store.put(x)); }
  assert.throws(() => klaeren(get(), 'parken', { none: true }), /noch „Parken und Maut“/);
  assert(klaeren(get(), 'parken', { amount: '60' }).ok);
  assert.deepEqual(J(get().extraCosts.map(e => e.c)), [60]); assert.equal(Object.keys(get().deadlineAck).length, 1);
  assert(run('f5KlaerSheet')(get(), 'parken').includes('value="60"'));
}
/* Format 2: erst nach Bestätigung; Variante erbt keine Klärung; fehlender Preis nicht abhakbar; ohne Recht kein Knopf */
{
  const { a, run } = makeApp(); a.Store.setScope('guest');
  const t = bookedTrip(a); t.offers[0].validUntil = '2099-12-31'; assert(a.Store.put(J(t))); const get = () => a.Store.get(t.id), vor = J(get());
  assert.equal(run('f5Klaeren')(get(), 'parken', { amount: '20' }).needsConfirm, 'format5'); assert.deepEqual(J(get()), vor);
  assert(run('f5Klaeren')(get(), 'parken', { amount: '20' }, { confirmed: true }).ok); assert.equal(get().schemaVersion, 5);
  const leer = a.newTrip({ id: 'tleer', nights: 2, dateMode: 'open', travel: 'bahn' });
  const it = a.openCostItems(leer); assert(it.length && it.every(x => !x.key), 'Unterkunft und Ticket fehlen: nicht abhakbar'); assert(!a.klaerListe(leer).includes('klaer-open'));
  const kein = makeApp({ noWrite: true }); assert(!kein.a.klaerListe(t).includes('klaer-open'), 'ohne Schreibrecht kein Knopf');
  const kaputt = J(vor); kaputt.deadlineAck = ['x']; assert.equal(a.openCosts(kaputt).length, 1);
}
/* Befunde der Durchsicht: geschützte Posten, Umbenennen, doppelte Posten, Reiseweg, Obergrenze, nächster Schritt */
{
  const { a, run } = makeApp(); a.Store.setScope('guest'); const K = run('f5Klaeren'), Z = run('f5KlaerZurueck');
  const t = bookedTrip(a, 5); t.offers[0].validUntil = '2099-12-31'; assert(a.Store.put(J(t))); const get = () => a.Store.get(t.id);
  assert(K(get(), 'parken', { amount: '45' }).ok); const id = get().extraCosts[0].id;
  { const x = J(get()); x.extraCosts[0].t = 'Tiefgarage'; assert(a.Store.put(x)); }
  assert(Z(get(), 'parken').ok); assert.equal(a.openCosts(get()).length, 1, 'zurückgenommen'); assert(K(get(), 'parken', { amount: '50' }).ok);
  assert.deepEqual(J(get().extraCosts), [{ id, t: 'Tiefgarage', c: 50, note: '' }], 'umbenannter Posten wird aktualisiert, kein zweiter');
  { const x = J(get()); x.ledger = Object.assign({}, x.ledger, { ['xc:' + id]: { status: 'gebucht', paid: 50 } }); assert(a.Store.put(x)); }
  const vor = J(get()); assert.throws(() => K(get(), 'parken', { amount: '60' }), /geschützt/); assert.deepEqual(J(get()), vor);
  assert.throws(() => K(get(), 'parken', { amount: '99999999999' }), /zu groß/);
  for (const [k, v] of [['legs', [{ name: 'Rom', nights: 1 }]], ['transport', { out: [{ mode: 'auto', from: { name: 'A' }, to: { name: 'B' } }], back: [] }]]) {
    const x = J(get()); x[k] = v; if (k === 'transport') { assert.notEqual(a.openCostItems(x).find(i => i.punkt === 'parken')?.key, a.openCostItems(get()).find(i => i.punkt === 'parken').key); continue; }
    assert(a.openCosts(x).includes('Parken und gegebenenfalls Maut prüfen'), k); }
  const doppelt = J(get()); doppelt.extraCosts = [1, 2].map(i => ({ id: 'kd' + i, t: 'Parken und Maut', c: 45, note: '' }));
  assert(a.openCosts(doppelt).some(x => /2 Posten „Parken und Maut“: möglicherweise doppelt/.test(x)));
  const geb = J(get()); geb.extraCosts = [{ id: 'kg1', t: 'Endreinigung und Gebühren', c: 80, note: '' }];
  assert(a.openCosts(geb).some(x => /Gebühren im Angebot: möglicherweise doppelt/.test(x)));
  { const x = J(geb); x.offers[0].cancel = { on: '2026-12-02', fee: 0 }; assert(!a.openCosts(x).some(y => /doppelt/.test(y)), 'storniertes Angebot zählt nicht'); }
  const g = a.silvesterTemplate(); Object.assign(g, J(geb), { id: 'tgeb', ledger: { 'xc:kg1': { status: 'gebucht', paid: 80 } } }); assert(a.Store.put(J(g))); const gg = () => a.Store.get('tgeb');
  const doppelte = () => a.openCosts(gg()).filter(y => /doppelt/.test(y)).length;
  assert.equal(doppelte(), 1); assert(run('f5KlaerSheet')(gg(), 'angebot-gebuehren').includes('Sind getrennte Kosten'));
  assert(K(gg(), 'angebot-gebuehren', { none: true }).ok); assert.equal(doppelte(), 0, 'auch bei gebuchtem Posten lösbar'); a.validateExtras(gg());
  { /* Cloud (jsonb) liefert andere Schlüsselreihenfolge: Klärung bleibt */
    const dreh = v => Array.isArray(v) ? v.map(dreh) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).reverse().map(k => [k, dreh(v[k])])) : v;
    const x = J(gg()); x.transport = { out: [{ mode: 'auto', from: { name: 'A', lat: 1 }, to: { name: 'B', lat: 2 } }], back: [] };
    assert(!a.openCosts(dreh(J(gg()))).some(y => /doppelt/.test(y))); assert.deepEqual(J(a.openCostItems(dreh(x)).map(i => i.key)), J(a.openCostItems(x).map(i => i.key))); }
  { const x = J(gg()); x.offers[0].price = 700; assert(a.openCosts(x).some(y => /doppelt/.test(y)), 'anderer Preis: wieder offen'); }
  const s = a.silvesterTemplate(); s.schemaVersion = 5; s.kmSrc = 'schaetzung'; s.routeKm = null; s.km = 180; assert(a.Store.put(J(s)));
  const schritt = () => run('planningNextSteps')(a.Store.get(s.id)).some(x => /Fahrstrecke prüfen/.test(JSON.stringify(x)));
  if (a.openCostItems(a.Store.get(s.id)).some(x => x.punkt === 'strecke')) { assert(schritt()); assert(K(a.Store.get(s.id), 'strecke', { none: true }).ok); assert(!schritt(), 'geklärte Strecke ist kein nächster Schritt'); } else assert.fail('Strecke sollte offen sein');
}
console.log('Offene Kostenangaben: klären mit Betrag oder ohne Kosten, wieder öffnen bei Änderungen, kein stiller Nullbetrag, Format-Bestätigung, Rechte geprüft. Kein Browser-/iPhone-Test.');
