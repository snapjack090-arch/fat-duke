// Maakt een complete video: node maak.mjs <short.mjs> <geluid.mjs> <uit.mp4> [aantal processen]
// Rendert stukken tegelijk, voegt ze samen en zet het geluid op -14 LUFS (niveau van YouTube).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [, , src, snd, out, jobs = Math.max(1, Math.floor(os.cpus().length / 2))] = process.argv;
const FPS = 24, ffmpeg = process.env.FFMPEG ?? 'ffmpeg';
const render = path.join(path.dirname(fileURLToPath(import.meta.url)), 'render.mjs');
const run = (cmd, args) => new Promise((ok, fout) => spawn(cmd, args, { stdio: 'inherit' }).on('error', fout).on('close', (c, sig) => (c === 0 ? ok() : fout(new Error(`${path.basename(cmd)} stopte met ${sig ?? `code ${c}`}`)))));

const { DUUR } = await import(pathToFileURL(path.resolve(src)));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fatduke-'));
try {
  const total = Math.round(DUUR * FPS), n = Number(jobs);
  const cut = Array.from({ length: n + 1 }, (_, i) => Math.round((total * i) / n));
  const parts = cut.slice(0, -1).map((_, i) => path.join(tmp, `deel-${i}.mp4`));
  const wav = path.join(tmp, 'geluid.wav');
  await Promise.all([
    ...parts.map((f, i) => run(process.execPath, [render, 'video', src, f, String(cut[i]), String(cut[i + 1])])),
    import(pathToFileURL(path.resolve(snd))).then((m) => m.maak(wav)),
  ]);
  const list = path.join(tmp, 'lijst.txt');
  fs.writeFileSync(list, parts.map((f) => `file '${f.replace(/\\/g, '/')}'`).join('\n'));
  await run(ffmpeg, ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-i', wav, '-c:v', 'copy', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000',
    '-c:a', 'aac', '-aac_coder', 'fast', '-b:a', '320k', '-ac', '2', '-movflags', '+faststart', out]);
  console.log(`klaar: ${out} (${total} beelden)`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
