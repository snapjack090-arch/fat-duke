// Luisterproef van alle nieuwe effecten: node ontwerp-geluid2.mjs <uitmap>. Schrijft effecten2.wav (elk effect op een eigen plek) en effecten2.txt (tijd, naam, piek, hard)
import fs from 'node:fs';
import path from 'node:path';
import { SpoorMix2, SR } from '../../../assets/spoor-muziek2.mjs';
const uit = process.argv[2], alleen = process.argv[3]?.split(',');
const SPECIAAL = { echo: (q) => { q.klopijzer(0); q.echo(0, 0.6); }, dof: (q) => { q.gelach(0, 1.6); q.dof(0, 1.8); }, apart: null, verre: (q) => q.verre(0, 2, 0.8, (z) => z.stoomfluit(0, 1.2, 0.5)), mist: (q) => q.mist(0, 3), krekels: (q) => q.krekels(0, 3), lantaarnzoem: (q) => q.lantaarnzoem(0, 2), tunnelwind: (q) => q.tunnelwind(0, 3), gemompel: (q) => q.gemompel(0, 3), vogels: (q) => q.vogels(0, 3), water: (q) => q.water(0, 3, 0.12, { rad: true }), rails: (q) => q.rails(0, 3), metronoom: (q) => q.metronoom(0, 3), aftellen: (q) => q.aftellen(0, 4) };
const namen = Object.getOwnPropertyNames(SpoorMix2.prototype).filter((n) => n !== 'constructor' && SPECIAAL[n] !== null && (!alleen || alleen.includes(n)));
const delen = []; let t = 0, tekst = '';
for (const n of namen) {
  const q = new SpoorMix2(9.5); (SPECIAAL[n] ?? ((z) => z[n](0.02)))(q);
  let eind = 0, piek = 0, som = 0; for (let i = 0; i < q.b.length; i++) { const a = Math.abs(q.b[i]); if (!Number.isFinite(a)) throw new Error(`${n}: geen getal`); if (a > 0.002) eind = i; piek = Math.max(piek, a); } for (let i = 0; i <= eind; i++) som += q.b[i] ** 2;
  if (piek < 0.01) console.log(`LET OP: ${n} is bijna stil`); if (piek > 1.1) console.log(`LET OP: ${n} is te hard`);
  tekst += `${t.toFixed(1).padStart(6)} s  ${n.padEnd(16)} ${(eind / SR).toFixed(1)} s  piek ${piek.toFixed(2)}  ${(10 * Math.log10(som / (eind + 1) + 1e-9)).toFixed(0)} dB\n`;
  delen.push([t, q.b.slice(0, eind + 1)]); t += eind / SR + 0.6;
}
const m = new SpoorMix2(t + 0.5); for (const [a, b] of delen) { const s = Math.round(a * SR); for (let i = 0; i < b.length; i++) m.b[s + i] += b[i]; }
m.schrijf(path.join(uit, 'effecten2.wav')); fs.writeFileSync(path.join(uit, 'effecten2.txt'), tekst); console.log(tekst + `${namen.length} effecten, ${t.toFixed(0)} s`);
