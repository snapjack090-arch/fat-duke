// Plakt hoofdstukken aan elkaar tot een lange video: node plak.mjs <uit.mp4> <h1.mp4> <h2.mp4> ...
// Alle delen moeten met maak.mjs gemaakt zijn en hetzelfde formaat hebben. Schrijft ook <uit>.hoofdstukken.txt met starttijden voor YouTube.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [, , out, ...delen] = process.argv;
if (!out || !delen.length) throw new Error('Gebruik: node plak.mjs <uit.mp4> <h1.mp4> <h2.mp4> ...');
const ffmpeg = process.env.FFMPEG ?? 'ffmpeg';
const ffprobe = process.env.FFPROBE ?? ffmpeg.replace(/ffmpeg(\.exe)?$/, 'ffprobe$1');
const meet = (f) => {
  const s = JSON.parse(execFileSync(ffprobe, ['-v', 'error', '-show_entries', 'stream=codec_type,width,height,nb_frames', '-of', 'json', f], { encoding: 'utf8' })).streams;
  const v = s.find((x) => x.codec_type === 'video');
  if (!v || !s.some((x) => x.codec_type === 'audio')) throw new Error(`${f}: beeld of geluid ontbreekt`);
  return { maat: `${v.width}x${v.height}`, duur: Number(v.nb_frames) / 24 };
};
const info = delen.map(meet);
if (new Set(info.map((x) => x.maat)).size > 1) throw new Error(`Verschillende formaten: ${info.map((x) => x.maat).join(', ')}`);

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fatduke-'));
try {
  const list = path.join(tmp, 'lijst.txt');
  // duration per deel: anders schuift het beeld bij elke las een paar beelden op, omdat het geluidsspoor net iets langer is
  fs.writeFileSync(list, delen.map((f, i) => `file '${path.resolve(f).replace(/\\/g, '/').replace(/'/g, "'\\''")}'\nduration ${info[i].duur.toFixed(6)}`).join('\n'));
  // Geluid per deel op exact de lengte van het beeld, zodat het nooit gaat verschuiven.
  // Tijdstempels eerst opnieuw uit de samples: loudnorm laat aan het eind van elk deel sprongen achter.
  const audio = info.map((x, i) => `[${i + 1}:a]asetpts=N/SR/TB,apad,atrim=0:${x.duur.toFixed(6)},asetpts=PTS-STARTPTS[a${i}]`).join(';');
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, ...delen.flatMap((f) => ['-i', f]),
    '-filter_complex', `${audio};${info.map((_, i) => `[a${i}]`).join('')}concat=n=${delen.length}:v=0:a=1[a]`,
    '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], { stdio: 'inherit' });
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
let t = 0;
const tijden = info.map((x, i) => {
  const s = Math.floor(t);
  t += x.duur;
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} Hoofdstuk ${i + 1}`;
});
fs.writeFileSync(`${out.replace(/\.mp4$/, '')}.hoofdstukken.txt`, tijden.join('\n') + '\n');
const mb = fs.statSync(out).size / 1e6;
console.log(`klaar: ${out}, ${t.toFixed(1)} s, ${mb.toFixed(1)} MB`);
if (mb > 95) console.log('LET OP: groter dan 95 MB. GitHub weigert bestanden vanaf 100 MB; maak de delen opnieuw met een hogere CRF, bijvoorbeeld CRF=24.');
