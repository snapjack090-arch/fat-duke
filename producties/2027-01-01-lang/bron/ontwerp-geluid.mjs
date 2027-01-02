// Meet en schrijft geluidsproeven: node producties/2027-01-01-lang/bron/ontwerp-geluid.mjs <uitmap>
// muziek.wav: alle 25 stemmingen, elk 12 s. effecten.wav: alle effecten op volgorde van scène, elk 3 s. h1.wav en h2.wav: proefmix met stem.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WestiesMix, EFFECT, STEMMING, SR } from '../../../assets/westies-muziek.mjs';
import { SpoorMix2 } from '../../../assets/spoor-muziek2.mjs';
const hier = path.dirname(fileURLToPath(import.meta.url)), uit = process.argv[2], PLAN = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'))).hoofdstukken;
const n = Object.keys(STEMMING).length, a = new WestiesMix({ DUUR: n * 12, regels: [] });
for (let h = 1; h <= n; h++) a.muziek(h, { t0: (h - 1) * 12, t1: h * 12 - 0.5 });
let p = 0; for (const x of a.b) p = Math.max(p, Math.abs(x)); console.log(`muziek: ${n} stemmingen, piek ${p.toFixed(2)}`); a.schrijf(path.join(uit, 'muziek.wav'));
const sc = Object.keys(EFFECT), e = new SpoorMix2(sc.length * 3);
sc.forEach((s, i) => { const [naam, fn, d] = EFFECT[s], q = new SpoorMix2(4); fn(q); let pk = 0, laatst = 0; for (const x of q.b) pk = Math.max(pk, Math.abs(x)); q.b.forEach((x, k) => { if (Math.abs(x) > pk * 0.03) laatst = k / SR; }); if (!(pk > 0) || laatst > d + 0.25) console.log(`LET OP: effect ${s} ${naam}: piek ${pk.toFixed(2)}, loopt tot ${laatst.toFixed(2)} s, tabel zegt ${d}`); q.b.forEach((x, k) => { if (k < 3 * SR) e.b[i * 3 * SR + k] += (x / pk) * 0.3; }); });
e.schrijf(path.join(uit, 'effecten.wav')); console.log(`effecten: ${sc.length}`);
const M1 = new WestiesMix(PLAN[0]); M1.muziek(1, { stiltes: [[22.9, 26.9]] }); M1.effect(2, 23.4); M1.effect(3, 32.55); M1.klaar(path.join(hier, 'stem/kort'), path.join(uit, 'h1.wav'));
const M2 = new WestiesMix(PLAN[1]); M2.muziek(2, { stiltes: [[23.3, 25.4]] }); M2.effect(4, 4.33); M2.klaar(path.join(hier, 'stem/kort'), path.join(uit, 'h2.wav'));
for (const f of [() => new WestiesMix(PLAN[0]).effect(1, 0), () => new WestiesMix(PLAN[0]).effect(2, 22), () => { const q = new WestiesMix(PLAN[0]); q.effect(2, 23.4); q.effect(2, 23.5); }]) try { f(); console.log('LET OP: regel werd niet afgedwongen'); } catch (x) { console.log(`afgedwongen: ${x.message}`); }
