// Maakt een complete lange video uit de broncode: node studio/lang.mjs <map> [processen] [--alleen 3,4]
// Leest <map>/bron/h1.mjs, geluid-h1.mjs enzovoort en schrijft <map>/video.mp4 en video.hoofdstukken.txt.
// Hoofdstukken die niet gewijzigd zijn worden niet opnieuw gerenderd. Met --alleen wordt niets geplakt,
// behalve met --proef <naam.mp4>: dan komen alleen die hoofdstukken samen in <map>/<naam.mp4> (proefstuk).
// Stopt het halverwege, start het dan gewoon opnieuw: wat af is blijft bewaard.
import { execFileSync, spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const optie = (naam) => { const i = args.indexOf(naam); return i < 0 ? null : args.splice(i, 2)[1]; };
const alleen = optie('--alleen')?.split(',').map(Number) ?? null, proef = optie('--proef');
const [map, jobs = Math.max(1, Math.floor(os.cpus().length / 2))] = args;
if (!map) throw new Error('Gebruik: node studio/lang.mjs <map> [processen] [--alleen 3,4]');
const studio = path.dirname(fileURLToPath(import.meta.url)), assets = path.join(path.dirname(studio), 'assets');
const bron = path.join(map, 'bron'), delen = path.join(map, 'delen');
const ffmpeg = process.env.FFMPEG ?? 'ffmpeg';
process.env.CRF ??= '24';
fs.mkdirSync(delen, { recursive: true });

const nrs = fs.readdirSync(bron).map((f) => /^h(\d+)\.mjs$/.exec(f)?.[1]).filter(Boolean).map(Number).sort((a, b) => a - b);
if (!nrs.length) throw new Error(`Geen hoofdstukken gevonden in ${bron}`);
nrs.forEach((n, i) => { if (n !== i + 1) throw new Error(`Hoofdstuk ${i + 1} ontbreekt`); });

// Vingerafdruk van alles wat een hoofdstuk bepaalt, los van regeleinden (Windows en Linux)
const kern = [...fs.readdirSync(assets).filter((f) => f.endsWith('.mjs')).sort().map((f) => path.join(assets, f)),
  path.join(studio, 'render.mjs'), path.join(studio, 'maak.mjs'), path.join(bron, 'tijdplan.json'), path.join(bron, 'stem', 'kort', 'duren.json')].filter((f) => fs.existsSync(f));
const afdruk = (n) => {
  const h = crypto.createHash('sha256').update(process.env.CRF);
  for (const f of [...kern, path.join(bron, `h${n}.mjs`), path.join(bron, `geluid-h${n}.mjs`)]) h.update(fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n'));
  return h.digest('hex');
};
const start = Date.now(), min = () => ((Date.now() - start) / 60000).toFixed(1);
for (const n of nrs) {
  if (alleen && !alleen.includes(n)) continue;
  const uit = path.join(delen, `h${n}.mp4`), merk = path.join(delen, `h${n}.sha`), a = afdruk(n);
  if (fs.existsSync(uit) && fs.existsSync(merk) && fs.readFileSync(merk, 'utf8') === a) { console.log(`hoofdstuk ${n}: al klaar`); continue; }
  const half = path.join(delen, `h${n}.bezig.mp4`);
  execFileSync(process.execPath, [path.join(studio, 'maak.mjs'), path.join(bron, `h${n}.mjs`), path.join(bron, `geluid-h${n}.mjs`), half, String(jobs)], { stdio: 'inherit' });
  fs.renameSync(half, uit);
  fs.writeFileSync(merk, a);
  console.log(`hoofdstuk ${n} van ${nrs.length} klaar na ${min()} min`);
}

if (!alleen || proef) {
  const keus = alleen ? nrs.filter((n) => alleen.includes(n)) : nrs;
  const ruw = path.join(delen, 'geplakt.mp4'), video = path.join(map, proef ?? 'video.mp4');
  execFileSync(process.execPath, [path.join(studio, 'plak.mjs'), ruw, ...keus.map((n) => path.join(delen, `h${n}.mp4`))], { stdio: 'inherit' });
  // Volume van het geheel naar -14 LUFS, met een begrenzer zodat pieken niet kraken
  // aac_coder fast: de standaardinstelling (twoloop) maakte in de spoorwegvideo een harde tik van +3 dB
  const lufs = (f) => Number(/I:\s+(-?[\d.]+) LUFS\s+Threshold/.exec(spawnSync(ffmpeg, ['-hide_banner', '-nostats', '-i', f, '-vn', '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1 << 26 }).stderr)?.[1]);
  const nu = lufs(ruw);
  if (!Number.isFinite(nu)) throw new Error('Kon het volume niet meten');
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', ruw, '-c:v', 'copy', '-af', `volume=${(-14 - nu).toFixed(2)}dB,alimiter=limit=0.8:level=false:latency=true,aresample=48000,asetpts=N/SR/TB`,
    '-c:a', 'aac', '-aac_coder', 'fast', '-b:a', '320k', '-movflags', '+faststart', video], { stdio: 'inherit' });
  // Starttijden voor YouTube, met de titels uit het tijdplan als die er zijn
  const plan = path.join(bron, 'tijdplan.json');
  const titels = fs.existsSync(plan) ? JSON.parse(fs.readFileSync(plan, 'utf8')).hoofdstukken?.map((h) => h.titel) ?? [] : [];
  const tijden = fs.readFileSync(path.join(delen, 'geplakt.hoofdstukken.txt'), 'utf8').trim().split('\n').map((r, i) => (titels[keus[i] - 1] ? `${r.split(' ')[0]} ${titels[keus[i] - 1]}` : r));
  fs.writeFileSync(video.replace(/\.mp4$/, '.hoofdstukken.txt'), tijden.join('\n') + '\n');
  fs.rmSync(ruw);
  const mb = fs.statSync(video).size / 1e6;
  console.log(`klaar: ${video}, ${mb.toFixed(0)} MB, ${lufs(video)} LUFS, ${min()} min`);
  const piek = Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(spawnSync(ffmpeg, ['-hide_banner', '-nostats', '-i', video, '-vn', '-af', 'ebur128=peak=true:framelog=quiet', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1 << 26 }).stderr)?.[1]);
  console.log(piek <= -1 ? `piek: ${piek} dB` : `LET OP: geluidspiek van ${piek} dB, dat kan kraken`);
  if (mb > 95) console.log('Deze video is te groot voor GitHub. Commit alleen de broncode, niet video.mp4.');
}
