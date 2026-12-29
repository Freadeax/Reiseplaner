/* Testuhr: verschiebt Date im Node-Prozess und in jedem danach erzeugten vm-Kontext auf einen Startzeitpunkt; die Uhr läuft weiter.
   In einem Test:  require('./uhr.cjs')('2026-11-16T12:00:00+01:00');   (vor dem ersten vm.createContext)
   Für alle Tests: RP_TESTUHR=2027-07-01T12:00:00Z node -r ./tests/uhr.cjs tests/x.cjs   (npm run test:zukunft)
   Ein fester Aufruf im Test geht der Umgebungsvariable vor. Kein eigener Test. */
const vm = require('vm');
const R = Date, createContext = vm.createContext;
const patch = `(off => { const R = Date.__echt || Date; /* ein übergebenes, schon verschobenes Date nicht noch einmal verschieben */
  function D(...a) { return new.target ? Reflect.construct(R, a.length ? a : [D.now()], new.target) : new R(D.now()).toString(); }
  D.prototype = R.prototype; D.parse = R.parse; D.UTC = R.UTC; D.now = () => R.now() + off;
  Object.defineProperty(D, 'length', { value: 7 }); Object.defineProperty(D, '__echt', { value: R }); globalThis.Date = D; })`;
function setzeUhr(start) {
  const ms = R.parse(start); if (!Number.isFinite(ms)) throw new Error('Testuhr: ungültiger Zeitpunkt ' + start);
  const off = ms - R.now();
  globalThis.Date = R; vm.runInThisContext(patch)(off);
  vm.createContext = (...a) => { const c = createContext(...a); vm.runInContext(patch, c)(off); return c; };
}
module.exports = setzeUhr;
if (process.env.RP_TESTUHR) setzeUhr(process.env.RP_TESTUHR);
