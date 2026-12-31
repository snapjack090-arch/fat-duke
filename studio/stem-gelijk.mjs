// Zet alle stemregels in een map op precies hetzelfde volume en bewaart ze ook als flac: node studio/stem-gelijk.mjs <map/kort>
// Nodig omdat loudnorm regels korter dan 3 seconden veel zachter maakt dan langere. De wav's gaan niet mee naar GitHub, de flacs wel.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const map = process.argv[2], DOEL = -18, MAX = 0.84, H = 240;
if (!map) throw new Error('Gebruik: node studio/stem-gelijk.mjs <map/kort>');
const niveau = (x) => {
  const e = [];
  for (let k = 0; k + 2400 <= x.length; k += 2400) { let s = 0; for (let j = 0; j < 2400; j++) s += x[k + j] ** 2; e.push(s / 2400); }
  const a = e.filter((v) => v > 1e-4);
  if (!a.length) throw new Error('regel zonder hoorbare stem');
  return 10 * Math.log10(a.reduce((p, v) => p + v, 0) / a.length);
};
// Versterkt en begrenst pieken; de begrenzer kijkt 5 ms vooruit en beweegt vloeiend, zodat hij niet klikt
const zet = (x, g) => {
  const n = x.length, nodig = x.map((v) => Math.min(1, MAX / Math.max(1e-9, Math.abs(v * g)))), laagste = new Float64Array(n), q = [];
  for (let k = 0, h = 0; k < n + H; k++) {
    if (k < n) { while (q.length > h && nodig[q[q.length - 1]] >= nodig[k]) q.pop(); q.push(k); }
    const c = k - H;
    if (c >= 0) { while (q[h] < c - H) h++; laagste[c] = nodig[q[h]]; }
  }
  const op = (k) => laagste[Math.min(n - 1, Math.max(0, k))];
  let s = 0;
  for (let k = -H; k <= H; k++) s += op(k);
  return x.map((v, k) => { const t = s / (2 * H + 1); s += op(k + H + 1) - op(k - H); return v * g * t; });
};
const files = fs.readdirSync(map).filter((f) => /^r\d+\.wav$/.test(f));
for (const f of files) {
  const p = path.join(map, f), b = fs.readFileSync(p);
  if (b.readUInt32LE(24) !== 48000 || b.toString('ascii', 36, 40) !== 'data') throw new Error(`${f}: verwacht een kale wav van 48 kHz`);
  let x = Float64Array.from({ length: (b.length - 44) / 2 }, (_, k) => b.readInt16LE(44 + 2 * k) / 32768);
  for (let i = 0; i < 3; i++) x = zet(x, 10 ** ((DOEL - niveau(x)) / 20));
  x.forEach((v, k) => b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), 44 + 2 * k));
  fs.writeFileSync(p, b);
  // De stem is van zichzelf 24 kHz, dus dit scheelt ruimte zonder hoorbaar verlies
  execFileSync(process.env.FFMPEG ?? 'ffmpeg', ['-v', 'error', '-y', '-i', p, '-ar', '24000', '-c:a', 'flac', '-compression_level', '12', '-fflags', '+bitexact', p.replace(/wav$/, 'flac')]);
}
console.log(`${files.length} regels op ${DOEL} dB`);
