// Luisterproef: alle 22 stemmingen (elk 10 s), daarna de effecten. node ontwerp-geluid.mjs <uitmap>
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import { SpoorMix, SR } from '../../../assets/spoor-muziek.mjs';
const uit = process.argv[2], hier = path.dirname(fileURLToPath(import.meta.url));
const db = (b, a = 0, z = b.length) => { let s = 0, p = 0; for (let i = a; i < z; i++) { s += b[i] ** 2; p = Math.max(p, Math.abs(b[i])); } return [20 * Math.log10(Math.sqrt(s / (z - a)) + 1e-9), p]; };
const m = new SpoorMix(220);
for (let h = 1; h <= 22; h++) { m.muziek(h, (h - 1) * 10, h * 10 - 0.6); const [r, p] = db(m.b, (h - 1) * 10 * SR, (h * 10 - 0.6) * SR); console.log(`muziek ${h}: ${r.toFixed(1)} dB, piek ${p.toFixed(2)}`); }
m.schrijf(path.join(uit, 'muziek.wav'));
const FX = { thema: (q) => q.thema(0, { toet: true, bpm: 130 }), stoomfluit: (q) => q.stoomfluit(0), stoomtrein: (q) => q.stoomtrein(0, 3), houtwieltjes: (q) => q.houtwieltjes(0, 2), stoombel: (q) => q.stoombel(0), touwpiep: (q) => q.touwpiep(0), mandstoot: (q) => q.mandstoot(0), plankje: (q) => q.plankje(0), haakje: (q) => q.haakje(0), drogetik: (q) => q.drogetik(0), stopwatch: (q) => q.stopwatch(0), knip: (q) => q.knip(0), gejuich: (q) => q.gejuich(0), geroezemoes: (q) => q.geroezemoes(0, 3), brand: (q) => q.brand(0, 3), dreiging: (q) => q.dreiging(0), stoelschuif: (q) => q.stoelschuif(0), uil: (q) => q.uil(0), slot: (q) => q.slot(0), stempelslag: (q) => q.stempelslag(0), potlood: (q) => q.potlood(0, 1.5), blaas: (q) => q.blaas(0) };
const a = new SpoorMix(Object.keys(FX).length * 4);
Object.entries(FX).forEach(([k, f], i) => { const q = new SpoorMix(4); f(q); const [r, p] = db(q.b); console.log(`${k}: piek ${p.toFixed(2)}`); for (let j = 0; j < q.b.length; j++) a.b[i * 4 * SR + j] += q.b[j]; });
a.schrijf(path.join(uit, 'effecten.wav'));
// Stemmarge met muziek en geroezemoes in hoofdstuk 1 en 2
const plan = JSON.parse(fs.readFileSync(path.join(hier, 'tijdplan.json'), 'utf8')).hoofdstukken;
for (const h of [1, 2]) { const H = plan[h - 1], q = new SpoorMix(H.DUUR); q.muziek(h, 0, H.DUUR); if (h === 1) { q.brand(0, 14); q.geroezemoes(0, 13); } q.stem(path.join(hier, 'stem/kort'), H.STEM, { eerste: H.eersteRegel }); q.schrijf(path.join(uit, `h${h}-proef.wav`)); }
