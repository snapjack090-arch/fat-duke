// Stilstaande beelden:  node render.mjs beeld <bron.mjs> <uitvoermap> <schaal> <t1> <t2> ...
// Deel van de video:    node render.mjs video <bron.mjs> <uit.mp4> <eerste frame> <laatste frame (niet meegenomen)>
// De bron exporteert frame(t) en DUUR, en voor liggend beeld ook: export const FORMAAT = [1920, 1080];
// Zet FFMPEG op het pad van ffmpeg als dat niet in PATH staat. CRF bepaalt de kwaliteit (lager = beter en groter).
import { Resvg } from '@resvg/resvg-js';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const FPS = 24;
const [, , mode, src, out, ...rest] = process.argv;
const { frame, FORMAAT = [1080, 1920] } = await import(pathToFileURL(path.resolve(src)));
const [B, H] = FORMAAT;
const studio = path.dirname(fileURLToPath(import.meta.url));
const fonts = [path.join(path.dirname(studio), 'assets', 'lettertype', 'Anton-Regular.ttf')];
if (!fs.existsSync(fonts[0])) throw new Error('Lettertype Anton niet gevonden in assets/lettertype');
const beeld = (t) => {
  const svg = frame(t);
  if (/undefined|NaN/.test(svg)) throw new Error(`Tekenfout op ${t}s: onderdeel ontbreekt`);
  return svg;
};
const draw = (t, width) => {
  const r = new Resvg(beeld(t), { fitTo: { mode: 'width', value: width }, font: { fontFiles: fonts, loadSystemFonts: false, defaultFontFamily: 'Anton' } }).render();
  if (width === B && r.height !== H) throw new Error(`Beeld is ${r.width}x${r.height}, maar FORMAAT zegt ${B}x${H}`);
  return r;
};

if (mode === 'beeld') {
  const [scale, ...times] = rest.map(Number);
  fs.mkdirSync(out, { recursive: true });
  for (const t of times) fs.writeFileSync(path.join(out, `t${t.toFixed(2)}.png`), draw(t, Math.round(B * scale)).asPng());
} else {
  const [a, b] = rest.map(Number);
  // Liggende video's zijn lang: iets sterker inpakken, zodat ze onder de 100 MB van GitHub blijven
  const crf = process.env.CRF ?? (B > H ? '21' : '16');
  const ff = spawn(process.env.FFMPEG ?? 'ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${B}x${H}`, '-r', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-preset', 'fast', '-crf', crf, '-pix_fmt', 'yuv420p', '-threads', '2', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = once(ff, 'close');
  for (let i = a; i < b; i++) if (!ff.stdin.write(draw(i / FPS, B).pixels)) await once(ff.stdin, 'drain');
  ff.stdin.end();
  const [code] = await done;
  if (code) process.exit(code);
}
