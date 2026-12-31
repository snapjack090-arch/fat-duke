// Zelfgemaakte geluiden en muziek (synthese), dus zonder licentie van anderen.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
export const SR = 48000;

let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

export class Mix {
  constructor(sec) { this.b = new Float32Array(Math.ceil(sec * SR)); }
  // fn(tijd sinds start, index) geeft een sample
  add(t0, dur, gain, fn) {
    const s = Math.round(t0 * SR), n = Math.round(dur * SR);
    for (let i = 0; i < n && s + i < this.b.length; i++) if (s + i >= 0) this.b[s + i] += gain * fn(i / SR, i);
  }
  ruis(t0, dur, gain, cut, env) {
    let l = 0, m = 0;
    this.add(t0, dur, gain, (t) => { const a = 1 - Math.exp((-2 * Math.PI * (typeof cut === 'function' ? cut(t) : cut)) / SR); l += a * (rnd() - l); m += a * (l - m); return m * env(t) * 3; });
  }
  toon(t0, dur, gain, freq, env) {
    let ph = 0;
    this.add(t0, dur, gain, (t) => { ph += (2 * Math.PI * freq(t)) / SR; return Math.sin(ph) * env(t); });
  }
  wind(t0, dur, gain) { this.ruis(t0, dur, gain, (t) => 420 + 220 * Math.sin(t * 1.7), (t) => Math.min(1, t * 4, (dur - t) * 4) * (0.7 + 0.3 * Math.sin(t * 2.3))); }
  klap(t0, gain = 1) {
    this.toon(t0, 0.4, gain * 0.75, (t) => 45 + 95 * Math.exp(-t * 22), (t) => Math.exp(-t * 11));
    this.ruis(t0, 0.3, gain * 0.95, (t) => 500 + 3200 * Math.exp(-t * 26), (t) => Math.exp(-t * 15));
    this.ruis(t0 + 0.05, 0.22, gain * 0.5, (t) => 900 + 700 * Math.sin(t * 90), (t) => Math.exp(-t * 16));
  }
  plons(t0, gain = 1) {
    this.toon(t0, 0.16, gain * 0.5, (t) => 220 + 3600 * t, (t) => Math.sin(Math.min(1, t / 0.16) * Math.PI));
    this.ruis(t0, 0.5, gain * 0.7, (t) => 2600 * Math.exp(-t * 5) + 500, (t) => Math.exp(-t * 8));
  }
  bubbel(t0, gain, f0) { this.toon(t0, 0.07, gain, (t) => f0 + f0 * 9 * t, (t) => Math.sin((t / 0.07) * Math.PI)); }
  tik(t0, gain = 1) { [2130, 3370, 5210, 7020].forEach((h, i) => this.toon(t0, 0.5, (gain * 0.28) / (i + 1), () => h, (t) => Math.exp(-t * (9 + i * 5)))); }
  kauw(t0, gain = 1) { this.ruis(t0, 0.13, gain, (t) => 700 + 600 * Math.sin(t * 60), (t) => Math.sin((t / 0.13) * Math.PI)); }
  vleugel(t0, gain = 1) { this.ruis(t0, 0.42, gain, (t) => 250 + 900 * Math.sin((t / 0.42) * Math.PI), (t) => Math.sin((t / 0.42) * Math.PI) ** 2); }
  kokhals(t0, gain = 1) {
    let ph = 0;
    this.add(t0, 0.5, gain, (t) => { ph += (118 - 70 * t + 9 * Math.sin(t * 130)) / SR; const w = 2 * (ph % 1) - 1; return (w * 0.6 + rnd() * 0.25) * (0.55 + 0.45 * Math.sin(t * 175)) * Math.sin(Math.min(1, t / 0.5) * Math.PI); });
  }
  // Koperstoot: gestapelde zaagtanden met een filter dat dichtgaat
  koper(t0, noten, dur, gain = 1) {
    const ph = noten.map(() => 0); let l = 0, m = 0;
    this.add(t0, dur, gain, (t) => {
      let s = 0;
      noten.forEach((h, i) => { ph[i] += (h * (1 + 0.003 * Math.sin(t * 31 + i))) / SR; s += 2 * (ph[i] % 1) - 1; });
      const a = 1 - Math.exp((-2 * Math.PI * (260 + 1900 * Math.exp(-t * 3.2))) / SR);
      l += a * (s / noten.length - l); m += a * (l - m);
      return m * Math.min(1, t * 45) * Math.exp(-t * 1.9) * Math.min(1, (dur - t) * 12);
    });
  }
  // Getokkelde bas (Karplus-Strong)
  bas(t0, h, gain = 1, dur = 0.9) {
    const n = Math.round(SR / h), r = Float32Array.from({ length: n }, rnd); let prev = 0;
    for (let k = 0; k < 6; k++) for (let i = 0; i < n; i++) r[i] = (r[i] + r[(i + 1) % n]) / 2;
    this.add(t0, dur, gain * 2.4, (t, i) => { const v = r[i % n]; r[i % n] = 0.996 * 0.5 * (v + prev); prev = v; return v * Math.min(1, (dur - t) * 20); });
  }
  // ---------- Ballonrel van Leicester ----------
  // Zaagtand met vrij verloop van toonhoogte en filter; basis voor trompet, touw en leeglopen
  zaag(t0, dur, gain, freq, cut, env) {
    let ph = 0, l = 0, m = 0;
    this.add(t0, dur, gain, (t) => { ph += freq(t) / SR; const a = 1 - Math.exp((-2 * Math.PI * cut(t)) / SR); l += a * (2 * (ph % 1) - 1 - l); m += a * (l - m); return m * env(t); });
  }
  // glij: halve tonen omhoog of omlaag aan het eind, voor een valse uithaal
  trompet(t0, h, dur, gain = 1, glij = 0) {
    for (const d of [1, 1.004]) this.zaag(t0, dur, gain * 0.5, (t) => h * d * (1 + 0.004 * Math.sin(t * 34)) * 2 ** ((glij * (t / dur) ** 1.6) / 12), (t) => 900 + 2600 * Math.exp(-t * 5), (t) => Math.min(1, t * 60) * Math.min(1, (dur - t) * 25) * (0.7 + 0.3 * Math.exp(-t * 8)));
  }
  krak(t0, dur, gain = 1) { this.zaag(t0, dur, gain, (t) => 38 + 34 * Math.sin((t / dur) * Math.PI) + 9 * Math.sin(t * 41), () => 1500, (t) => Math.sin((t / dur) * Math.PI) ** 2); }
  // Geroezemoes zonder woorden: losse, zingende ruisbanden. sterk(t) is het verloop
  menigte(t0, dur, gain, sterk = () => 1) {
    for (let i = 0; i < 7; i++) {
      const h = 105 + i * 23, v = 3.1 + ((i * 1.7) % 2.3), fz = i * 1.9;
      this.zaag(t0, dur, gain * 0.24, (t) => h * (1 + 0.09 * Math.sin(t * v + fz) + 0.05 * Math.sin(t * v * 2.7)), (t) => 520 + 300 * Math.sin(t * v * 1.9 + fz), (t) => Math.max(0, Math.sin(t * v * 1.3 + fz)) ** 0.7 * sterk(t) * Math.min(1, t * 6, (dur - t) * 6));
    }
    this.ruis(t0, dur, gain * 0.4, (t) => 700 + 250 * Math.sin(t * 5.3), (t) => sterk(t) * Math.min(1, t * 6, (dur - t) * 6));
  }
  slik(t0, gain = 1) { this.toon(t0, 0.11, gain, (t) => 330 - 1500 * t, (t) => Math.sin((t / 0.11) * Math.PI)); this.toon(t0 + 0.14, 0.13, gain * 0.9, (t) => 150 + 1500 * t, (t) => Math.sin((t / 0.13) * Math.PI)); }
  fluister(t0, dur, gain = 1) { let l = 0; this.add(t0, dur, gain, (t) => { const w = rnd(); l += 0.35 * (w - l); return (w - l) * Math.max(0, Math.sin(t * 36 + 2 * Math.sin(t * 11))) * Math.min(1, t * 20, (dur - t) * 20); }); }
  kuch(t0, gain = 1) { for (const [d, k] of [[0, 1], [0.19, 0.7]]) { this.ruis(t0 + d, 0.15, gain * k, (t) => 1500 - 5000 * t, (t) => Math.min(1, t * 90) * Math.exp(-t * 20)); this.zaag(t0 + d, 0.13, gain * k * 0.5, (t) => 190 - 500 * t, () => 800, (t) => Math.min(1, t * 90) * Math.exp(-t * 22)); } }
  // Piepend leeglopen, steeds hoger
  leeglopen(t0, dur, gain = 1) {
    const k = (t) => t / dur, env = (t) => Math.min(1, t * 12, (dur - t) * 30) * (0.75 + 0.25 * Math.sin(t * (60 + 90 * k(t))));
    this.zaag(t0, dur, gain * 0.55, (t) => 230 * 2 ** (3.1 * k(t) ** 1.4) * (1 + 0.05 * Math.sin(t * 23) + 0.025 * Math.sin(t * 71)), (t) => 1400 + 3200 * k(t), env);
    let l = 0; this.add(t0, dur, gain * 0.13, (t) => { const w = rnd(); l += 0.3 * (w - l); return (w - l) * env(t) * (1 - 0.6 * k(t)); });
  }
  scheur(t0, gain = 1, dur = 0.3) { let v = 0, l = 0; this.add(t0, dur, gain, (t, i) => { if (i % Math.max(40, Math.round(420 - 1100 * t)) === 0) v = 1; v *= 0.985; const w = rnd(); l += 0.25 * (w - l); return (w - l * 0.6) * (0.25 + v) * Math.min(1, t * 60) * Math.min(1, (dur - t) * 14); }); }
  // Politiefluit; val: laatste seconden waarin hij wegsterft
  fluit(t0, dur, gain = 1, val = 0.3) { for (const h of [2250, 2790]) this.toon(t0, dur, gain * 0.5, (t) => h * (1 + 0.012 * Math.sin(t * 190)) * (t > dur - val ? 1 - 0.55 * ((t - dur + val) / val) : 1), (t) => Math.min(1, t * 50) * Math.min(1, (dur - t) / val) * (0.6 + 0.4 * Math.sin(t * 190))); }
  oplaai(t0, dur, gain = 1) { this.ruis(t0, dur, gain, (t) => 180 + 1500 * Math.exp(-t * 2.2), (t) => Math.min(1, t * 9) * (0.35 + 0.65 * Math.exp(-t * 2.6)) * Math.min(1, (dur - t) * 5)); }
  // Knetterend vuur: korte tikjes op vaste, onregelmatige momenten
  knetter(t0, dur, gain = 1) {
    this.ruis(t0, dur, gain * 0.35, (t) => 260 + 90 * Math.sin(t * 7), (t) => Math.min(1, t * 5, (dur - t) * 40));
    for (let t = 0.03, i = 0; t < dur - 0.03; t += 0.035 + ((i * 37) % 19) / 110, i++) { let l = 0; const q = 0.3 + ((i * 53) % 10) / 14; this.add(t0 + t, 0.025, gain * q, (x) => { const w = rnd(); l += 0.5 * (w - l); return (w - l * 0.3) * Math.exp(-x * 260); }); }
  }
  knal(t0, gain = 1) { this.ruis(t0, 0.09, gain * 1.6, (t) => 9000 * Math.exp(-t * 40) + 700, (t) => Math.exp(-t * 60)); this.toon(t0, 0.12, gain * 0.9, (t) => 130 + 700 * Math.exp(-t * 60), (t) => Math.exp(-t * 38)); }
  // Maakt een stuk echt stil: alles wat al gemengd is gaat naar nul
  stilte(t0, t1, vloei = 0.012) { for (let i = Math.max(0, Math.round((t0 - vloei) * SR)); i < Math.min(this.b.length, Math.round(t1 * SR)); i++) this.b[i] *= Math.max(0, (t0 - i / SR) / vloei); }
  wav(file, t0, gain = 1) {
    const flac = file.replace(/wav$/, 'flac'); // op GitHub staan alleen flacs; de wav wordt er hier uit gemaakt
    if (!fs.existsSync(file) && fs.existsSync(flac)) execFileSync(process.env.FFMPEG ?? 'ffmpeg', ['-v', 'error', '-y', '-i', flac, '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', file]);
    const b = fs.readFileSync(file); let p = 12, rate = 0, data;
    while (p < b.length - 8) { const id = b.toString('ascii', p, p + 4), len = b.readUInt32LE(p + 4); if (id === 'fmt ') rate = b.readUInt32LE(p + 12); if (id === 'data') { data = b.subarray(p + 8, p + 8 + len); break; } p += 8 + len + (len % 2); }
    if (rate !== SR || !data) throw new Error(`${file}: verwacht 48 kHz 16-bit mono`);
    this.add(t0, data.length / 2 / SR, gain, (_, i) => (i * 2 + 1 < data.length ? data.readInt16LE(i * 2) / 32768 : 0));
  }
  // Mengt alle stemregels en dempt de rest eronder. Roep dit als laatste aan, vlak voor schrijf().
  // map: de map kort/ van stem.mjs; starts: starttijd per regel. Meldt regels die te weinig boven de rest uitkomen.
  stem(map, starts, { gain = 1.25, niveau = 0.2, eerste = 1 } = {}) {
    const duur = JSON.parse(fs.readFileSync(`${map}/duren.json`, 'utf8'));
    const regel = (k) => k + eerste - 1;
    starts.forEach((t, k) => this.demp(t, t + duur[regel(k)], niveau));
    const rest = this.b.slice();
    starts.forEach((t, k) => {
      if (k && t < starts[k - 1] + duur[regel(k - 1)]) console.log(`LET OP: stemregel ${regel(k) + 1} begint voordat regel ${regel(k)} klaar is`);
      if ((t + duur[regel(k)]) * SR > this.b.length) console.log(`LET OP: stemregel ${regel(k) + 1} loopt door na het einde`);
      this.wav(`${map}/r${regel(k) + 1}.wav`, t, gain);
    });
    const rms = (haal, t, d) => { let s = 0; const a = Math.round(t * SR), n = Math.round(d * SR); for (let i = a; i < a + n; i++) s += haal(i) ** 2; return Math.sqrt(s / n) + 1e-9; };
    const marge = starts.map((t, k) => 20 * Math.log10(rms((i) => (this.b[i] ?? 0) - (rest[i] ?? 0), t, duur[regel(k)]) / rms((i) => rest[i] ?? 0, t, duur[regel(k)])));
    marge.forEach((m, k) => { if (m < 10) console.log(`LET OP: stemregel ${regel(k) + 1} ligt maar ${m.toFixed(1)} dB boven de rest (minimaal 10)`); });
    console.log(`stem: ${starts.length} regels, kleinste marge ${Math.min(...marge).toFixed(1)} dB`);
  }
  // Zet alles wat al gemengd is zachter tussen t0 en t1, zodat de stem verstaanbaar blijft
  demp(t0, t1, niveau, vloei = 0.09) {
    for (let i = Math.max(0, Math.round((t0 - vloei) * SR)); i < Math.min(this.b.length, (t1 + vloei) * SR); i++) {
      const t = i / SR, k = Math.min(1, (t - t0 + vloei) / vloei, (t1 + vloei - t) / vloei);
      this.b[i] *= 1 + (niveau - 1) * Math.max(0, k);
    }
  }
  schrijf(file) {
    const n = this.b.length, o = Buffer.alloc(44 + n * 2);
    o.write('RIFF', 0); o.writeUInt32LE(36 + n * 2, 4); o.write('WAVEfmt ', 8); o.writeUInt32LE(16, 16); o.writeUInt16LE(1, 20); o.writeUInt16LE(1, 22);
    o.writeUInt32LE(SR, 24); o.writeUInt32LE(SR * 2, 28); o.writeUInt16LE(2, 32); o.writeUInt16LE(16, 34); o.write('data', 36); o.writeUInt32LE(n * 2, 40);
    for (let i = 0; i < n; i++) o.writeInt16LE(Math.round(Math.tanh(this.b[i] * 0.8) * 32000), 44 + i * 2);
    fs.writeFileSync(file, o);
  }
}
