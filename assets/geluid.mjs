// Zelfgemaakte geluiden en muziek (synthese), dus zonder licentie van anderen.
import fs from 'node:fs';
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
  wav(file, t0, gain = 1) {
    const b = fs.readFileSync(file); let p = 12, rate = 0, data;
    while (p < b.length - 8) { const id = b.toString('ascii', p, p + 4), len = b.readUInt32LE(p + 4); if (id === 'fmt ') rate = b.readUInt32LE(p + 12); if (id === 'data') { data = b.subarray(p + 8, p + 8 + len); break; } p += 8 + len + (len % 2); }
    if (rate !== SR || !data) throw new Error(`${file}: verwacht 48 kHz 16-bit mono`);
    this.add(t0, data.length / 2 / SR, gain, (_, i) => (i * 2 + 1 < data.length ? data.readInt16LE(i * 2) / 32768 : 0));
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
